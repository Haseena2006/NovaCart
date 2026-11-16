package com.novacart.service;

import com.novacart.exception.ApiException;
import com.novacart.exception.ResourceNotFoundException;
import com.novacart.model.*;
import com.novacart.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(OrderRepository orderRepository, CartRepository cartRepository, ProductRepository productRepository, UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public Order checkout(Long userId, Order orderRequest) {
        userRepository.findById(userId).orElseThrow(() -> new ResourceNotFoundException("User", userId));
        Cart cart = cartRepository.findByUserId(userId).orElseThrow(() -> new ApiException("Cart is empty"));

        List<CartItem> items = cartRepository.getItemsByCartId(cart.getId());
        if (items.isEmpty()) {
            throw new ApiException("Cart is empty");
        }

        validateDeliveryDetails(orderRequest);
        String paymentMethod = orderRequest.getPaymentMethod() == null
            ? "CASH_ON_DELIVERY" : orderRequest.getPaymentMethod().trim().toUpperCase();
        if (!Set.of("CASH_ON_DELIVERY", "SIMULATED_ONLINE").contains(paymentMethod)) {
            throw new ApiException("Payment method must be CASH_ON_DELIVERY or SIMULATED_ONLINE");
        }

        BigDecimal subtotal = BigDecimal.ZERO;
        for (CartItem item : items) {
            Product product = productRepository.findByIdForUpdate(item.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product", item.getProductId()));
            if (product.getStockQuantity() < item.getQuantity()) {
                throw new ApiException("Insufficient stock for product: " + product.getName());
            }
            subtotal = subtotal.add(product.getDiscountPrice() != null ? product.getDiscountPrice().multiply(BigDecimal.valueOf(item.getQuantity())) : product.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
        }

        BigDecimal discount = BigDecimal.ZERO;
        BigDecimal deliveryCharge = subtotal.compareTo(new BigDecimal("5000")) > 0 ? BigDecimal.ZERO : new BigDecimal("250");
        BigDecimal total = subtotal.add(deliveryCharge).subtract(discount);

        orderRequest.setUserId(userId);
        orderRequest.setOrderNumber("NVC-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        orderRequest.setStatus("PLACED");
        orderRequest.setPaymentStatus("PENDING");
        orderRequest.setPaymentMethod(paymentMethod);
        orderRequest.setSubtotal(subtotal);
        orderRequest.setDiscount(discount);
        orderRequest.setDeliveryCharge(deliveryCharge);
        orderRequest.setTotalAmount(total);
        Order savedOrder = orderRepository.save(orderRequest);

        for (CartItem item : items) {
            Product product = productRepository.findByIdForUpdate(item.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product", item.getProductId()));
            OrderItem orderItem = new OrderItem();
            orderItem.setOrderId(savedOrder.getId());
            orderItem.setProductId(product.getId());
            orderItem.setProductName(product.getName());
            orderItem.setImageUrl(product.getImageUrl());
            orderItem.setQuantity(item.getQuantity());
            orderItem.setUnitPrice(product.getDiscountPrice() != null ? product.getDiscountPrice() : product.getPrice());
            orderItem.setTotalPrice(orderItem.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
            orderRepository.saveOrderItem(orderItem);

            if (productRepository.updateStock(product.getId(), item.getQuantity()) != 1) {
                throw new ApiException("Stock changed during checkout for product: " + product.getName());
            }
        }

        Payment payment = new Payment();
        payment.setOrderId(savedOrder.getId());
        payment.setPaymentMethod(savedOrder.getPaymentMethod());
        payment.setPaymentStatus("PENDING");
        payment.setAmount(total);
        String referencePrefix = "SIMULATED_ONLINE".equals(paymentMethod) ? "SIMULATED-PENDING-" : "COD-PENDING-";
        payment.setTransactionReference(referencePrefix + UUID.randomUUID().toString().substring(0, 10).toUpperCase());
        orderRepository.savePayment(payment);

        cartRepository.clearCart(cart.getId());
        return orderRepository.findById(savedOrder.getId())
            .orElseThrow(() -> new IllegalStateException("Completed order could not be loaded"));
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findOrdersByUser(userId);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order findById(Long orderId) {
        return orderRepository.findById(orderId).orElseThrow(() -> new ResourceNotFoundException("Order", orderId));
    }

    public Order findByIdForUser(Long orderId, Long userId) {
        return orderRepository.findByIdForUser(orderId, userId)
            .orElseThrow(() -> new ResourceNotFoundException("Order", orderId));
    }

    @Transactional
    public Order updateStatus(Long orderId, String requestedStatus) {
        Order order = findById(orderId);
        String status = requestedStatus == null ? "" : requestedStatus.trim().toUpperCase();
        if (!Set.of("PLACED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED").contains(status)) {
            throw new ApiException("Order status must be PLACED, PROCESSING, SHIPPED, DELIVERED, or CANCELLED");
        }
        order.setStatus(status);
        orderRepository.updateStatus(orderId, status);
        return findById(orderId);
    }

    @Transactional
    public Order markCodPaymentCollected(Long orderId) {
        Order order = findById(orderId);
        if (!"CASH_ON_DELIVERY".equals(order.getPaymentMethod())
            || !"DELIVERED".equals(order.getStatus())
            || !"PENDING".equals(order.getPaymentStatus())) {
            throw new ApiException("Only a delivered COD order with pending payment can be marked collected");
        }
        if (orderRepository.updatePaymentStatus(orderId, "PAID") != 1) {
            throw new ApiException("Unable to record payment collection for this order");
        }
        return findById(orderId);
    }

    private void validateDeliveryDetails(Order order) {
        if (order.getDeliveryName() == null || order.getDeliveryName().isBlank()
            || order.getPhoneNumber() == null || order.getPhoneNumber().isBlank()
            || order.getDeliveryAddress() == null || order.getDeliveryAddress().isBlank()
            || order.getCity() == null || order.getCity().isBlank()
            || order.getState() == null || order.getState().isBlank()
            || order.getPostalCode() == null || order.getPostalCode().isBlank()) {
            throw new ApiException("Complete delivery name, phone, address, city, state, and postal code");
        }
    }
}
