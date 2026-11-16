package com.novacart.repository;

import com.novacart.model.Wishlist;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class WishlistRepository {
    private final JdbcTemplate jdbcTemplate;

    public WishlistRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Wishlist> wishlistRowMapper = (rs, rowNum) -> {
        Wishlist wishlist = new Wishlist();
        wishlist.setId(rs.getLong("id"));
        wishlist.setUserId(rs.getLong("user_id"));
        wishlist.setProductId(rs.getLong("product_id"));
        wishlist.setCreatedAt(rs.getTimestamp("created_at"));
        return wishlist;
    };

    public List<Wishlist> findByUserId(Long userId) {
        return jdbcTemplate.query("SELECT * FROM wishlist WHERE user_id = ? ORDER BY created_at DESC", wishlistRowMapper, userId);
    }

    public Optional<Wishlist> findByUserAndProduct(Long userId, Long productId) {
        List<Wishlist> items = jdbcTemplate.query("SELECT * FROM wishlist WHERE user_id = ? AND product_id = ?", wishlistRowMapper, userId, productId);
        return items.isEmpty() ? Optional.empty() : Optional.of(items.get(0));
    }

    public Wishlist save(Wishlist wishlist) {
        String sql = "INSERT INTO wishlist (user_id, product_id, created_at) VALUES (?, ?, CURRENT_TIMESTAMP)";
        Long id = JdbcGeneratedKey.insertAndReturnKey(jdbcTemplate, sql, wishlist.getUserId(), wishlist.getProductId());
        wishlist.setId(id);
        return wishlist;
    }

    public void deleteById(Long id) {
        jdbcTemplate.update("DELETE FROM wishlist WHERE id = ?", id);
    }
}
