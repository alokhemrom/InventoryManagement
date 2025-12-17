package com.telusko.SecurityEx.repo;

import com.telusko.SecurityEx.model.Company;
import com.telusko.SecurityEx.model.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SupplierRepo extends JpaRepository<Supplier,Long> {
    List<Supplier> findByCompany(Company company);
}
