package com.novacart.repository;

import com.novacart.model.Review;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class ReviewRepository {
    private final JdbcTemplate jdbcTemplate;

    public ReviewRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Review> reviewRowMapper = (rs, rowNum) -> {
        Review review = new Review();
        review.setId(rs.getLong("id"));
        review.setProductId(rs.getLong("product_id"));
        review.setUserId(rs.getLong("user_id"));
        review.setRating(rs.getInt("rating"));
        review.setComment(rs.getString("comment"));
        review.setCreatedAt(rs.getTimestamp("created_at"));
        return review;
    };

    public List<Review> findByProductId(Long productId) {
        return jdbcTemplate.query("SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC", reviewRowMapper, productId);
    }

    public Review save(Review review) {
        String sql = "INSERT INTO reviews (product_id, user_id, rating, comment, created_at) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)";
        Long id = JdbcGeneratedKey.insertAndReturnKey(
            jdbcTemplate, sql, review.getProductId(), review.getUserId(), review.getRating(), review.getComment());
        review.setId(id);
        return review;
    }
}
