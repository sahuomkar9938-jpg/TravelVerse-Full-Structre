package com.travelverse.controller;

import com.travelverse.dto.ApiResponse;
import com.travelverse.dto.BookingRequest;
import com.travelverse.entity.Booking;
import com.travelverse.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    /** Create booking (authenticated user) */
    @PostMapping
    public ResponseEntity<ApiResponse<Booking>> createBooking(@Valid @RequestBody BookingRequest req) {
        Booking booking = bookingService.createBooking(req);
        return ResponseEntity.ok(ApiResponse.ok("Booking confirmed!", booking));
    }

    /** Get logged-in user's bookings */
    @GetMapping
    public ResponseEntity<ApiResponse<List<Booking>>> getMyBookings() {
        return ResponseEntity.ok(ApiResponse.ok(bookingService.getMyBookings()));
    }

    /** Get single booking by ID */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Booking>> getBookingById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(bookingService.getBookingById(id)));
    }

    /** Cancel booking */
    @PatchMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse<Booking>> cancelBooking(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok("Booking cancelled", bookingService.cancelBooking(id)));
    }

    // ── Admin only ──────────────────────────

    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<Booking>>> getAllBookings() {
        return ResponseEntity.ok(ApiResponse.ok(bookingService.getAllBookings()));
    }

    @PutMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Booking>> adminUpdateBooking(
            @PathVariable Long id, @RequestBody Booking booking) {
        return ResponseEntity.ok(ApiResponse.ok("Booking updated", bookingService.adminUpdateBooking(id, booking)));
    }

    @DeleteMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> adminDeleteBooking(@PathVariable Long id) {
        bookingService.deleteBooking(id);
        return ResponseEntity.ok(ApiResponse.ok("Booking deleted", null));
    }
}
