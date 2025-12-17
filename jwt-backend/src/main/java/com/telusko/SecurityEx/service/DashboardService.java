package com.telusko.SecurityEx.service;


import com.telusko.SecurityEx.dto.StatsDto;
import com.telusko.SecurityEx.repo.CompanyRepo;
import com.telusko.SecurityEx.repo.EmployeeRepo;
import com.telusko.SecurityEx.repo.InventoryRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class DashboardService {
    @Autowired
    private CompanyRepo companyRepo;

    @Autowired
    private EmployeeRepo employeeRepo;

    @Autowired
    private InventoryRepo inventoryRepo;





    public StatsDto getStats(){
        long totalCompanies = companyRepo.count();
        long totalEmployees = employeeRepo.count();
        long totalInventoryItems = inventoryRepo.count();
        BigDecimal totalInventoryValue = Optional.ofNullable(inventoryRepo.getTotalInventoryValue()).orElse(BigDecimal.ZERO);
        long outOfStockCount=Optional.ofNullable(inventoryRepo.countWithZeroQuantity()).orElse(0L);
        Map<String, Long> employeesByDepartment = new HashMap<>();


        List<Object[]> result = employeeRepo.countEmployeesByDept();

        for(Object[] obj : result){
            employeesByDepartment.put((String)obj[0],(Long)obj[1]);
        }




        return new StatsDto(totalCompanies,totalEmployees,totalInventoryItems,totalInventoryValue,outOfStockCount,employeesByDepartment);
    }

}
