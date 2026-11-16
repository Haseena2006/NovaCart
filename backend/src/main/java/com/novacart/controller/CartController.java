package com.novacart.controller;

import com.novacart.model.Cart;
import com.novacart.model.CartItem;
import com.novacart.service.CartService;
import com.novacart.service.CurrentUserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class CartController {
    private final CartService cartService;
    private final CurrentUserService currentUserService;

    public CartController(CartService cartService, CurrentUserService currentUserService) {
        this.cartService = cartService;
        this.currentUserService = currentUserService;
    }

    private Long currentUserId(Authentication authentication) {
        return currentUserService.getId(authentication);
    }

    @GetMapping("/cart")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<List<CartItem>> getCart(Authentication authentication) {
        return ResponseEntity.ok(cartService.getCartItems(currentUserId(authentication)));
    }

    @PostMapping("/cart")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<CartItem> addItem(@RequestParam Long productId, @RequestParam Integer quantity, Authentication authentication) {
        return ResponseEntity.ok(cartService.addItem(currentUserId(authentication), productId, quantity));
    }

    @PutMapping("/cart/items/{itemId}")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<CartItem> updateItem(@PathVariable Long itemId, @RequestParam Integer quantity, Authentication authentication) {
        return ResponseEntity.ok(cartService.updateItem(currentUserId(authentication), itemId, quantity));
    }

    @DeleteMapping("/cart/items/{itemId}")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<Map<String, String>> removeItem(@PathVariable Long itemId, Authentication authentication) {
        cartService.removeItem(currentUserId(authentication), itemId);
        return ResponseEntity.ok(Map.of("message", "Cart item removed"));
    }

    @DeleteMapping("/cart")
    @PreAuthorize("hasAnyRole('CUSTOMER','ADMIN')")
    public ResponseEntity<Map<String, String>> clearCart(Authentication authentication) {
        cartService.clearCart(currentUserId(authentication));
        return ResponseEntity.ok(Map.of("message", "Cart cleared"));
    }
}
