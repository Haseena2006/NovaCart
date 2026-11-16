package com.novacart.controller;

import com.novacart.model.User;
import com.novacart.service.UserService;
import com.novacart.service.CurrentUserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class UserController {
    private final UserService userService;
    private final CurrentUserService currentUserService;

    public UserController(UserService userService, CurrentUserService currentUserService) {
        this.userService = userService;
        this.currentUserService = currentUserService;
    }

    private Long currentUserId(Authentication authentication) {
        return currentUserService.getId(authentication);
    }

    @GetMapping("/users/profile")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<User> getProfile(Authentication authentication) {
        return ResponseEntity.ok(userService.getProfile(currentUserId(authentication)));
    }

    @PutMapping("/users/profile")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<User> updateProfile(@RequestBody User user, Authentication authentication) {
        return ResponseEntity.ok(userService.updateProfile(currentUserId(authentication), user));
    }
}
