package com.novacart.repository;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.sql.Timestamp;
import java.time.Instant;

@Repository
public class RevokedTokenRepository {
    private final JdbcTemplate jdbcTemplate;

    public RevokedTokenRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public boolean isRevoked(String tokenId) {
        Integer count = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM revoked_tokens WHERE token_id = ?", Integer.class, tokenId);
        return count != null && count > 0;
    }

    public void revoke(String tokenId, Instant expiresAt) {
        jdbcTemplate.update("DELETE FROM revoked_tokens WHERE expires_at <= CURRENT_TIMESTAMP");
        jdbcTemplate.update(
            "INSERT INTO revoked_tokens (token_id, expires_at) VALUES (?, ?)",
            tokenId, Timestamp.from(expiresAt));
    }
}
