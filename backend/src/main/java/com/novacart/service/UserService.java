package com.novacart.service;

import com.novacart.exception.ApiException;
import com.novacart.exception.ResourceNotFoundException;
import com.novacart.model.User;
import com.novacart.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User getProfile(Long userId) {
        return userRepository.findById(userId).orElseThrow(() -> new ResourceNotFoundException("User", userId));
    }

    public User updateProfile(Long userId, User updatedUser) {
        User current = getProfile(userId);
        current.setFullName(updatedUser.getFullName());
        current.setPhoneNumber(updatedUser.getPhoneNumber());
        return userRepository.save(current);
    }

    public void changePassword(Long userId, String oldPassword, String newPassword) {
        User user = getProfile(userId);
        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new ApiException("Old password does not match");
        }
        if (newPassword == null || newPassword.length() < 8) {
            throw new ApiException("New password must have at least 8 characters");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User updateCustomerEnabled(Long userId, boolean enabled) {
        User user = getProfile(userId);
        if (!"CUSTOMER".equals(user.getRole())) {
            throw new ApiException("Only customer accounts can be managed here");
        }
        userRepository.updateEnabled(userId, enabled);
        return getProfile(userId);
    }
}
