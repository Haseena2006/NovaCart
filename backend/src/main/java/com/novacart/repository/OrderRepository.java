package com.novacart.repository;

import com.novacart.model.Order;
import com.novacart.model.OrderItem;
import com.novacart.model.Payment;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class OrderRepository {
    private final JdbcTemplate jdbcTemplate;

    public OrderRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Order> orderRowMapper = (rs, rowNum) -> {
        Order order = new Order();
        order.setId(rs.getLong("id"));
        order.setUserId(rs.getLong("user_id"));
        order.setOrderNumber(rs.getString("order_number"));
        order.setSubtotal(rs.getBigDecimal("subtotal"));
        order.setDiscount(rs.getBigDecimal("discount"));
        order.setDeliveryCharge(rs.getBigDecimal("delivery_charge"));
        order.setTotalAmount(rs.getBigDecimal("total_amount"));
        order.setStatus(rs.getString("status"));
        order.setPaymentStatus(rs.getString("payment_status"));
        order.setPaymentMethod(rs.getString("payment_method"));
        order.setDeliveryName(rs.getString("delivery_name"));
        order.setPhoneNumber(rs.getString("phone_number"));
        order.setDeliveryAddress(rs.getString("delivery_address"));
        order.setCity(rs.getString("city"));
        order.setState(rs.getString("state"));
        order.setPostalCode(rs.getString("postal_code"));
        order.setCreatedAt(rs.getTimestamp("created_at"));
        order.setUpdatedAt(rs.getTimestamp("updated_at"));
        return order;
    };

    private final RowMapper<OrderItem> orderItemRowMapper = (rs, rowNum) -> {
        OrderItem item = new OrderItem();
        item.setId(rs.getLong("id"));
        item.setOrderId(rs.getLong("order_id"));
        item.setProductId(rs.getLong("product_id"));
        item.setProductName(rs.getString("product_name"));
        item.setImageUrl(rs.getString("image_url"));
        item.setQuantity(rs.getInt("quantity"));
        item.setUnitPrice(rs.getBigDecimal("unit_price"));
        item.setTotalPrice(rs.getBigDecimal("total_price"));
        item.setCreatedAt(rs.getTimestamp("created_at"));
        return item;
    };

    private final RowMapper<Payment> paymentRowMapper = (rs, rowNum) -> {
        Payment payment = new Payment();
        payment.setId(rs.getLong("id"));
        payment.setOrderId(rs.getLong("order_id"));
        payment.setPaymentMethod(rs.getString("payment_method"));
        payment.setPaymentStatus(rs.getString("payment_status"));
        payment.setAmount(rs.getBigDecimal("amount"));
        payment.setTransactionReference(rs.getString("transaction_reference"));
        payment.setCreatedAt(rs.getTimestamp("created_at"));
        return payment;
    };

    public Order save(Order order) {
        if (order.getId() == null) {
            String sql = "INSERT INTO orders (user_id, order_number, subtotal, discount, delivery_charge, total_amount, status, payment_status, payment_method, delivery_name, phone_number, delivery_address, city, state, postal_code, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)";
            Long id = JdbcGeneratedKey.insertAndReturnKey(jdbcTemplate, sql,
                order.getUserId(), order.getOrderNumber(), order.getSubtotal(), order.getDiscount(), order.getDeliveryCharge(), order.getTotalAmount(),
                order.getStatus(), order.getPaymentStatus(), order.getPaymentMethod(), order.getDeliveryName(), order.getPhoneNumber(),
                order.getDeliveryAddress(), order.getCity(), order.getState(), order.getPostalCode());
            order.setId(id);
            return order;
        }
        String sql = "UPDATE orders SET status = ?, payment_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?";
        jdbcTemplate.update(sql, order.getStatus(), order.getPaymentStatus(), order.getId());
        return order;
    }

    public List<Order> findOrdersByUser(Long userId) {
        return addOrderItems(jdbcTemplate.query(
            "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC", orderRowMapper, userId));
    }

    public Optional<Order> findByIdForUser(Long id, Long userId) {
        List<Order> orders = jdbcTemplate.query(
            "SELECT * FROM orders WHERE id = ? AND user_id = ?", orderRowMapper, id, userId);
        return orders.isEmpty() ? Optional.empty() : Optional.of(addOrderItems(orders.get(0)));
    }

    public List<Order> findAll() {
        return addOrderItems(jdbcTemplate.query("SELECT * FROM orders ORDER BY created_at DESC", orderRowMapper));
    }

    public int updateStatus(Long id, String status) {
        return jdbcTemplate.update(
            "UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?", status, id);
    }

    public int updatePaymentStatus(Long orderId, String status) {
        int orderRows = jdbcTemplate.update(
            "UPDATE orders SET payment_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
            status, orderId);
        int paymentRows = jdbcTemplate.update(
            "UPDATE payments SET payment_status = ? WHERE order_id = ?", status, orderId);
        return orderRows == 1 && paymentRows == 1 ? 1 : 0;
    }

    public int count() {
        return jdbcTemplate.queryForObject("SELECT COUNT(*) FROM orders", Integer.class);
    }

    public java.math.BigDecimal getPaidRevenue() {
        return jdbcTemplate.queryForObject(
            "SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE payment_status = 'PAID'",
            java.math.BigDecimal.class);
    }

    public Optional<Order> findById(Long id) {
        List<Order> orders = jdbcTemplate.query("SELECT * FROM orders WHERE id = ?", orderRowMapper, id);
        return orders.isEmpty() ? Optional.empty() : Optional.of(addOrderItems(orders.get(0)));
    }

    public OrderItem saveOrderItem(OrderItem item) {
        String sql = "INSERT INTO order_items (order_id, product_id, product_name, image_url, quantity, unit_price, total_price, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)";
        Long id = JdbcGeneratedKey.insertAndReturnKey(jdbcTemplate, sql,
            item.getOrderId(), item.getProductId(), item.getProductName(), item.getImageUrl(),
            item.getQuantity(), item.getUnitPrice(), item.getTotalPrice());
        item.setId(id);
        return item;
    }

    public List<OrderItem> findItemsByOrderId(Long orderId) {
        return jdbcTemplate.query("SELECT * FROM order_items WHERE order_id = ?", orderItemRowMapper, orderId);
    }

    private List<Order> addOrderItems(List<Order> orders) {
        orders.forEach(this::addOrderItems);
        return orders;
    }

    private Order addOrderItems(Order order) {
        order.setItems(findItemsByOrderId(order.getId()));
        return order;
    }

    public Payment savePayment(Payment payment) {
        String sql = "INSERT INTO payments (order_id, payment_method, payment_status, amount, transaction_reference, created_at) VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)";
        Long id = JdbcGeneratedKey.insertAndReturnKey(jdbcTemplate, sql,
            payment.getOrderId(), payment.getPaymentMethod(), payment.getPaymentStatus(),
            payment.getAmount(), payment.getTransactionReference());
        payment.setId(id);
        return payment;
    }

    public Optional<Payment> findPaymentByOrderId(Long orderId) {
        List<Payment> payments = jdbcTemplate.query("SELECT * FROM payments WHERE order_id = ?", paymentRowMapper, orderId);
        return payments.isEmpty() ? Optional.empty() : Optional.of(payments.get(0));
    }
}
