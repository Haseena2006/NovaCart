package com.novacart.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.init.ResourceDatabasePopulator;
import org.springframework.stereotype.Component;

import java.net.URI;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.ResultSet;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Component
public class ProductCatalogMigration implements ApplicationRunner {
    private static final Logger logger = LoggerFactory.getLogger(ProductCatalogMigration.class);
    private static final Pattern DESCRIPTION_SKU = Pattern.compile("(?i)\\bSKU:\\s*([^|.]+)");
    private static final Map<String, String> PRODUCT_IMAGES = Map.ofEntries(
        Map.entry("NC-EL-001", "/images/prod-headphones.jpg"),
        Map.entry("NC-EL-002", "/images/prod-speaker.jpg"),
        Map.entry("NC-EL-003", "/images/prod-camera.jpg"),
        Map.entry("NC-EL-004", "/images/prod-earbuds.jpg"),
        Map.entry("NC-MO-001", "/images/prod-phone.jpg"),
        Map.entry("NC-LP-001", "/images/prod-laptop.jpg"),
        Map.entry("NC-FM-001", "/images/prod-jacket.jpg"),
        Map.entry("NC-FM-003", "/images/prod-shirt.jpg"),
        Map.entry("NC-FW-002", "/images/prod-dress.jpg"),
        Map.entry("NC-SH-001", "/images/prod-sneakers.jpg"),
        Map.entry("NC-SH-002", "/images/prod-boots.jpg"),
        Map.entry("NC-WA-001", "/images/prod-watch.jpg"),
        Map.entry("NC-HK-001", "/images/prod-coffee.jpg"),
        Map.entry("NC-HK-002", "/images/prod-cookware.jpg"),
        Map.entry("NC-HK-003", "/images/cat-home.jpg"),
        Map.entry("NC-HK-005", "/images/prod-diffuser.jpg"),
        Map.entry("NC-BP-001", "/images/prod-serum.jpg"),
        Map.entry("NC-BP-002", "/images/cat-beauty.jpg"),
        Map.entry("NC-BG-003", "/images/catalog/NC-BG-003.jpg"),
        Map.entry("NC-BG-005", "/images/catalog/NC-BG-005.jpg"),
        Map.entry("NC-BG-001", "/images/travel-bag.jpg"),
        Map.entry("NC-BG-002", "/images/backpack.jpg"),
        Map.entry("NC-BG-004", "/images/shoulder-bag.jpg"),
        Map.entry("NC-BG-006", "/images/handbag.jpg"),
        Map.entry("NC-BG-011", "/images/laptop-bag.jpg"),
        Map.entry("NC-BP-003", "/images/catalog/NC-BP-003.jpg"),
        Map.entry("NC-BP-004", "/images/catalog/NC-BP-004.webp"),
        Map.entry("NC-BP-005", "/images/catalog/NC-BP-005.webp"),
        Map.entry("NC-EL-005", "/images/catalog/NC-EL-005.webp"),
        Map.entry("NC-FM-002", "/images/catalog/NC-FM-002.jpg"),
        Map.entry("NC-FM-004", "/images/catalog/NC-FM-004.jpg"),
        Map.entry("NC-FM-005", "/images/catalog/NC-FM-005.jpg"),
        Map.entry("NC-FW-001", "/images/catalog/NC-FW-001.jpg"),
        Map.entry("NC-FW-003", "/images/catalog/NC-FW-003.jpg"),
        Map.entry("NC-FW-004", "/images/catalog/NC-FW-004.jpg"),
        Map.entry("NC-FW-005", "/images/catalog/NC-FW-005.jpg"),
        Map.entry("NC-HK-004", "/images/catalog/NC-HK-004.webp"),
        Map.entry("NC-LP-002", "/images/catalog/NC-LP-002.jpg"),
        Map.entry("NC-LP-003", "/images/catalog/NC-LP-003.jpg"),
        Map.entry("NC-LP-004", "/images/catalog/NC-LP-004.jpg"),
        Map.entry("NC-LP-005", "/images/catalog/NC-LP-005.jpg"),
        Map.entry("NC-MO-002", "/images/catalog/NC-MO-002.webp"),
        Map.entry("NC-MO-003", "/images/catalog/NC-MO-003.webp"),
        Map.entry("NC-MO-004", "/images/catalog/NC-MO-004.webp"),
        Map.entry("NC-MO-005", "/images/catalog/NC-MO-005.webp"),
        Map.entry("NC-SH-003", "/images/catalog/NC-SH-003.webp"),
        Map.entry("NC-SH-004", "/images/catalog/NC-SH-004.webp"),
        Map.entry("NC-SH-005", "/images/catalog/NC-SH-005.webp"),
        Map.entry("NC-WA-002", "/images/catalog/NC-WA-002.webp"),
        Map.entry("NC-WA-003", "/images/catalog/NC-WA-003.webp"),
        Map.entry("NC-WA-004", "/images/catalog/NC-WA-004.webp"),
        Map.entry("NC-WA-005", "/images/catalog/NC-WA-005.webp")
    );

    private final JdbcTemplate jdbcTemplate;

    public ProductCatalogMigration(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void run(ApplicationArguments args) throws Exception {
        if (!columnExists("products", "sku")) {
            jdbcTemplate.execute("ALTER TABLE products ADD COLUMN sku VARCHAR(100)");
        }
        if (!columnExists("products", "catalog_duplicate")) {
            jdbcTemplate.execute("ALTER TABLE products ADD COLUMN catalog_duplicate BOOLEAN NOT NULL DEFAULT FALSE");
        }
        if (!columnExists("order_items", "image_url")) {
            jdbcTemplate.execute("ALTER TABLE order_items ADD COLUMN image_url VARCHAR(255)");
        }

        backfillSkus();
        makeSkuRequired();
        ensureUniqueIndex("uq_products_sku", "sku");

        new ResourceDatabasePopulator(new ClassPathResource("catalog-expansion.sql"))
            .execute(jdbcTemplate.getDataSource());
        repairProductImages();
        if (!indexExists("uq_products_image_url")) {
            ensureUniqueIndex("uq_products_image_url", "image_url");
        }
        backfillOrderItemImages();
    }

    private void backfillSkus() {
        List<SkuRow> rows = jdbcTemplate.query(
            "SELECT id, sku, description, catalog_duplicate FROM products ORDER BY id",
            (rs, rowNum) -> new SkuRow(
                rs.getLong("id"), rs.getString("sku"), rs.getString("description"),
                rs.getBoolean("catalog_duplicate"))
        );
        Set<String> usedSkus = new HashSet<>();
        int updated = 0;

        for (SkuRow row : rows) {
            String sku = row.sku() == null || row.sku().isBlank()
                ? skuFromDescription(row.description(), row.id())
                : row.sku().trim();
            String uniqueSku = sku;
            if (row.catalogDuplicate()) {
                if (!usedSkus.add(uniqueSku.toLowerCase(Locale.ROOT))) {
                    uniqueSku = uniqueSku + "-LEGACY-" + row.id();
                    while (!usedSkus.add(uniqueSku.toLowerCase(Locale.ROOT))) {
                        uniqueSku = uniqueSku + "-1";
                    }
                    jdbcTemplate.update("UPDATE products SET sku = ? WHERE id = ?", uniqueSku, row.id());
                    updated++;
                }
            } else if (!usedSkus.add(uniqueSku.toLowerCase(Locale.ROOT))) {
                uniqueSku = sku + "-LEGACY-" + row.id();
                while (!usedSkus.add(uniqueSku.toLowerCase(Locale.ROOT))) {
                    uniqueSku = uniqueSku + "-1";
                }
                jdbcTemplate.update(
                    "UPDATE products SET sku = ?, catalog_duplicate = TRUE WHERE id = ?", uniqueSku, row.id());
                updated++;
            } else if (!uniqueSku.equals(row.sku())) {
                jdbcTemplate.update("UPDATE products SET sku = ? WHERE id = ?", uniqueSku, row.id());
                updated++;
            }
        }
        if (updated > 0) logger.info("Backfilled or made {} product SKUs unique", updated);
    }

    private String skuFromDescription(String description, long id) {
        if (description != null) {
            Matcher matcher = DESCRIPTION_SKU.matcher(description);
            if (matcher.find() && !matcher.group(1).isBlank()) return matcher.group(1).trim();
        }
        return "NC-LEGACY-" + id;
    }

    private void repairProductImages() {
        List<ImageRow> rows = jdbcTemplate.query(
            "SELECT id, sku, image_url FROM products ORDER BY id",
            (rs, rowNum) -> new ImageRow(rs.getLong("id"), rs.getString("sku"), rs.getString("image_url"))
        );
        Map<Long, String> candidates = new LinkedHashMap<>();
        Map<String, Integer> counts = new HashMap<>();

        for (ImageRow row : rows) {
            String image = PRODUCT_IMAGES.get(row.sku());
            if (image == null) image = cleanImageUrl(row.imageUrl());
            candidates.put(row.id(), image);
            if (image != null) counts.merge(imageKey(image), 1, Integer::sum);
        }

        for (ImageRow row : rows) {
            String image = candidates.get(row.id());
            String curatedImage = PRODUCT_IMAGES.get(row.sku());
            if (image != null && counts.getOrDefault(imageKey(image), 0) > 1
                && curatedImage != null && !sameImage(image, curatedImage)) {
                candidates.put(row.id(), curatedImage);
            }
        }
        counts.clear();
        for (String image : candidates.values()) {
            if (image != null) counts.merge(imageKey(image), 1, Integer::sum);
        }

        Map<String, Long> owners = new HashMap<>();
        Map<String, Long> preferredOwners = new HashMap<>();
        for (ImageRow row : rows) {
            String image = candidates.get(row.id());
            if (image != null && sameImage(image, PRODUCT_IMAGES.get(row.sku()))) {
                preferredOwners.put(imageKey(image), row.id());
            }
        }
        int updated = 0;
        for (ImageRow row : rows) {
            String image = candidates.get(row.id());
            if (image != null && counts.getOrDefault(imageKey(image), 0) > 1) {
                String key = imageKey(image);
                Long preferredOwner = preferredOwners.get(key);
                if (preferredOwner != null && !preferredOwner.equals(row.id())) {
                    image = null;
                } else if (owners.putIfAbsent(key, row.id()) != null) {
                    image = null;
                }
            }
            if (!sameImage(image, row.imageUrl())) {
                jdbcTemplate.update("UPDATE products SET image_url = ? WHERE id = ?", image, row.id());
                updated++;
            }
        }
        if (updated > 0) logger.info("Repaired product image assignments for {} products", updated);
    }

    private String cleanImageUrl(String imageUrl) {
        if (imageUrl == null || imageUrl.isBlank()) return null;
        String image = imageUrl.trim().replace('\\', '/');
        if (image.matches("(?i)^https?://.*")) {
            String path = URI.create(image).getPath();
            if (path != null && path.startsWith("/images/")) image = path;
        }
        String path = image.toLowerCase(Locale.ROOT);
        if (path.matches("^/?images/cat-.*")
            || path.matches("^/?images/prod-default\\.jpg(?:\\?.*)?$")
            || path.matches("^/?images/prod-smartwatch\\.jpg(?:\\?.*)?$")) {
            return null;
        }
        if (image.startsWith("images/")) return "/" + image;
        if (image.startsWith("public/images/")) return "/" + image.substring("public/".length());
        if (image.startsWith("/public/images/")) return image.substring("/public".length());
        return image;
    }

    private String imageKey(String image) {
        return image.trim().replace('\\', '/').toLowerCase(Locale.ROOT);
    }

    private boolean sameImage(String first, String second) {
        return first == null ? second == null : first.equals(second);
    }

    private void makeSkuRequired() throws Exception {
        if (!columnIsNullable("sku")) return;
        jdbcTemplate.execute((org.springframework.jdbc.core.ConnectionCallback<Void>) connection -> {
            String database = connection.getMetaData().getDatabaseProductName();
            String sql = database.toLowerCase(Locale.ROOT).contains("mysql")
                ? "ALTER TABLE products MODIFY COLUMN sku VARCHAR(100) NOT NULL"
                : "ALTER TABLE products ALTER COLUMN sku SET NOT NULL";
            try (var statement = connection.createStatement()) {
                statement.execute(sql);
            }
            return null;
        });
    }

    private boolean columnIsNullable(String columnName) throws Exception {
        return jdbcTemplate.execute((org.springframework.jdbc.core.ConnectionCallback<Boolean>) connection -> {
            try (ResultSet columns = connection.getMetaData().getColumns(
                connection.getCatalog(), null, null, null)) {
                while (columns.next()) {
                    if ("products".equalsIgnoreCase(columns.getString("TABLE_NAME"))
                        && columnName.equalsIgnoreCase(columns.getString("COLUMN_NAME"))) {
                        return columns.getInt("NULLABLE") != DatabaseMetaData.columnNoNulls;
                    }
                }
            }
            return false;
        });
    }

    private void ensureUniqueIndex(String name, String column) throws Exception {
        if (!indexExists(name)) {
            jdbcTemplate.execute("CREATE UNIQUE INDEX " + name + " ON products (" + column + ")");
        }
    }

    private boolean columnExists(String tableName, String columnName) throws Exception {
        return jdbcTemplate.execute((org.springframework.jdbc.core.ConnectionCallback<Boolean>) connection -> {
            DatabaseMetaData metadata = connection.getMetaData();
            try (ResultSet columns = metadata.getColumns(connection.getCatalog(), null, null, null)) {
                while (columns.next()) {
                    if (tableName.equalsIgnoreCase(columns.getString("TABLE_NAME"))
                        && columnName.equalsIgnoreCase(columns.getString("COLUMN_NAME"))) {
                        return true;
                    }
                }
            }
            return false;
        });
    }

    private void backfillOrderItemImages() {
        jdbcTemplate.update(
            "UPDATE order_items SET image_url = " +
                "(SELECT products.image_url FROM products WHERE products.id = order_items.product_id) " +
                "WHERE image_url IS NULL AND EXISTS " +
                "(SELECT 1 FROM products WHERE products.id = order_items.product_id " +
                "AND products.image_url IS NOT NULL)");
    }

    private boolean indexExists(String indexName) throws Exception {
        return jdbcTemplate.execute((org.springframework.jdbc.core.ConnectionCallback<Boolean>) connection -> {
            DatabaseMetaData metadata = connection.getMetaData();
            String tableName = null;
            try (ResultSet tables = metadata.getTables(connection.getCatalog(), null, null, new String[]{"TABLE"})) {
                while (tables.next()) {
                    if ("products".equalsIgnoreCase(tables.getString("TABLE_NAME"))) {
                        tableName = tables.getString("TABLE_NAME");
                        break;
                    }
                }
            }
            if (tableName == null) return false;
            try (ResultSet indexes = metadata.getIndexInfo(connection.getCatalog(), null, tableName, true, false)) {
                while (indexes.next()) {
                    if (indexName.equalsIgnoreCase(indexes.getString("INDEX_NAME"))) return true;
                }
            }
            return false;
        });
    }

    private record SkuRow(long id, String sku, String description, boolean catalogDuplicate) {}
    private record ImageRow(long id, String sku, String imageUrl) {}
}
