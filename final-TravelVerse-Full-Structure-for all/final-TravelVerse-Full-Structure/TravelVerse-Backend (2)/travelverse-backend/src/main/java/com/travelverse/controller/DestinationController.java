package com.travelverse.controller;

import com.travelverse.dto.ApiResponse;
import com.travelverse.entity.Destination;
import com.travelverse.repository.DestinationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/destinations")
@RequiredArgsConstructor
public class DestinationController {

    private final DestinationRepository destinationRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Destination>>> getAllDestinations() {
        return ResponseEntity.ok(ApiResponse.ok(destinationRepository.findAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Destination>> getDestinationById(@PathVariable Long id) {
        Destination dest = destinationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Destination not found: " + id));
        return ResponseEntity.ok(ApiResponse.ok(dest));
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<Destination>>> getFeaturedDestinations() {
        return ResponseEntity.ok(ApiResponse.ok(destinationRepository.findByFeaturedTrue()));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Destination>> createDestination(@RequestBody Destination dest) {
        return ResponseEntity.ok(ApiResponse.ok("Destination created", destinationRepository.save(dest)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Destination>> updateDestination(
            @PathVariable Long id, @RequestBody Destination dest) {
        dest.setId(id);
        return ResponseEntity.ok(ApiResponse.ok("Destination updated", destinationRepository.save(dest)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteDestination(@PathVariable Long id) {
        destinationRepository.deleteById(id);
        return ResponseEntity.ok(ApiResponse.ok("Destination deleted", null));
    }
}
