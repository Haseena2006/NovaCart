package com.novacart.repository;

import com.novacart.model.Product;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class ProductRepository {
    private final JdbcTemplate jdbcTemplate;

    public ProductRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Product> productRowMapper = (rs, rowNum) -> {
        Product product = new Product();
        product.setId(rs.getLong("id"));
        product.setSku(rs.getString("sku"));
        product.setName(rs.getString("name"));
        product.setDescription(rs.getString("description"));
        product.setCategoryId(rs.getLong("category_id"));
        product.setPrice(rs.getBigDecimal("price"));
        product.setDiscountPrice(rs.getBigDecimal("discount_price"));
        product.setColor(rs.getString("color"));
        product.setStockQuantity(rs.getInt("stock_quantity"));
        product.setRating(rs.getBigDecimal("rating"));
        product.setImageUrl(rs.getString("image_url"));
        product.setCreatedAt(rs.getTimestamp("created_at"));
        product.setUpdatedAt(rs.getTimestamp("updated_at"));
        return product;
    };

    public List<Product> findAll(String keyword, Long categoryId, Double minPrice, Double maxPrice, String color, Boolean inStock, Double minRating, String sortBy, int offset, int limit) {
        StringBuilder sql = new StringBuilder("SELECT * FROM products WHERE catalog_duplicate = FALSE");
        List<Object> params = new java.util.ArrayList<>();

        if (keyword != null && !keyword.trim().isEmpty()) {
            sql.append(" AND (LOWER(name) LIKE LOWER(?) OR LOWER(description) LIKE LOWER(?) OR LOWER(sku) LIKE LOWER(?))");
            String pattern = "%" + keyword.trim() + "%";
            params.add(pattern);
            params.add(pattern);
            params.add(pattern);
        }
        if (categoryId != null) {
            sql.append(" AND category_id = ?");
            params.add(categoryId);
        }
        if (minPrice != null) {
            sql.append(" AND price >= ?");
            params.add(minPrice);
        }
        if (maxPrice != null) {
            sql.append(" AND price <= ?");
            params.add(maxPrice);
        }
        if (color != null && !color.trim().isEmpty()) {
            sql.append(" AND LOWER(color) = LOWER(?)");
            params.add(color.trim());
        }
        if (Boolean.TRUE.equals(inStock)) {
            sql.append(" AND stock_quantity > 0");
        }
        if (minRating != null) {
            sql.append(" AND rating >= ?");
            params.add(minRating);
        }

        if (sortBy != null && !sortBy.isBlank()) {
            switch (sortBy) {
                case "price_asc" -> sql.append(" ORDER BY price ASC, id ASC");
                case "price_desc" -> sql.append(" ORDER BY price DESC, id ASC");
                case "newest" -> sql.append(" ORDER BY created_at DESC, id ASC");
                case "rating" -> sql.append(" ORDER BY rating DESC, id ASC");
                default -> sql.append(" ORDER BY created_at DESC, id ASC");
            }
        } else {
            sql.append(" ORDER BY created_at DESC, id ASC");
        }

        sql.append(" LIMIT ? OFFSET ?");
        params.add(limit);
        params.add(offset);

        return jdbcTemplate.query(sql.toString(), productRowMapper, params.toArray());
    }

    public int count(String keyword, Long categoryId, Double minPrice, Double maxPrice, String color, Boolean inStock, Double minRating) {
        StringBuilder sql = new StringBuilder("SELECT COUNT(*) FROM products WHERE catalog_duplicate = FALSE");
        List<Object> params = new java.util.ArrayList<>();

        if (keyword != null && !keyword.trim().isEmpty()) {
            sql.append(" AND (LOWER(name) LIKE LOWER(?) OR LOWER(description) LIKE LOWER(?) OR LOWER(sku) LIKE LOWER(?))");
            String pattern = "%" + keyword.trim() + "%";
            params.add(pattern);
            params.add(pattern);
            params.add(pattern);
        }
        if (categoryId != null) {
            sql.append(" AND category_id = ?");
            params.add(categoryId);
        }
        if (minPrice != null) {
            sql.append(" AND price >= ?");
            params.add(minPrice);
        }
        if (maxPrice != null) {
            sql.append(" AND price <= ?");
            params.add(maxPrice);
        }
        if (color != null && !color.trim().isEmpty()) {
            sql.append(" AND LOWER(color) = LOWER(?)");
            params.add(color.trim());
        }
        if (Boolean.TRUE.equals(inStock)) {
            sql.append(" AND stock_quantity > 0");
        }
        if (minRating != null) {
            sql.append(" AND rating >= ?");
            params.add(minRating);
        }

        return jdbcTemplate.queryForObject(sql.toString(), Integer.class, params.toArray());
    }

    public List<Product> findAll() {
        String sql = "SELECT * FROM products WHERE catalog_duplicate = FALSE ORDER BY created_at DESC, id ASC";
        return jdbcTemplate.query(sql, productRowMapper);
    }

    public Optional<Product> findById(Long id) {
        List<Product> products = jdbcTemplate.query("SELECT * FROM products WHERE id = ?", productRowMapper, id);
        return products.isEmpty() ? Optional.empty() : Optional.of(products.get(0));
    }

    public Optional<Product> findBySku(String sku) {
        List<Product> products = jdbcTemplate.query(
            "SELECT * FROM products WHERE LOWER(sku) = LOWER(?)", productRowMapper, sku);
        return products.isEmpty() ? Optional.empty() : Optional.of(products.get(0));
    }

    public Optional<Product> findByImageUrl(String imageUrl) {
        List<Product> products = jdbcTemplate.query(
            "SELECT * FROM products WHERE LOWER(image_url) = LOWER(?)", productRowMapper, imageUrl);
        return products.isEmpty() ? Optional.empty() : Optional.of(products.get(0));
    }

    public Optional<Product> findByIdForUpdate(Long id) {
        List<Product> products = jdbcTemplate.query("SELECT * FROM products WHERE id = ? FOR UPDATE", productRowMapper, id);
        return products.isEmpty() ? Optional.empty() : Optional.of(products.get(0));
    }

    public int count() {
        return jdbcTemplate.queryForObject("SELECT COUNT(*) FROM products WHERE catalog_duplicate = FALSE", Integer.class);
    }

    public Product save(Product product) {
        if (product.getId() == null) {
            String sql = "INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)";
            Long id = JdbcGeneratedKey.insertAndReturnKey(jdbcTemplate, sql,
                product.getSku(),
                product.getName(),
                product.getDescription(),
                product.getCategoryId(),
                product.getPrice(),
                product.getDiscountPrice(),
                product.getColor(),
                product.getStockQuantity(),
                product.getRating(),
                product.getImageUrl());
            product.setId(id);
            return product;
        }
        String sql = "UPDATE products SET sku = ?, name = ?, description = ?, category_id = ?, price = ?, discount_price = ?, color = ?, stock_quantity = ?, rating = ?, image_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?";
        jdbcTemplate.update(sql,
            product.getSku(),
            product.getName(),
            product.getDescription(),
            product.getCategoryId(),
            product.getPrice(),
            product.getDiscountPrice(),
            product.getColor(),
            product.getStockQuantity(),
            product.getRating(),
            product.getImageUrl(),
            product.getId());
        return product;
    }

    public void deleteById(Long id) {
        jdbcTemplate.update("DELETE FROM products WHERE id = ?", id);
    }

    public int updateStock(Long productId, int quantity) {
        return jdbcTemplate.update("UPDATE products SET stock_quantity = stock_quantity - ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND stock_quantity >= ?",
            quantity, productId, quantity);
    }
}
