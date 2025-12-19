package com.telusko.SecurityEx.controller;


import com.telusko.SecurityEx.model.Supplier;
import com.telusko.SecurityEx.service.SupplierService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/suppliers")
public class SupplierController {


    private final SupplierService supplierService;

    public SupplierController(SupplierService supplierService) {
        this.supplierService = supplierService;
    }

    @GetMapping("/{companyId}")
    public List<Supplier> getSuppliers(@PathVariable Long companyId) {
        return supplierService.getSuppliers(companyId);
    }

    @GetMapping("/getAll")
    public List<Supplier> getAllSuppliers() {
        return supplierService.getAllSuppliers();
    }

    @PostMapping("/{companyId}")
    public Supplier addSupplier(@PathVariable Long companyId, @RequestBody Supplier supplier) {
        return supplierService.addSupplier(companyId, supplier);
    }

    @PutMapping("/{supplierId}")
    public Supplier updateSupplier(@PathVariable Long supplierId, @RequestBody Supplier updatedSupplier) {
        return supplierService.updateSupplier(supplierId, updatedSupplier);
    }

    @DeleteMapping("/{supplierId}")
    public void deleteSupplier(@PathVariable Long supplierId) {
        supplierService.deleteSupplier(supplierId);
    }
}
