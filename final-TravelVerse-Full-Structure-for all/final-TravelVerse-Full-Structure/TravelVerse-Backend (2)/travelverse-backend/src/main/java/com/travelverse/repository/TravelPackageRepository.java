package com.travelverse.repository;

import com.travelverse.entity.TravelPackage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TravelPackageRepository extends JpaRepository<TravelPackage, Long> {

    // ==========================================
    // Find by Package Code
    // ==========================================
    Optional<TravelPackage> findByPackageCode(String packageCode);

    // ==========================================
    // Find by Status
    // ==========================================
    List<TravelPackage> findByStatus(String status);

    // ==========================================
    // Featured Packages
    // ==========================================
    List<TravelPackage> findByFeaturedTrue();

    // ==========================================
    // Featured Package Count
    // ==========================================
    long countByFeaturedTrue();

    // ==========================================
    // Find by Category
    // ==========================================
    List<TravelPackage> findByCategoryIgnoreCase(String category);
}