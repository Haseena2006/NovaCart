package com.novacart.controller;

import com.novacart.model.Wishlist;
import com.novacart.service.WishlistService;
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
public class WishlistController {
    private final WishlistService wishlistService;
    private final CurrentUserService currentUserService;

    public WishlistController(WishlistService wishlistService, CurrentUserService currentUserService) {
        this.wishlistService = wishlistService;
        this.currentUserService = currentUserService;
    }

    private Long currentUserId(Authentication authentication) {
        return currentUserService.getId(authentication);
    }

    @GetMapping("/wishlist")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<List<Wishlist>> getWishlist(Authentication authentication) {
        return ResponseEntity.ok(wishlistService.getWishlist(currentUserId(authentication)));
    }

    @PostMapping("/wishlist")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<Wishlist> addItem(@RequestParam Long productId, Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED).body(wishlistService.addItem(currentUserId(authentication), productId));
    }

    @DeleteMapping("/wishlist/{id}")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<Map<String, String>> removeItem(@PathVariable Long id, Authentication authentication) {
        wishlistService.removeItem(currentUserId(authentication), id);
        return ResponseEntity.ok(Map.of("message", "Wishlist item removed"));
    }
}
