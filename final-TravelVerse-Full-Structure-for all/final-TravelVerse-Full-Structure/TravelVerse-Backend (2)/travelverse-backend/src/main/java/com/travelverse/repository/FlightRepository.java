package com.travelverse.repository;

import com.travelverse.entity.Flight;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FlightRepository extends JpaRepository<Flight, Long> {

    // ==========================================
    // Find by Flight Code
    // ==========================================
    Optional<Flight> findByFlightCode(String flightCode);

    // ==========================================
    // Find by Status
    // ==========================================
    List<Flight> findByStatus(String status);

    // ==========================================
    // Featured Flights
    // ==========================================
    List<Flight> findByFeaturedTrue();

    // ==========================================
    // Featured Flight Count
    // ==========================================
    long countByFeaturedTrue();

    // ==========================================
    // Search Flights
    // ==========================================
    List<Flight> findByFromCityIgnoreCaseAndToCityIgnoreCase(
            String from,
            String to
    );
}