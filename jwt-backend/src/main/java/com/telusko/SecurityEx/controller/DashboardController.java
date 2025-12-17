package com.telusko.SecurityEx.controller;

import com.telusko.SecurityEx.dto.StatsDto;
import com.telusko.SecurityEx.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    DashboardService dashboardService;

    @GetMapping("/stats")
    public StatsDto getStats(){
        return dashboardService.getStats();
    }
}
