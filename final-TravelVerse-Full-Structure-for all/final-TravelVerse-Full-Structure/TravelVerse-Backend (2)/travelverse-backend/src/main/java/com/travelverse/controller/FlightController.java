package com.travelverse.controller;

import com.travelverse.dto.ApiResponse;
import com.travelverse.entity.Flight;
import com.travelverse.service.FlightService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/flights")
@RequiredArgsConstructor
public class FlightController {

    private final FlightService flightService;

    // ==========================
    // Public APIs
    // ==========================

    @GetMapping
    public ResponseEntity<ApiResponse<List<Flight>>> getAllFlights() {
        return ResponseEntity.ok(
                ApiResponse.ok(flightService.getAllFlights())
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Flight>> getFlightById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                ApiResponse.ok(flightService.getFlightById(id))
        );
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<Flight>>> getFeaturedFlights() {

        return ResponseEntity.ok(
                ApiResponse.ok(flightService.getFeaturedFlights())
        );
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<Flight>>> searchFlights(
            @RequestParam String from,
            @RequestParam String to) {

        return ResponseEntity.ok(
                ApiResponse.ok(
                        flightService.searchFlights(from, to)
                )
        );
    }

    // ==========================
    // Admin APIs
    // ==========================

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Flight>> createFlight(
            @RequestBody Flight flight) {

        Flight saved = flightService.createFlight(flight);

        return ResponseEntity.ok(
                ApiResponse.ok(
                        "Flight created successfully",
                        saved
                )
        );
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Flight>> updateFlight(
            @PathVariable Long id,
            @RequestBody Flight flight) {

        Flight updated = flightService.updateFlight(id, flight);

        return ResponseEntity.ok(
                ApiResponse.ok(
                        "Flight updated successfully",
                        updated
                )
        );
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteFlight(
            @PathVariable Long id) {

        flightService.deleteFlight(id);

        return ResponseEntity.ok(
                ApiResponse.ok(
                        "Flight deleted successfully",
                        null
                )
        );
    }
}