package com.travelverse.repository;

import com.travelverse.entity.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface HotelRepository extends JpaRepository<Hotel, Long> {

    // ==========================================
    // Find by Hotel Code
    // ==========================================
    Optional<Hotel> findByHotelCode(String hotelCode);

    // ==========================================
    // Find by Status
    // ==========================================
    List<Hotel> findByStatus(String status);

    // ==========================================
    // Featured Hotels
    // ==========================================
    List<Hotel> findByFeaturedTrue();

    // ==========================================
    // Featured Hotel Count
    // ==========================================
    long countByFeaturedTrue();

    // ==========================================
    // Find by City
    // ==========================================
    List<Hotel> findByCityIgnoreCase(String city);
}