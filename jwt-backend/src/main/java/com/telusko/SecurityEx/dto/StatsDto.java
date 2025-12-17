package com.telusko.SecurityEx.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Map;
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StatsDto {
    long totalCompanies;
    long totalEmployees;
    long totalInventoryItems;
    BigDecimal totalInventoryValue;
    long outOfStockCount;
    Map<String,Long> employeesByDepartment;

}
