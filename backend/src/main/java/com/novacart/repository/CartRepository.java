package com.novacart.repository;

import com.novacart.model.Cart;
import com.novacart.model.CartItem;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class CartRepository {
    private final JdbcTemplate jdbcTemplate;

    public CartRepository(JdbcTemplate jdbcTemplate) { this.jdbcTemplate = jdbcTemplate; }

    private final RowMapper<Cart> cartRowMapper = (rs, rowNum) -> {
        Cart cart = new Cart();
        cart.setId(rs.getLong("id"));
        cart.setUserId(rs.getLong("user_id"));
        cart.setTotalAmount(rs.getBigDecimal("total_amount"));
        cart.setCreatedAt(rs.getTimestamp("created_at"));
        cart.setUpdatedAt(rs.getTimestamp("updated_at"));
        return cart;
    };

    private final RowMapper<CartItem> cartItemRowMapper = (rs, rowNum) -> {
        CartItem item = new CartItem();
        item.setId(rs.getLong("id"));
        item.setCartId(rs.getLong("cart_id"));
        item.setProductId(rs.getLong("product_id"));
        item.setQuantity(rs.getInt("quantity"));
        item.setUnitPrice(rs.getBigDecimal("unit_price"));
        item.setProductName(rs.getString("product_name"));
        item.setImageUrl(rs.getString("image_url"));
        item.setStockQuantity(rs.getInt("stock_quantity"));
        item.setCreatedAt(rs.getTimestamp("created_at"));
        item.setUpdatedAt(rs.getTimestamp("updated_at"));
        return item;
    };

    public Optional<Cart> findByUserId(Long userId) {
        List<Cart> carts = jdbcTemplate.query("SELECT * FROM carts WHERE user_id = ?", cartRowMapper, userId);
        return carts.isEmpty() ? Optional.empty() : Optional.of(carts.get(0));
    }

    public Cart save(Cart cart) {
        if (cart.getId() == null) {
            Long id = JdbcGeneratedKey.insertAndReturnKey(jdbcTemplate,
                "INSERT INTO carts (user_id, total_amount, created_at, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)",
                cart.getUserId(), cart.getTotalAmount());
            cart.setId(id);
            return cart;
        }
        jdbcTemplate.update("UPDATE carts SET user_id = ?, total_amount = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?", cart.getUserId(), cart.getTotalAmount(), cart.getId());
        return cart;
    }

    public List<CartItem> getItemsByCartId(Long cartId) {
        return jdbcTemplate.query(
            "SELECT ci.id, ci.cart_id, ci.product_id, ci.quantity, " +
                "COALESCE(p.discount_price, p.price) AS unit_price, ci.created_at, ci.updated_at, " +
                "p.name AS product_name, p.image_url, p.stock_quantity " +
                "FROM cart_items ci JOIN products p ON p.id = ci.product_id " +
                "WHERE ci.cart_id = ? ORDER BY ci.created_at DESC",
            cartItemRowMapper, cartId);
    }

    public Optional<CartItem> findItemByCartAndProduct(Long cartId, Long productId) {
        String sql = "SELECT ci.id, ci.cart_id, ci.product_id, ci.quantity, " +
            "COALESCE(p.discount_price, p.price) AS unit_price, ci.created_at, ci.updated_at, " +
            "p.name AS product_name, p.image_url, p.stock_quantity " +
            "FROM cart_items ci JOIN products p ON p.id = ci.product_id " +
            "WHERE ci.cart_id = ? AND ci.product_id = ?";
        List<CartItem> items = jdbcTemplate.query(sql, cartItemRowMapper, cartId, productId);
        return items.isEmpty() ? Optional.empty() : Optional.of(items.get(0));
    }

    public CartItem saveItem(CartItem item) {
        if (item.getId() == null) {
            Long id = JdbcGeneratedKey.insertAndReturnKey(jdbcTemplate,
                "INSERT INTO cart_items (cart_id, product_id, quantity, unit_price, created_at, updated_at) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)",
                item.getCartId(), item.getProductId(), item.getQuantity(), item.getUnitPrice());
            item.setId(id);
            return item;
        }
        jdbcTemplate.update("UPDATE cart_items SET quantity = ?, unit_price = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
            item.getQuantity(), item.getUnitPrice(), item.getId());
        return item;
    }

    public void deleteItem(Long itemId) {
        jdbcTemplate.update("DELETE FROM cart_items WHERE id = ?", itemId);
    }

    public void clearCart(Long cartId) {
        jdbcTemplate.update("DELETE FROM cart_items WHERE cart_id = ?", cartId);
    }
}
