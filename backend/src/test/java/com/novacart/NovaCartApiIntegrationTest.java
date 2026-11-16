package com.novacart;

import com.novacart.config.ProductCatalogMigration;
import org.junit.jupiter.api.Test;
import org.springframework.boot.DefaultApplicationArguments;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class NovaCartApiIntegrationTest {
    @Autowired
    private ProductCatalogMigration productCatalogMigration;

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    void catalogExpansionIsIdempotentAndProvidesAtLeastTenProductsPerCategory() throws Exception {
        assertCatalogExpansion();
        productCatalogMigration.run(new DefaultApplicationArguments(new String[0]));
        assertCatalogExpansion();

        mockMvc.perform(get("/api/products").param("keyword", "NC-BG-006"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.products.length()").value(1))
            .andExpect(jsonPath("$.products[0].name").value("Women's Handbag"))
            .andExpect(jsonPath("$.products[0].imageUrl").value("/images/handbag.jpg"));
        Long bagsCategoryId = jdbcTemplate.queryForObject(
            "SELECT id FROM categories WHERE name = 'Bags'", Long.class);
        mockMvc.perform(get("/api/products")
                .param("categoryId", bagsCategoryId.toString())
                .param("size", "20"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.total").value(11))
            .andExpect(jsonPath("$.products.length()").value(11));

        var objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String filteredJson = mockMvc.perform(get("/api/products")
                .param("minPrice", "100")
                .param("maxPrice", "500")
                .param("inStock", "true")
                .param("minRating", "4.0")
                .param("sortBy", "price_asc")
                .param("size", "100"))
            .andExpect(status().isOk())
            .andReturn().getResponse().getContentAsString();
        var filteredProducts = objectMapper.readTree(filteredJson).get("products");
        assertTrue(filteredProducts.size() > 0);
        java.math.BigDecimal previousPrice = null;
        for (var product : filteredProducts) {
            java.math.BigDecimal price = product.get("price").decimalValue();
            assertTrue(price.compareTo(new java.math.BigDecimal("100")) >= 0);
            assertTrue(price.compareTo(new java.math.BigDecimal("500")) <= 0);
            assertTrue(product.get("stockQuantity").asInt() > 0);
            assertTrue(product.get("rating").decimalValue().compareTo(new java.math.BigDecimal("4.0")) >= 0);
            if (previousPrice != null) assertTrue(previousPrice.compareTo(price) <= 0);
            previousPrice = price;
        }

        String ratingJson = mockMvc.perform(get("/api/products")
                .param("sortBy", "rating")
                .param("size", "100"))
            .andExpect(status().isOk())
            .andReturn().getResponse().getContentAsString();
        var ratedProducts = objectMapper.readTree(ratingJson).get("products");
        java.math.BigDecimal previousRating = null;
        for (var product : ratedProducts) {
            java.math.BigDecimal rating = product.get("rating").decimalValue();
            if (previousRating != null) assertTrue(previousRating.compareTo(rating) >= 0);
            previousRating = rating;
        }
    }

    @Test
    void cartResponsesKeepEachProductsImageAcrossAddUpdateRefreshAndRemoval() throws Exception {
        String customerEmail = "cart-images-" + UUID.randomUUID() + "@example.com";
        mockMvc.perform(post("/api/auth/register").contentType(APPLICATION_JSON).content("""
                {"fullName":"Cart Image Customer","email":"%s","phoneNumber":"555-0102","password":"CustomerPass123!","confirmPassword":"CustomerPass123!"}
                """.formatted(customerEmail)))
            .andExpect(status().isCreated());
        String token = bearer(login(customerEmail, "CustomerPass123!"));

        Long firstProductId = jdbcTemplate.queryForObject(
            "SELECT id FROM products WHERE sku = 'NC-EL-001'", Long.class);
        Long secondProductId = jdbcTemplate.queryForObject(
            "SELECT id FROM products WHERE sku = 'NC-EL-002'", Long.class);
        String firstImage = jdbcTemplate.queryForObject(
            "SELECT image_url FROM products WHERE id = ?", String.class, firstProductId);
        String secondImage = jdbcTemplate.queryForObject(
            "SELECT image_url FROM products WHERE id = ?", String.class, secondProductId);

        String firstItemJson = mockMvc.perform(post("/api/cart")
                .header("Authorization", token)
                .param("productId", firstProductId.toString())
                .param("quantity", "2"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.imageUrl").value(firstImage))
            .andExpect(jsonPath("$.productName").value("Noise-Cancelling Headphones"))
            .andExpect(jsonPath("$.quantity").value(2))
            .andReturn().getResponse().getContentAsString();
        long firstItemId = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(firstItemJson).get("id").asLong();

        String secondItemJson = mockMvc.perform(post("/api/cart")
                .header("Authorization", token)
                .param("productId", secondProductId.toString())
                .param("quantity", "1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.imageUrl").value(secondImage))
            .andExpect(jsonPath("$.quantity").value(1))
            .andReturn().getResponse().getContentAsString();
        long secondItemId = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(secondItemJson).get("id").asLong();

        Map<Long, String> expectedImages = Map.of(firstProductId, firstImage, secondProductId, secondImage);
        assertCartImages(mockMvc.perform(get("/api/cart").header("Authorization", token))
            .andExpect(status().isOk()).andReturn().getResponse().getContentAsString(), expectedImages);

        mockMvc.perform(put("/api/cart/items/{itemId}", firstItemId)
                .header("Authorization", token)
                .param("quantity", "3"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.imageUrl").value(firstImage))
            .andExpect(jsonPath("$.quantity").value(3));
        assertCartImages(mockMvc.perform(get("/api/cart").header("Authorization", token))
            .andExpect(status().isOk()).andReturn().getResponse().getContentAsString(), expectedImages);

        mockMvc.perform(delete("/api/cart/items/{itemId}", secondItemId)
                .header("Authorization", token))
            .andExpect(status().isOk());
        String remainingCart = mockMvc.perform(get("/api/cart").header("Authorization", token))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1))
            .andReturn().getResponse().getContentAsString();
        assertCartImages(remainingCart, Map.of(firstProductId, firstImage));
    }

    @Test
    void jwtAuthorizationCatalogCheckoutAndAdminManagementWorkEndToEnd() throws Exception {
        mockMvc.perform(get("/api/products"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.products.length()").value(org.hamcrest.Matchers.greaterThan(0)));
        int productCount = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM products", Integer.class);
        assertEquals(productCount, jdbcTemplate.queryForObject(
            "SELECT COUNT(DISTINCT sku) FROM products", Integer.class));
        int productsWithImages = jdbcTemplate.queryForObject(
            "SELECT COUNT(image_url) FROM products", Integer.class);
        assertEquals(productsWithImages, jdbcTemplate.queryForObject(
            "SELECT COUNT(DISTINCT image_url) FROM products", Integer.class));
        assertEquals(2, jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM products WHERE image_url LIKE '/images/cat-%' OR image_url = '/images/prod-default.jpg'",
            Integer.class));
        assertEquals("/images/cat-home.jpg", jdbcTemplate.queryForObject(
            "SELECT image_url FROM products WHERE sku = 'NC-HK-003'", String.class));
        assertEquals("/images/cat-beauty.jpg", jdbcTemplate.queryForObject(
            "SELECT image_url FROM products WHERE sku = 'NC-BP-002'", String.class));
        String catalogSku = jdbcTemplate.queryForObject(
            "SELECT sku FROM products WHERE catalog_duplicate = FALSE ORDER BY id LIMIT 1", String.class);
        mockMvc.perform(get("/api/products").param("keyword", catalogSku))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.products.length()").value(1))
            .andExpect(jsonPath("$.products[0].sku").value(catalogSku));

        Set<Long> firstPageIds = productIds(mockMvc.perform(get("/api/products")
                .param("page", "1")
                .param("size", "5"))
            .andExpect(status().isOk())
            .andReturn().getResponse().getContentAsString());
        Set<Long> secondPageIds = productIds(mockMvc.perform(get("/api/products")
                .param("page", "2")
                .param("size", "5"))
            .andExpect(status().isOk())
            .andReturn().getResponse().getContentAsString());
        firstPageIds.retainAll(secondPageIds);
        assertTrue(firstPageIds.isEmpty(), "Catalog pages must not repeat product IDs");

        String customerEmail = "customer-" + UUID.randomUUID() + "@example.com";
        mockMvc.perform(post("/api/auth/register").contentType(APPLICATION_JSON).content("""
                {"fullName":"Test Customer","email":"%s","phoneNumber":"555-0100","password":"CustomerPass123!","confirmPassword":"CustomerPass123!"}
                """.formatted(customerEmail)))
            .andExpect(status().isCreated());

        String customerToken = login(customerEmail, "CustomerPass123!");
        mockMvc.perform(get("/api/users/profile").header("Authorization", bearer(customerToken)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.email").value(customerEmail))
            .andExpect(jsonPath("$.password").doesNotExist());
        mockMvc.perform(get("/api/admin/dashboard").header("Authorization", bearer(customerToken)))
            .andExpect(status().isForbidden());
        mockMvc.perform(post("/api/categories")
                .header("Authorization", bearer(customerToken))
                .contentType(APPLICATION_JSON)
                .content("{\"name\":\"Forbidden\",\"description\":\"\",\"imageUrl\":\"\"}"))
            .andExpect(status().isForbidden());

        String adminToken = login("admin@novacart.com", "TestAdminPassword123!");
        mockMvc.perform(get("/api/admin/dashboard").header("Authorization", bearer(adminToken)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.totalProducts").value(org.hamcrest.Matchers.greaterThan(0)));

        String categoryName = "Test category " + UUID.randomUUID();
        String categoryJson = mockMvc.perform(post("/api/categories")
                .header("Authorization", bearer(adminToken))
                .contentType(APPLICATION_JSON)
                .content("""
                    {"name":"%s","description":"Integration category","imageUrl":""}
                    """.formatted(categoryName)))
            .andExpect(status().isCreated())
            .andReturn().getResponse().getContentAsString();
        long categoryId = new com.fasterxml.jackson.databind.ObjectMapper().readTree(categoryJson).get("id").asLong();

        String productJson = mockMvc.perform(post("/api/products")
                .header("Authorization", bearer(adminToken))
                .contentType(APPLICATION_JSON)
                .content("""
                    {"name":"Integration product","sku":"NC-TEST-%s","description":"Testing product","categoryId":%d,"price":12.50,"discountPrice":10.00,"color":"Black","stockQuantity":10,"rating":4.5,"imageUrl":"/images/prod-book.jpg"}
                    """.formatted(UUID.randomUUID(), categoryId)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.sku").exists())
            .andReturn().getResponse().getContentAsString();
        long productId = new com.fasterxml.jackson.databind.ObjectMapper().readTree(productJson).get("id").asLong();

        String productSku = new com.fasterxml.jackson.databind.ObjectMapper().readTree(productJson).get("sku").asText();
        mockMvc.perform(post("/api/products")
                .header("Authorization", bearer(adminToken))
                .contentType(APPLICATION_JSON)
                .content("""
                    {"name":"Duplicate SKU product","sku":"%s","description":"Testing product","categoryId":%d,"price":12.50,"color":"Black","stockQuantity":10,"rating":4.5}
                    """.formatted(productSku, categoryId)))
            .andExpect(status().isConflict());
        mockMvc.perform(post("/api/products")
                .header("Authorization", bearer(adminToken))
                .contentType(APPLICATION_JSON)
                .content("""
                    {"name":"Duplicate image product","sku":"NC-IMAGE-%s","description":"Testing product","categoryId":%d,"price":12.50,"color":"Black","stockQuantity":10,"rating":4.5,"imageUrl":"/images/prod-book.jpg"}
                    """.formatted(UUID.randomUUID(), categoryId)))
            .andExpect(status().isConflict());

        mockMvc.perform(put("/api/products/{id}", productId)
                .header("Authorization", bearer(adminToken))
                .contentType(APPLICATION_JSON)
                .content("""
                    {"name":"Updated integration product","sku":"%s","description":"Updated","categoryId":%d,"price":14.00,"discountPrice":null,"color":"Blue","stockQuantity":9,"rating":4.0,"imageUrl":""}
                    """.formatted(productSku, categoryId)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("Updated integration product"));
        mockMvc.perform(put("/api/categories/{id}", categoryId)
                .header("Authorization", bearer(adminToken))
                .contentType(APPLICATION_JSON)
                .content("""
                    {"name":"Updated %s","description":"Updated category","imageUrl":""}
                    """.formatted(categoryName)))
            .andExpect(status().isOk());

        mockMvc.perform(post("/api/wishlist")
                .header("Authorization", bearer(customerToken))
                .param("productId", "1"))
            .andExpect(status().isCreated());
        mockMvc.perform(get("/api/wishlist").header("Authorization", bearer(customerToken)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1));
        mockMvc.perform(post("/api/products/{id}/reviews", 1)
                .header("Authorization", bearer(customerToken))
                .contentType(APPLICATION_JSON)
                .content("""
                    {"rating":5,"comment":"Integration test review"}
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.userId").value(
                jdbcTemplate.queryForObject("SELECT id FROM users WHERE email = ?", Long.class, customerEmail)));
        mockMvc.perform(get("/api/products/{id}/reviews", 1))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1));
        mockMvc.perform(put("/api/users/profile")
                .header("Authorization", bearer(customerToken))
                .contentType(APPLICATION_JSON)
                .content("""
                    {"fullName":"Updated Customer","phoneNumber":"555-0101"}
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.fullName").value("Updated Customer"));

        mockMvc.perform(post("/api/cart")
                .header("Authorization", bearer(customerToken))
                .param("productId", "1")
                .param("quantity", "2"))
            .andExpect(status().isOk());
        mockMvc.perform(get("/api/cart").header("Authorization", bearer(customerToken)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1));

        String orderJson = mockMvc.perform(post("/api/checkout")
                .header("Authorization", bearer(customerToken))
                .contentType(APPLICATION_JSON)
                .content("""
                    {"userId":1,"subtotal":0,"discount":999,"deliveryCharge":0,"totalAmount":0,"deliveryName":"Test Customer","phoneNumber":"555-0100","deliveryAddress":"1 Test Street","city":"Test City","state":"Test State","postalCode":"00001","paymentMethod":"CASH_ON_DELIVERY"}
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.paymentStatus").value("PENDING"))
            .andExpect(jsonPath("$.paymentMethod").value("CASH_ON_DELIVERY"))
            .andExpect(jsonPath("$.subtotal").value(698.0))
            .andExpect(jsonPath("$.totalAmount").value(948.0))
            .andExpect(jsonPath("$.items.length()").value(1))
            .andExpect(jsonPath("$.items[0].productName").value("Noise-Cancelling Headphones"))
            .andExpect(jsonPath("$.items[0].imageUrl").value("/images/prod-headphones.jpg"))
            .andReturn().getResponse().getContentAsString();
        long orderId = new com.fasterxml.jackson.databind.ObjectMapper().readTree(orderJson).get("id").asLong();
        org.junit.jupiter.api.Assertions.assertEquals(
            jdbcTemplate.queryForObject("SELECT id FROM users WHERE email = ?", Long.class, customerEmail),
            jdbcTemplate.queryForObject("SELECT user_id FROM orders WHERE id = ?", Long.class, orderId));
        mockMvc.perform(get("/api/orders").header("Authorization", bearer(customerToken)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1))
            .andExpect(jsonPath("$[0].items[0].productName").value("Noise-Cancelling Headphones"))
            .andExpect(jsonPath("$[0].items[0].imageUrl").value("/images/prod-headphones.jpg"));
        mockMvc.perform(get("/api/admin/orders").header("Authorization", bearer(adminToken)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].items[0].productName").value("Noise-Cancelling Headphones"))
            .andExpect(jsonPath("$[0].items[0].imageUrl").value("/images/prod-headphones.jpg"));
        org.junit.jupiter.api.Assertions.assertEquals("/images/prod-headphones.jpg", jdbcTemplate.queryForObject(
            "SELECT image_url FROM order_items WHERE order_id = ?", String.class, orderId));
        org.junit.jupiter.api.Assertions.assertEquals("PENDING", jdbcTemplate.queryForObject(
            "SELECT payment_status FROM payments WHERE order_id = ?", String.class, orderId));
        org.junit.jupiter.api.Assertions.assertEquals(33, jdbcTemplate.queryForObject(
            "SELECT stock_quantity FROM products WHERE id = 1", Integer.class));

        mockMvc.perform(put("/api/admin/orders/{id}/status", orderId)
                .header("Authorization", bearer(adminToken))
                .param("status", "PROCESSING"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("PROCESSING"));
        org.junit.jupiter.api.Assertions.assertEquals("PROCESSING", jdbcTemplate.queryForObject(
            "SELECT status FROM orders WHERE id = ?", String.class, orderId));
        mockMvc.perform(put("/api/admin/orders/{id}/status", orderId)
                .header("Authorization", bearer(adminToken))
                .param("status", "DELIVERED"))
            .andExpect(status().isOk());
        mockMvc.perform(put("/api/admin/orders/{id}/payment-collected", orderId)
                .header("Authorization", bearer(adminToken)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.paymentStatus").value("PAID"));
        org.junit.jupiter.api.Assertions.assertEquals("PAID", jdbcTemplate.queryForObject(
            "SELECT payment_status FROM payments WHERE order_id = ?", String.class, orderId));
        String dashboardJson = mockMvc.perform(get("/api/admin/dashboard").header("Authorization", bearer(adminToken)))
            .andExpect(status().isOk())
            .andReturn().getResponse().getContentAsString();
        java.math.BigDecimal collectedAmount = jdbcTemplate.queryForObject(
            "SELECT total_amount FROM orders WHERE id = ?", java.math.BigDecimal.class, orderId);
        org.junit.jupiter.api.Assertions.assertEquals(0, collectedAmount.compareTo(
            new com.fasterxml.jackson.databind.ObjectMapper().readTree(dashboardJson).get("totalRevenue").decimalValue()));

        mockMvc.perform(post("/api/cart")
                .header("Authorization", bearer(customerToken))
                .param("productId", "1")
                .param("quantity", "1"))
            .andExpect(status().isOk());
        mockMvc.perform(post("/api/checkout")
                .header("Authorization", bearer(customerToken))
                .contentType(APPLICATION_JSON)
                .content("""
                    {"deliveryName":"Test Customer","phoneNumber":"555-0100","deliveryAddress":"1 Test Street","city":"Test City","state":"Test State","postalCode":"00001","paymentMethod":"SIMULATED_ONLINE"}
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.paymentStatus").value("PENDING"))
            .andExpect(jsonPath("$.paymentMethod").value("SIMULATED_ONLINE"));
        org.junit.jupiter.api.Assertions.assertEquals(1, jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM orders WHERE payment_method = 'SIMULATED_ONLINE' AND payment_status = 'PENDING'", Integer.class));

        String customerList = mockMvc.perform(get("/api/admin/users").header("Authorization", bearer(adminToken)))
            .andExpect(status().isOk())
            .andReturn().getResponse().getContentAsString();
        org.junit.jupiter.api.Assertions.assertTrue(customerList.contains(customerEmail));
        long customerId = jdbcTemplate.queryForObject("SELECT id FROM users WHERE email = ?", Long.class, customerEmail);
        mockMvc.perform(put("/api/admin/users/{id}/enabled", customerId)
                .header("Authorization", bearer(adminToken))
                .param("enabled", "false"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.enabled").value(false));
        mockMvc.perform(get("/api/users/profile").header("Authorization", bearer(customerToken)))
            .andExpect(status().isUnauthorized());
        mockMvc.perform(put("/api/admin/users/{id}/enabled", customerId)
                .header("Authorization", bearer(adminToken))
                .param("enabled", "true"))
            .andExpect(status().isOk());

        mockMvc.perform(delete("/api/products/{id}", productId).header("Authorization", bearer(adminToken)))
            .andExpect(status().isOk());
        mockMvc.perform(delete("/api/categories/{id}", categoryId).header("Authorization", bearer(adminToken)))
            .andExpect(status().isOk());

        mockMvc.perform(post("/api/auth/logout").header("Authorization", bearer(customerToken)))
            .andExpect(status().isOk());
        mockMvc.perform(get("/api/users/profile").header("Authorization", bearer(customerToken)))
            .andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/cart"))
            .andExpect(status().isUnauthorized());
    }

    private String login(String email, String password) throws Exception {
        String json = mockMvc.perform(post("/api/auth/login")
                .contentType(APPLICATION_JSON)
                .content("""
                    {"email":"%s","password":"%s"}
                    """.formatted(email, password)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.tokenType").value("Bearer"))
            .andExpect(jsonPath("$.accessToken").isNotEmpty())
            .andReturn().getResponse().getContentAsString();
        return new com.fasterxml.jackson.databind.ObjectMapper().readTree(json).get("accessToken").asText();
    }

    private Set<Long> productIds(String response) throws Exception {
        Set<Long> ids = new HashSet<>();
        var products = new com.fasterxml.jackson.databind.ObjectMapper()
            .readTree(response).get("products");
        for (var product : products) ids.add(product.get("id").asLong());
        return ids;
    }

    private void assertCartImages(String response, Map<Long, String> expectedImages) throws Exception {
        var items = new com.fasterxml.jackson.databind.ObjectMapper().readTree(response);
        assertEquals(expectedImages.size(), items.size());
        for (var item : items) {
            long productId = item.get("productId").asLong();
            assertEquals(expectedImages.get(productId), item.get("imageUrl").asText());
        }
    }

    private void assertCatalogExpansion() {
        String catalogFilter = "sku LIKE 'NC-__-___' AND LENGTH(sku) = 9";
        int catalogCount = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM products WHERE " + catalogFilter, Integer.class);
        assertTrue(catalogCount >= 100);
        assertEquals(catalogCount, jdbcTemplate.queryForObject(
            "SELECT COUNT(DISTINCT sku) FROM products WHERE " + catalogFilter, Integer.class));
        assertEquals(catalogCount, jdbcTemplate.queryForObject(
            "SELECT COUNT(DISTINCT id) FROM products WHERE " + catalogFilter, Integer.class));
        assertEquals(catalogCount, jdbcTemplate.queryForObject(
            "SELECT COUNT(image_url) FROM products WHERE " + catalogFilter, Integer.class));
        assertEquals(catalogCount, jdbcTemplate.queryForObject(
            "SELECT COUNT(DISTINCT image_url) FROM products WHERE " + catalogFilter, Integer.class));
        assertEquals(0, jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM products WHERE " + catalogFilter + " AND image_url IS NULL", Integer.class));
        for (String categoryPrefix : new String[]{
            "NC-EL-%", "NC-MO-%", "NC-LP-%", "NC-FM-%", "NC-FW-%",
            "NC-SH-%", "NC-WA-%", "NC-BG-%", "NC-HK-%", "NC-BP-%"
        }) {
            int categoryCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM products WHERE sku LIKE ? AND LENGTH(sku) = 9",
                Integer.class, categoryPrefix);
            assertTrue(categoryCount >= 10 && categoryCount <= 15);
        }
    }

    private String bearer(String token) {
        return "Bearer " + token;
    }
}
