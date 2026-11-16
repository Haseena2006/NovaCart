package com.novacart.service;

import com.novacart.exception.ApiException;
import com.novacart.model.Wishlist;
import com.novacart.repository.WishlistRepository;
import com.novacart.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WishlistService {
    private final WishlistRepository wishlistRepository;
    private final ProductRepository productRepository;

    public WishlistService(WishlistRepository wishlistRepository, ProductRepository productRepository) {
        this.wishlistRepository = wishlistRepository;
        this.productRepository = productRepository;
    }

    public List<Wishlist> getWishlist(Long userId) {
        return wishlistRepository.findByUserId(userId);
    }

    public Wishlist addItem(Long userId, Long productId) {
        productRepository.findById(productId)
            .orElseThrow(() -> new com.novacart.exception.ResourceNotFoundException("Product", productId));
        if (wishlistRepository.findByUserAndProduct(userId, productId).isPresent()) {
            throw new ApiException("Product already exists in wishlist");
        }
        Wishlist wishlist = new Wishlist();
        wishlist.setUserId(userId);
        wishlist.setProductId(productId);
        return wishlistRepository.save(wishlist);
    }

    public void removeItem(Long userId, Long itemId) {
        Wishlist entry = wishlistRepository.findByUserId(userId).stream()
            .filter(w -> w.getId().equals(itemId))
            .findFirst()
            .orElseThrow(() -> new ApiException("Wishlist item not found"));
        wishlistRepository.deleteById(entry.getId());
    }
}
