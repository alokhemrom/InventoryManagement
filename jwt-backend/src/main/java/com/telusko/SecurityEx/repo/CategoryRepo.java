package com.telusko.SecurityEx.repo;

import com.telusko.SecurityEx.model.Category;
import com.telusko.SecurityEx.model.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CategoryRepo extends JpaRepository<Category, Long> {
    List<Category> findByCompany(Company company);
    List<Category> findByCompanyIdOrderByCategoryNameAsc(Long companyId);
}
