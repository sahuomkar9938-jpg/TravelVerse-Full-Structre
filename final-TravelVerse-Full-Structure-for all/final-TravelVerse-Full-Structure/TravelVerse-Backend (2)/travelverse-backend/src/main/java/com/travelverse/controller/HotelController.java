package com.travelverse.controller;

import com.travelverse.dto.ApiResponse;
import com.travelverse.entity.Hotel;
import com.travelverse.service.HotelService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
@RequiredArgsConstructor
public class HotelController {

    private final HotelService hotelService;

    // ==========================
    // Public APIs
    // ==========================

    @GetMapping
    public ResponseEntity<ApiResponse<List<Hotel>>> getAllHotels() {
        return ResponseEntity.ok(ApiResponse.ok(hotelService.getAllHotels()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Hotel>> getHotelById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(hotelService.getHotelById(id)));
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<Hotel>>> getFeaturedHotels() {
        return ResponseEntity.ok(ApiResponse.ok(hotelService.getFeaturedHotels()));
    }

    @GetMapping("/city/{city}")
    public ResponseEntity<ApiResponse<List<Hotel>>> getHotelsByCity(@PathVariable String city) {
        return ResponseEntity.ok(ApiResponse.ok(hotelService.getHotelsByCity(city)));
    }

    // ==========================
    // Admin APIs (Testing)
    // ==========================

    @PostMapping
    // @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Hotel>> createHotel(@RequestBody Hotel hotel) {

        Hotel saved = hotelService.createHotel(hotel);

        return ResponseEntity.ok(
                ApiResponse.ok("Hotel created successfully", saved)
        );
    }

    @PutMapping("/{id}")
    // @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Hotel>> updateHotel(
            @PathVariable Long id,
            @RequestBody Hotel hotel) {

        Hotel updated = hotelService.updateHotel(id, hotel);

        return ResponseEntity.ok(
                ApiResponse.ok("Hotel updated successfully", updated)
        );
    }

    @DeleteMapping("/{id}")
    // @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteHotel(@PathVariable Long id) {

        hotelService.deleteHotel(id);

        return ResponseEntity.ok(
                ApiResponse.ok("Hotel deleted successfully", null)
        );
    }
}