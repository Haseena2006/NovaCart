package com.novacart.service;

import com.novacart.exception.ApiException;
import com.novacart.exception.ResourceNotFoundException;
import com.novacart.model.Category;
import com.novacart.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {
    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public Category getById(Long id) {
        return categoryRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Category", id));
    }

    public Category create(Category category) {
        if (category.getName() == null || category.getName().isBlank()) {
            throw new ApiException("Category name is required");
        }
        return categoryRepository.save(category);
    }

    public Category update(Long id, Category category) {
        Category existing = getById(id);
        if (category.getName() == null || category.getName().isBlank()) {
            throw new ApiException("Category name is required");
        }
        existing.setName(category.getName());
        existing.setDescription(category.getDescription());
        existing.setImageUrl(category.getImageUrl());
        return categoryRepository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        categoryRepository.deleteById(id);
    }
}
