package com.novacart.controller;

import com.novacart.model.Order;
import com.novacart.model.User;
import com.novacart.service.AdminService;
import com.novacart.service.OrderService;
import com.novacart.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    private final AdminService adminService;
    private final OrderService orderService;
    private final UserService userService;

    public AdminController(AdminService adminService, OrderService orderService, UserService userService) {
        this.adminService = adminService;
        this.orderService = orderService;
        this.userService = userService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboard() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @PutMapping("/orders/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(orderService.updateStatus(id, status));
    }

    @PutMapping("/orders/{id}/payment-collected")
    public ResponseEntity<Order> markCodPaymentCollected(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.markCodPaymentCollected(id));
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PutMapping("/users/{id}/enabled")
    public ResponseEntity<User> updateCustomerEnabled(@PathVariable Long id, @RequestParam boolean enabled) {
        return ResponseEntity.ok(userService.updateCustomerEnabled(id, enabled));
    }
}
