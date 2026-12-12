package com.travelverse.service;

import com.travelverse.dto.DashboardStatsResponse;
import com.travelverse.repository.BookingRepository;
import com.travelverse.repository.FlightRepository;
import com.travelverse.repository.HotelRepository;
import com.travelverse.repository.TravelPackageRepository;
import com.travelverse.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final UserRepository userRepository;

    private final HotelRepository hotelRepository;

    private final FlightRepository flightRepository;

    private final TravelPackageRepository packageRepository;

    private final BookingRepository bookingRepository;

    // ==========================================
    // Dashboard Statistics
    // ==========================================
    public DashboardStatsResponse getDashboardStats() {

        long totalUsers =
                userRepository.count();

        long totalHotels =
                hotelRepository.count();

        long featuredHotels =
                hotelRepository.countByFeaturedTrue();

        long totalFlights =
                flightRepository.count();

        long totalPackages =
                packageRepository.count();

        long featuredPackages =
                packageRepository.countByFeaturedTrue();

        long totalBookings =
                bookingRepository.count();

        long confirmedBookings =
                bookingRepository.countByBookingStatus(
                        "CONFIRMED"
                );

        long cancelledBookings =
                bookingRepository.countByBookingStatus(
                        "CANCELLED"
                );
                        long pendingBookings =
                bookingRepository.countByBookingStatus(
                        "PENDING"
                );

        Double revenue =
                bookingRepository.getTotalRevenue();

        if (revenue == null) {
            revenue = 0.0;
        }

        return DashboardStatsResponse.builder()

                // Users
                .totalUsers(totalUsers)

                // Hotels
                .totalHotels(totalHotels)
                .featuredHotels(featuredHotels)

                // Flights
                .totalFlights(totalFlights)

                // Packages
                .totalPackages(totalPackages)
                .featuredPackages(featuredPackages)

                // Bookings
                .totalBookings(totalBookings)
                .confirmedBookings(confirmedBookings)
                .cancelledBookings(cancelledBookings)
                .pendingBookings(pendingBookings)

                // Revenue
                .totalRevenue(revenue)

                .build();
    }

}
