package com.novacart.repository;

import com.novacart.model.User;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.List;
import java.util.Optional;

@Repository
public class UserRepository {
    private final JdbcTemplate jdbcTemplate;

    public UserRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<User> userRowMapper = (rs, rowNum) -> {
        User user = new User();
        user.setId(rs.getLong("id"));
        user.setFullName(rs.getString("full_name"));
        user.setEmail(rs.getString("email"));
        user.setPhoneNumber(rs.getString("phone_number"));
        user.setPassword(rs.getString("password"));
        user.setRole(rs.getString("role"));
        user.setEnabled(rs.getBoolean("enabled"));
        user.setCreatedAt(rs.getTimestamp("created_at"));
        user.setUpdatedAt(rs.getTimestamp("updated_at"));
        return user;
    };

    public Optional<User> findByEmail(String email) {
        String sql = "SELECT * FROM users WHERE email = ?";
        List<User> users = jdbcTemplate.query(sql, userRowMapper, email);
        return users.isEmpty() ? Optional.empty() : Optional.of(users.get(0));
    }

    public Optional<User> findById(Long id) {
        String sql = "SELECT * FROM users WHERE id = ?";
        List<User> users = jdbcTemplate.query(sql, userRowMapper, id);
        return users.isEmpty() ? Optional.empty() : Optional.of(users.get(0));
    }

    public List<User> findAll() {
        String sql = "SELECT * FROM users ORDER BY created_at DESC";
        return jdbcTemplate.query(sql, userRowMapper);
    }

    public int countCustomers() {
        return jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM users WHERE role = 'CUSTOMER'", Integer.class);
    }

    public int updateEnabled(Long id, boolean enabled) {
        return jdbcTemplate.update(
            "UPDATE users SET enabled = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND role = 'CUSTOMER'",
            enabled, id);
    }

    public User save(User user) {
        if (user.getId() == null) {
            String sql = "INSERT INTO users (full_name, email, phone_number, password, role, enabled, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)";
            Long generatedId = JdbcGeneratedKey.insertAndReturnKey(
                jdbcTemplate, sql, user.getFullName(), user.getEmail(), user.getPhoneNumber(),
                user.getPassword(), user.getRole(), user.isEnabled());
            user.setId(generatedId);
            return user;
        }
        String sql = "UPDATE users SET full_name = ?, email = ?, phone_number = ?, password = ?, role = ?, enabled = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?";
        jdbcTemplate.update(sql, user.getFullName(), user.getEmail(), user.getPhoneNumber(), user.getPassword(), user.getRole(), user.isEnabled(), user.getId());
        return user;
    }

    public User updateProfile(Long userId, String fullName, String phoneNumber) {
        String sql = "UPDATE users SET full_name = ?, phone_number = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?";
        jdbcTemplate.update(sql, fullName, phoneNumber, userId);
        return findById(userId).orElseThrow();
    }
}
