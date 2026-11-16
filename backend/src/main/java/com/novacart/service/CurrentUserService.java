package com.novacart.service;

import com.novacart.exception.ApiException;
import com.novacart.model.User;
import com.novacart.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class CurrentUserService {
    private final UserRepository userRepository;

    public CurrentUserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public Long getId(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new ApiException("Authentication is required");
        }
        User user = userRepository.findByEmail(authentication.getName())
            .orElseThrow(() -> new ApiException("Authenticated user no longer exists"));
        return user.getId();
    }

    public User getUser(Authentication authentication) {
        Long id = getId(authentication);
        return userRepository.findById(id).orElseThrow(() -> new ApiException("Authenticated user no longer exists"));
    }
}
