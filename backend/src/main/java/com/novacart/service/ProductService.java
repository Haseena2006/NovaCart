package com.novacart.service;

import com.novacart.exception.ApiException;
import com.novacart.exception.DuplicateProductException;
import com.novacart.exception.ResourceNotFoundException;
import com.novacart.model.Product;
import com.novacart.repository.ProductRepository;
import com.novacart.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.util.List;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<Product> getProducts(String keyword, Long categoryId, Double minPrice, Double maxPrice, String color, Boolean inStock, Double minRating, String sortBy, int page, int size) {
        if (page < 1 || size < 1 || size > 500) {
            throw new ApiException("Page must be positive and page size must be between 1 and 500");
        }
        int offset = (page - 1) * size;
        return productRepository.findAll(keyword, categoryId, minPrice, maxPrice, color, inStock, minRating, sortBy, offset, size);
    }

    public int getProductCount(String keyword, Long categoryId, Double minPrice, Double maxPrice, String color, Boolean inStock, Double minRating) {
        return productRepository.count(keyword, categoryId, minPrice, maxPrice, color, inStock, minRating);
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Product", id));
    }

    public Product save(Product product) {
        product.setSku(normalizeSku(product.getSku()));
        product.setImageUrl(normalizeImageUrl(product.getImageUrl()));
        validate(product);
        ensureUnique(product, null);
        return productRepository.save(product);
    }

    private void validate(Product product) {
        if (product.getSku() == null || product.getSku().isBlank()) {
            throw new ApiException("Product SKU is required");
        }
        if (product.getSku().length() > 100) {
            throw new ApiException("Product SKU cannot exceed 100 characters");
        }
        if (product.getName() == null || product.getName().isBlank()
            || product.getDescription() == null || product.getDescription().isBlank()
            || product.getColor() == null || product.getColor().isBlank()) {
            throw new ApiException("Product name, description, and color are required");
        }
        if (product.getCategoryId() == null || categoryRepository.findById(product.getCategoryId()).isEmpty()) {
            throw new ApiException("A valid product category is required");
        }
        if (product.getPrice() == null || product.getPrice().doubleValue() <= 0) {
            throw new ApiException("Product price must be greater than zero");
        }
        if (product.getDiscountPrice() != null
            && (product.getDiscountPrice().signum() < 0 || product.getDiscountPrice().compareTo(product.getPrice()) >= 0)) {
            throw new ApiException("Discount price must be non-negative and lower than the regular price");
        }
        if (product.getStockQuantity() == null || product.getStockQuantity() < 0) {
            throw new ApiException("Stock quantity cannot be negative");
        }
        if (product.getRating() != null
            && (product.getRating().signum() < 0 || product.getRating().compareTo(new java.math.BigDecimal("5")) > 0)) {
            throw new ApiException("Product rating must be between 0 and 5");
        }
        if (product.getImageUrl() != null
            && (product.getImageUrl().matches("(?i)^/?images/cat-.*")
                || product.getImageUrl().matches("(?i)^/?images/prod-default\\.jpg(?:\\?.*)?$")
                || product.getImageUrl().matches("(?i)^https?://[^/]+/images/(?:cat-|prod-default\\.jpg).*"))) {
            throw new ApiException("Use a unique product image; category and default images are not valid product images");
        }
    }

    public Product update(Long id, Product product) {
        Product existing = getProductById(id);
        String sku = normalizeSku(product.getSku());
        existing.setSku(sku == null ? existing.getSku() : sku);
        existing.setName(product.getName());
        existing.setDescription(product.getDescription());
        existing.setCategoryId(product.getCategoryId());
        existing.setPrice(product.getPrice());
        existing.setDiscountPrice(product.getDiscountPrice());
        existing.setColor(product.getColor());
        existing.setStockQuantity(product.getStockQuantity());
        existing.setRating(product.getRating());
        existing.setImageUrl(normalizeImageUrl(product.getImageUrl()));
        validate(existing);
        ensureUnique(existing, id);
        return productRepository.save(existing);
    }

    private void ensureUnique(Product product, Long currentId) {
        productRepository.findBySku(product.getSku()).ifPresent(existing -> {
            if (!existing.getId().equals(currentId)) {
                throw new DuplicateProductException("A product with this SKU already exists");
            }
        });
        if (product.getImageUrl() != null) {
            productRepository.findByImageUrl(product.getImageUrl()).ifPresent(existing -> {
                if (!existing.getId().equals(currentId)) {
                    throw new DuplicateProductException("This image is already assigned to another product");
                }
            });
        }
    }

    private String normalizeSku(String sku) {
        if (sku == null || sku.isBlank()) return null;
        return sku.trim();
    }

    private String normalizeImageUrl(String imageUrl) {
        if (imageUrl == null || imageUrl.isBlank()) return null;
        String normalized = imageUrl.trim().replace('\\', '/');
        if (normalized.startsWith("./")) normalized = normalized.substring(2);
        if (normalized.startsWith("/public/")) normalized = normalized.substring("/public".length());
        if (normalized.startsWith("public/")) normalized = normalized.substring("public".length());
        if (normalized.startsWith("images/")) normalized = "/" + normalized;
        if (normalized.matches("(?i)^https?://.*")) {
            try {
                URI uri = URI.create(normalized);
                if (uri.getHost() == null) {
                    throw new ApiException("Product image URL must be a valid URL or local asset path");
                }
                String path = uri.getPath();
                if (path != null && path.startsWith("/images/")) return path;
            } catch (IllegalArgumentException ex) {
                throw new ApiException("Product image URL must be a valid URL or local asset path");
            }
        } else {
            if (normalized.contains("://")) {
                throw new ApiException("Product image URL must use HTTP or HTTPS");
            }
            int suffixStart = normalized.length();
            int queryIndex = normalized.indexOf('?');
            int fragmentIndex = normalized.indexOf('#');
            if (queryIndex >= 0) suffixStart = Math.min(suffixStart, queryIndex);
            if (fragmentIndex >= 0) suffixStart = Math.min(suffixStart, fragmentIndex);
            normalized = normalized.substring(0, suffixStart);
            if (!normalized.startsWith("/")) {
                normalized = normalized.contains("/") ? "/" + normalized : "/images/" + normalized;
            }
        }
        return normalized;
    }

    public void delete(Long id) {
        getProductById(id);
        productRepository.deleteById(id);
    }
}
