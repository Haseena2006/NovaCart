package com.novacart.controller;

import com.novacart.model.Order;
import com.novacart.service.OrderService;
import com.novacart.service.CurrentUserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class OrderController {
    private final OrderService orderService;
    private final CurrentUserService currentUserService;

    public OrderController(OrderService orderService, CurrentUserService currentUserService) {
        this.orderService = orderService;
        this.currentUserService = currentUserService;
    }

    @PostMapping("/checkout")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<Order> checkout(@RequestBody Order order, Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.checkout(currentUserService.getId(authentication), order));
    }

    @GetMapping("/orders")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<List<Order>> getOrders(Authentication authentication) {
        return ResponseEntity.ok(orderService.getOrdersByUser(currentUserService.getId(authentication)));
    }

    @GetMapping("/orders/{id}")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(orderService.findByIdForUser(id, currentUserService.getId(authentication)));
    }
}
