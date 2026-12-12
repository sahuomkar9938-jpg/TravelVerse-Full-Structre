package com.travelverse.repository;

import com.travelverse.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    // ==========================================
    // User Bookings
    // ==========================================
    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);

    // ==========================================
    // Booking Code
    // ==========================================
    Optional<Booking> findByBookingCode(String bookingCode);

    // ==========================================
    // Booking Status
    // ==========================================
    List<Booking> findByBookingStatus(String status);

    long countByBookingStatus(String status);

    // ==========================================
    // Payment Status
    // ==========================================
    List<Booking> findByPaymentStatus(String status);

    long countByPaymentStatus(String status);

    // ==========================================
    // Revenue
    // ==========================================
    @Query("SELECT COALESCE(SUM(b.amount),0) FROM Booking b")
    Double getTotalRevenue();
}