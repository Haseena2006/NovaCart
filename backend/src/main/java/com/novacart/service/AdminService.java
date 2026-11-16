package com.novacart.service;

import com.novacart.repository.OrderRepository;
import com.novacart.repository.ProductRepository;
import com.novacart.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AdminService {
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public AdminService(UserRepository userRepository, OrderRepository orderRepository, ProductRepository productRepository) {
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalProducts", productRepository.count());
        stats.put("totalCustomers", userRepository.countCustomers());
        stats.put("totalOrders", orderRepository.count());
        stats.put("totalRevenue", orderRepository.getPaidRevenue());
        return stats;
    }
}
