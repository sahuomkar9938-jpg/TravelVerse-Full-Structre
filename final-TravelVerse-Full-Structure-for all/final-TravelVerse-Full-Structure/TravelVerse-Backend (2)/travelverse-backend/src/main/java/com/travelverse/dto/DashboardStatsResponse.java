package com.travelverse.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsResponse {

    // ==========================
    // Users
    // ==========================
    private long totalUsers;

    // ==========================
    // Hotels
    // ==========================
    private long totalHotels;
    private long featuredHotels;

    // ==========================
    // Flights
    // ==========================
    private long totalFlights;

    // ==========================
    // Packages
    // ==========================
    private long totalPackages;
    private long featuredPackages;

    // ==========================
    // Bookings
    // ==========================
    private long totalBookings;
    private long confirmedBookings;
    private long cancelledBookings;
    private long pendingBookings;

    // ==========================
    // Revenue
    // ==========================
    private double totalRevenue;
}