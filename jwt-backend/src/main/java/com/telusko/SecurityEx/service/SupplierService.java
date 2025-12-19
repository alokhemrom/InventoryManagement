package com.telusko.SecurityEx.service;

import com.telusko.SecurityEx.exception.ResourceNotFoundException;
import com.telusko.SecurityEx.model.Company;
import com.telusko.SecurityEx.model.Supplier;
import com.telusko.SecurityEx.model.Users;
import com.telusko.SecurityEx.repo.CompanyRepo;
import com.telusko.SecurityEx.repo.SupplierRepo;
import com.telusko.SecurityEx.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SupplierService {
    @Autowired
    public SupplierRepo supplierRepo;

    @Autowired
    public CompanyRepo companyRepo;


    @Autowired
    public UserRepo userRepo;


    public List<Supplier> getSuppliers(Long companyId) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName(); //this gives current loggedin username
        Users user = userRepo.findByUsername(username);

        if (user.getRole().equals("ADMIN") || user.getCompany().getId().equals(companyId)) {
            Company company = companyRepo.findById(companyId)
                    .orElseThrow(() -> new ResourceNotFoundException("Company not found"));
            return supplierRepo.findByCompany(company);
        } else {
            throw new AccessDeniedException("Unauthorized access");
        }
    }

    public List<Supplier> getAllSuppliers() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName(); //this gives current loggedin username
        Users user = userRepo.findByUsername(username);

        if (user.getRole().equals("ADMIN")) {

            return supplierRepo.findAll();
        } else {
            throw new AccessDeniedException("Unauthorized access");
        }
    }

    public Supplier addSupplier(Long companyId, Supplier supplier) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepo.findByUsername(username);

        Company company = companyRepo.findById(companyId)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found"));

        if (user.getRole().equals("ADMIN") || user.getCompany().getId().equals(companyId)) {
            supplier.setCompany(company);
            return supplierRepo.save(supplier);
        } else {
            throw new AccessDeniedException("Unauthorized access");
        }
    }

    public Supplier updateSupplier(Long supplierId, Supplier updatedSupplier) {


        String username = SecurityContextHolder.getContext().getAuthentication().getName();


        Supplier supplier = supplierRepo.findById(supplierId)
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found"));
        Users user = userRepo.findByUsername(username);

        if (user.getRole().equals("ADMIN") || supplier.getCompany().getId().equals(user.getCompany().getId())) {

            if (updatedSupplier.getSupplierName() != null) {
                supplier.setSupplierName(updatedSupplier.getSupplierName());
            }
            if(updatedSupplier.getContactPerson()!=null){
                supplier.setContactPerson(updatedSupplier.getContactPerson());
            }
            if(updatedSupplier.getAddress()!=null){
                supplier.setAddress(updatedSupplier.getAddress());
            }
            if(updatedSupplier.getEmail()!=null){
                supplier.setEmail(updatedSupplier.getEmail());
            }
            if(updatedSupplier.getPhone()!=null){
                supplier.setPhone(updatedSupplier.getPhone());
            }

            return supplierRepo.save(supplier);
        } else {
            throw new AccessDeniedException("Unauthorized access");
        }
    }

    public void deleteSupplier(Long supplierId) {
        Supplier supplier = supplierRepo.findById(supplierId)
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found"));

        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepo.findByUsername(username);

        if (user.getRole().equals("ADMIN") || supplier.getCompany().getId().equals(user.getCompany().getId())) {
            supplierRepo.delete(supplier);
        } else {
            throw new AccessDeniedException("Unauthorized access");
        }


    }
}
