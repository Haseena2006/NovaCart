package com.novacart.repository;

import com.novacart.model.Category;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class CategoryRepository {
    private final JdbcTemplate jdbcTemplate;

    public CategoryRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Category> categoryRowMapper = (rs, rowNum) -> {
        Category category = new Category();
        category.setId(rs.getLong("id"));
        category.setName(rs.getString("name"));
        category.setDescription(rs.getString("description"));
        category.setImageUrl(rs.getString("image_url"));
        category.setCreatedAt(rs.getTimestamp("created_at"));
        category.setUpdatedAt(rs.getTimestamp("updated_at"));
        return category;
    };

    public List<Category> findAll() {
        String sql = "SELECT * FROM categories ORDER BY name ASC";
        return jdbcTemplate.query(sql, categoryRowMapper);
    }

    public Optional<Category> findById(Long id) {
        List<Category> categories = jdbcTemplate.query("SELECT * FROM categories WHERE id = ?", categoryRowMapper, id);
        return categories.isEmpty() ? Optional.empty() : Optional.of(categories.get(0));
    }

    public Category save(Category category) {
        if (category.getId() == null) {
            String sql = "INSERT INTO categories (name, description, image_url, created_at, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)";
            Long id = JdbcGeneratedKey.insertAndReturnKey(
                jdbcTemplate, sql, category.getName(), category.getDescription(), category.getImageUrl());
            category.setId(id);
            return category;
        }
        String sql = "UPDATE categories SET name = ?, description = ?, image_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?";
        jdbcTemplate.update(sql, category.getName(), category.getDescription(), category.getImageUrl(), category.getId());
        return category;
    }

    public void deleteById(Long id) {
        jdbcTemplate.update("DELETE FROM categories WHERE id = ?", id);
    }
}
