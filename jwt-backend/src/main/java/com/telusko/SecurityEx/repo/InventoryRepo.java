package com.telusko.SecurityEx.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.telusko.SecurityEx.model.Company;
import com.telusko.SecurityEx.model.Inventory;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface InventoryRepo extends JpaRepository<Inventory, Long> {
    List<Inventory> findByCompany(Company company);
    List<Inventory> findByCompanyAndProductNameContaining(Company company, String productName);
    List<Inventory> findByCompanyAndQtyInStock(Company company, int qtyInStock);

    @Query("SELECT SUM(i.price * i.qtyInStock) FROM Inventory i")
    BigDecimal getTotalInventoryValue();


    @Query("SELECT COUNT(i) FROM Inventory i WHERE qtyInStock=0")
    long countWithZeroQuantity();
}
