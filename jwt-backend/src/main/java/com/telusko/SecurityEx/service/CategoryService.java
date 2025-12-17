package com.telusko.SecurityEx.service;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.telusko.SecurityEx.exception.ResourceNotFoundException;
import com.telusko.SecurityEx.model.Category;
import com.telusko.SecurityEx.model.Company;
import com.telusko.SecurityEx.model.Users;
import com.telusko.SecurityEx.repo.CategoryRepo;
import com.telusko.SecurityEx.repo.CompanyRepo;
import com.telusko.SecurityEx.repo.UserRepo;

import java.util.List;

@Service
public class CategoryService {

    @Autowired
    private CategoryRepo categoryRepo;

    @Autowired
    private CompanyRepo companyRepo;

    @Autowired
    private UserRepo userRepo;

    @Transactional
    public Category addCategory(Long companyId, Category category) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepo.findByUsername(username);

        Company company = companyRepo.findById(companyId)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found"));

        if (user.getRole().equals("ADMIN") || user.getCompany().getId().equals(companyId)) {
            category.setCompany(company);
            return categoryRepo.save(category);
        } else {
            throw new AccessDeniedException("Unauthorized access");
        }
    }

    @Transactional
    public Category updateCategory(Long categoryId, Category updatedCategory) {
        Category category = categoryRepo.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepo.findByUsername(username);

        if (user.getRole().equals("ADMIN") || category.getCompany().getId().equals(user.getCompany().getId())) {
            if (updatedCategory.getCategoryName() != null) {
                category.setCategoryName(updatedCategory.getCategoryName());
            }
            if (updatedCategory.getDescription() != null) {
                category.setDescription(updatedCategory.getDescription());
            }
            return categoryRepo.save(category);
        } else {
            throw new AccessDeniedException("Unauthorized access");
        }
    }

    @Transactional
    public void deleteCategory(Long categoryId) {
        Category category = categoryRepo.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepo.findByUsername(username);

        if (user.getRole().equals("ADMIN") || category.getCompany().getId().equals(user.getCompany().getId())) {
            categoryRepo.delete(category);
        } else {
            throw new AccessDeniedException("Unauthorized access");
        }
    }

    public List<Category> getCategories(Long companyId) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepo.findByUsername(username);

        if (user.getRole().equals("ADMIN") || user.getCompany().getId().equals(companyId)) {
            Company company = companyRepo.findById(companyId)
                    .orElseThrow(() -> new ResourceNotFoundException("Company not found"));
            return categoryRepo.findByCompanyIdOrderByCategoryNameAsc(companyId);
        } else {
            throw new AccessDeniedException("Unauthorized access");
        }
    }

    public Category getCategoryById(Long categoryId) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepo.findByUsername(username);

        Category category = categoryRepo.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        if (user.getRole().equals("ADMIN") || category.getCompany().getId().equals(user.getCompany().getId())) {
            return category;
        } else {
            throw new AccessDeniedException("Unauthorized access");
        }
    }
}
