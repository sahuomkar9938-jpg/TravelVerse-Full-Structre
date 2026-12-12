package com.travelverse.controller;

import com.travelverse.dto.ApiResponse;
import com.travelverse.entity.TravelPackage;
import com.travelverse.service.TravelPackageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packages")
@RequiredArgsConstructor
public class PackageController {

    private final TravelPackageService travelPackageService;

    // ==========================
    // Public APIs
    // ==========================

    @GetMapping
    public ResponseEntity<ApiResponse<List<TravelPackage>>> getAllPackages() {

        return ResponseEntity.ok(
                ApiResponse.ok(
                        travelPackageService.getAllPackages()
                )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TravelPackage>> getPackageById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                ApiResponse.ok(
                        travelPackageService.getPackageById(id)
                )
        );
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<TravelPackage>>> getFeaturedPackages() {

        return ResponseEntity.ok(
                ApiResponse.ok(
                        travelPackageService.getFeaturedPackages()
                )
        );
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<TravelPackage>>> getByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                ApiResponse.ok(
                        travelPackageService.getByCategory(category)
                )
        );
    }

    // ==========================
    // Admin APIs
    // ==========================

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<TravelPackage>> createPackage(
            @RequestBody TravelPackage pkg) {

        TravelPackage saved =
                travelPackageService.createPackage(pkg);

        return ResponseEntity.ok(
                ApiResponse.ok(
                        "Package created successfully",
                        saved
                )
        );
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<TravelPackage>> updatePackage(
            @PathVariable Long id,
            @RequestBody TravelPackage pkg) {

        TravelPackage updated =
                travelPackageService.updatePackage(id, pkg);

        return ResponseEntity.ok(
                ApiResponse.ok(
                        "Package updated successfully",
                        updated
                )
        );
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deletePackage(
            @PathVariable Long id) {

        travelPackageService.deletePackage(id);

        return ResponseEntity.ok(
                ApiResponse.ok(
                        "Package deleted successfully",
                        null
                )
        );
    }
}