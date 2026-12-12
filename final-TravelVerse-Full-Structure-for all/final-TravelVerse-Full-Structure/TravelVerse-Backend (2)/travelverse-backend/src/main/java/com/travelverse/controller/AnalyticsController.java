package com.travelverse.controller;

import com.travelverse.dto.ApiResponse;
import com.travelverse.dto.DashboardStatsResponse;
import com.travelverse.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    // ==========================================
    // Dashboard Statistics
    // ==========================================
    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<DashboardStatsResponse>>
    getDashboardStats() {

        DashboardStatsResponse stats =
                analyticsService.getDashboardStats();

        return ResponseEntity.ok(
                ApiResponse.ok(
                        "Dashboard statistics fetched successfully",
                        stats
                )
        );
    }

}