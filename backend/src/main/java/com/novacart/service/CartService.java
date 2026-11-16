package com.novacart.service;

import com.novacart.exception.ApiException;
import com.novacart.exception.ResourceNotFoundException;
import com.novacart.model.Cart;
import com.novacart.model.CartItem;
import com.novacart.model.Product;
import com.novacart.model.User;
import com.novacart.repository.CartRepository;
import com.novacart.repository.ProductRepository;
import com.novacart.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class CartService {
    private final CartRepository cartRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public CartService(CartRepository cartRepository, UserRepository userRepository, ProductRepository productRepository) {
        this.cartRepository = cartRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    public Cart getOrCreateCart(Long userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new ResourceNotFoundException("User", userId));
        return cartRepository.findByUserId(user.getId()).orElseGet(() -> {
            Cart cart = new Cart();
            cart.setUserId(user.getId());
            cart.setTotalAmount(BigDecimal.ZERO);
            return cartRepository.save(cart);
        });
    }

    public List<CartItem> getCartItems(Long userId) {
        Cart cart = getOrCreateCart(userId);
        return cartRepository.getItemsByCartId(cart.getId());
    }

    @Transactional
    public CartItem addItem(Long userId, Long productId, Integer quantity) {
        Cart cart = getOrCreateCart(userId);
        Product product = productRepository.findById(productId).orElseThrow(() -> new ResourceNotFoundException("Product", productId));

        if (quantity == null || quantity <= 0) {
            throw new ApiException("Quantity must be greater than zero");
        }
        CartItem existingItem = cartRepository.findItemByCartAndProduct(cart.getId(), productId).orElse(null);
        int newQuantity = quantity + (existingItem == null ? 0 : existingItem.getQuantity());
        if (product.getStockQuantity() < newQuantity) {
            throw new ApiException("Requested quantity exceeds available stock");
        }

        CartItem item = existingItem;
        if (item == null) {
            item = new CartItem();
            item.setCartId(cart.getId());
            item.setProductId(productId);
            item.setQuantity(0);
        }

        item.setQuantity(item.getQuantity() + quantity);
        item.setUnitPrice(product.getDiscountPrice() != null ? product.getDiscountPrice() : product.getPrice());
        cartRepository.saveItem(item);
        return cartRepository.findItemByCartAndProduct(cart.getId(), productId)
            .orElseThrow(() -> new IllegalStateException("Saved cart item could not be loaded"));
    }

    public CartItem updateItem(Long userId, Long itemId, Integer quantity) {
        Cart cart = getOrCreateCart(userId);
        CartItem item = cartRepository.getItemsByCartId(cart.getId()).stream()
            .filter(i -> i.getId().equals(itemId))
            .findFirst()
            .orElseThrow(() -> new ResourceNotFoundException("Cart item", itemId));

        Product product = productRepository.findById(item.getProductId()).orElseThrow(() -> new ResourceNotFoundException("Product", item.getProductId()));

        if (quantity == null || quantity <= 0) {
            cartRepository.deleteItem(itemId);
            return item;
        }
        if (product.getStockQuantity() < quantity) {
            throw new ApiException("Requested quantity exceeds stock available");
        }
        item.setQuantity(quantity);
        item.setUnitPrice(product.getDiscountPrice() != null ? product.getDiscountPrice() : product.getPrice());
        cartRepository.saveItem(item);
        return cartRepository.findItemByCartAndProduct(cart.getId(), item.getProductId())
            .orElseThrow(() -> new IllegalStateException("Updated cart item could not be loaded"));
    }

    public void removeItem(Long userId, Long itemId) {
        Cart cart = getOrCreateCart(userId);
        cartRepository.getItemsByCartId(cart.getId()).stream()
            .filter(item -> item.getId().equals(itemId))
            .findFirst()
            .orElseThrow(() -> new ResourceNotFoundException("Cart item", itemId));
        cartRepository.deleteItem(itemId);
    }

    public void clearCart(Long userId) {
        Cart cart = getOrCreateCart(userId);
        cartRepository.clearCart(cart.getId());
    }
}
