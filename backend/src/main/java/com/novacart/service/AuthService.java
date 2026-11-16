package com.novacart.service;

import com.novacart.dto.AuthLoginRequest;
import com.novacart.dto.AuthRegistrationRequest;
import com.novacart.exception.ApiException;
import com.novacart.model.User;
import com.novacart.repository.UserRepository;
import com.novacart.security.JwtService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.sql.Timestamp;
import java.util.Map;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Value("${app.admin.email:admin@novacart.com}")
    private String adminEmail;

    @Value("${app.admin.password:}")
    private String adminPassword;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    public User register(AuthRegistrationRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new ApiException("Email already exists");
        }
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new ApiException("Passwords do not match");
        }
        if (request.getPassword().length() < 8) {
            throw new ApiException("Password must be at least 8 characters");
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail().trim());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("CUSTOMER");
        user.setEnabled(true);
        user.setCreatedAt(new Timestamp(System.currentTimeMillis()));
        user.setUpdatedAt(new Timestamp(System.currentTimeMillis()));
        return userRepository.save(user);
    }

    public Map<String, Object> login(AuthLoginRequest request) {
        Authentication auth = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail()).orElseThrow(() -> new ApiException("User not found"));

        return Map.of(
            "message", "Login successful",
            "accessToken", jwtService.generateToken((org.springframework.security.core.userdetails.UserDetails) auth.getPrincipal()),
            "tokenType", "Bearer",
            "expiresIn", jwtService.getExpirationMillis(),
            "user", Map.of(
                "id", user.getId(),
                "fullName", user.getFullName(),
                "email", user.getEmail(),
                "role", user.getRole()
            )
        );
    }

    public void initializeAdminUser() {
        if (userRepository.findByEmail(adminEmail).isEmpty()) {
            if (adminEmail == null || adminEmail.isBlank() || adminPassword == null || adminPassword.length() < 12) {
                throw new IllegalStateException("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters before creating the first admin account");
            }
            User admin = new User();
            admin.setFullName("NovaCart Admin");
            admin.setEmail(adminEmail);
            admin.setPhoneNumber("+1234567890");
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole("ADMIN");
            admin.setEnabled(true);
            admin.setCreatedAt(new Timestamp(System.currentTimeMillis()));
            admin.setUpdatedAt(new Timestamp(System.currentTimeMillis()));
            userRepository.save(admin);
        }
    }
}
