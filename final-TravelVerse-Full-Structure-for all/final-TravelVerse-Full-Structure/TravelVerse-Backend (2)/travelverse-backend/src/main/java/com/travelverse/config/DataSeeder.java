package com.travelverse.config;

import com.travelverse.entity.*;
import com.travelverse.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final HotelRepository hotelRepository;
    private final FlightRepository flightRepository;
    private final TravelPackageRepository packageRepository;
    private final DestinationRepository destinationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedUsers();
        seedHotels();
        seedFlights();
        seedPackages();
        seedDestinations();
        log.info("✅ TravelVerse seed data loaded");
    }

    private void seedUsers() {
        if (userRepository.count() > 0) return;

        userRepository.saveAll(List.of(
            User.builder()
                .fullName("TravelVerse Admin")
                .email("admin@travelverse.com")
                .password(passwordEncoder.encode("admin123"))
                .role(User.Role.ADMIN)
                .build(),
            User.builder()
                .fullName("Demo User")
                .email("user@travelverse.com")
                .password(passwordEncoder.encode("user123"))
                .role(User.Role.USER)
                .city("Mumbai")
                .country("India")
                .build()
        ));
    }

    private void seedHotels() {
        if (hotelRepository.count() > 0) return;

        hotelRepository.saveAll(List.of(
            Hotel.builder()
                .hotelCode("HTL-1001")
                .name("The Oberoi Udaivilas")
                .city("Udaipur").country("India")
                .location("Lake Pichola, Udaipur")
                .price(24999.0).taxes(2999.0).discount(12)
                .rating(4.9)
                .roomType("Luxury Lake View Suite")
                .amenities("Free Breakfast, Pool, Spa, Airport Transfer, Free WiFi")
                .cancellationPolicy("Free cancellation up to 48 hours before check-in")
                .checkIn("2:00 PM").checkOut("11:00 AM")
                .status("Active").featured(true)
                .image("https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1400&auto=format&fit=crop")
                .description("Luxury heritage hotel with lake views, premium dining and curated royal stay experience.")
                .build(),
            Hotel.builder()
                .hotelCode("HTL-1002")
                .name("Taj Exotica Resort & Spa")
                .city("Goa").country("India")
                .location("Benaulim Beach, Goa")
                .price(18999.0).taxes(2199.0).discount(10)
                .rating(4.7)
                .roomType("Deluxe Garden View Room")
                .amenities("Breakfast Included, Beach Access, Spa, Gym, Free WiFi")
                .cancellationPolicy("Free cancellation up to 24 hours before check-in")
                .checkIn("3:00 PM").checkOut("12:00 PM")
                .status("Active").featured(false)
                .image("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1400&auto=format&fit=crop")
                .description("Premium beachside resort ideal for family holidays and luxury stays in Goa.")
                .build(),
            Hotel.builder()
                .hotelCode("HTL-1003")
                .name("The Leela Palace New Delhi")
                .city("New Delhi").country("India")
                .location("Chanakyapuri, New Delhi")
                .price(21500.0).taxes(2500.0).discount(8)
                .rating(4.8)
                .roomType("Royal Club Room")
                .amenities("Free Breakfast, Rooftop Pool, Spa, Fine Dining, Airport Transfer")
                .cancellationPolicy("Free cancellation up to 72 hours before check-in")
                .checkIn("2:00 PM").checkOut("12:00 PM")
                .status("Active").featured(true)
                .image("https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1400&auto=format&fit=crop")
                .description("Grand luxury palace hotel in the heart of New Delhi, perfect for business and leisure.")
                .build(),
            Hotel.builder()
                .hotelCode("HTL-1004")
                .name("The Palm Resort Goa")
                .city("Goa").country("India")
                .location("Candolim Beach, Goa")
                .price(6499.0).taxes(799.0).discount(20)
                .rating(4.7)
                .roomType("Deluxe Ocean View")
                .amenities("Pool, Free Breakfast, WiFi, Spa, Parking, Beach Access")
                .cancellationPolicy("Free cancellation till 24 hours before check-in")
                .checkIn("2:00 PM").checkOut("11:00 AM")
                .status("Active").featured(false)
                .image("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop")
                .description("Luxury beachside resort in Goa with premium rooms and easy beach access.")
                .build()
        ));
    }

    private void seedFlights() {
        if (flightRepository.count() > 0) return;

        flightRepository.saveAll(List.of(
            Flight.builder()
                .flightCode("FL-1001")
                .airline("IndiGo").flightNumber("6E-2451")
                .fromCity("Delhi").toCity("Mumbai")
                .departureDate("2026-07-10").departureTime("08:30").arrivalTime("10:45")
                .duration("2h 15m").classType("Economy")
                .baggage("15kg Check-in • 7kg Cabin")
                .seats(28).price(5499.0).taxes(699.0)
                .status("Active").featured(true)
                .build(),
            Flight.builder()
                .flightCode("FL-1002")
                .airline("Air India").flightNumber("AI-782")
                .fromCity("Bengaluru").toCity("Kolkata")
                .departureDate("2026-07-12").departureTime("14:15").arrivalTime("16:55")
                .duration("2h 40m").classType("Business")
                .baggage("25kg Check-in • 10kg Cabin")
                .seats(12).price(11899.0).taxes(1199.0)
                .status("Active").featured(false)
                .build(),
            Flight.builder()
                .flightCode("FL-1003")
                .airline("IndiGo").flightNumber("6E-5501")
                .fromCity("Delhi").toCity("Goa")
                .departureDate("2026-07-15").departureTime("06:00").arrivalTime("08:15")
                .duration("2h 15m").classType("Economy")
                .baggage("15kg Check-in • 7kg Cabin")
                .seats(45).price(4899.0).taxes(599.0)
                .status("Active").featured(true)
                .build(),
            Flight.builder()
                .flightCode("FL-1004")
                .airline("Vistara").flightNumber("UK-801")
                .fromCity("Mumbai").toCity("Dubai")
                .departureDate("2026-07-20").departureTime("23:15").arrivalTime("01:35")
                .duration("3h 20m").classType("Premium Economy")
                .baggage("20kg Check-in • 8kg Cabin")
                .seats(18).price(16999.0).taxes(1899.0)
                .status("Active").featured(false)
                .build()
        ));
    }

    private void seedPackages() {
        if (packageRepository.count() > 0) return;

        packageRepository.saveAll(List.of(
            TravelPackage.builder()
                .packageCode("PKG-1001")
                .title("Goa Beach Escape")
                .destination("Goa").duration("4 Days / 3 Nights")
                .category("Beach Holiday")
                .meals("Breakfast Included")
                .sightseeing("North Goa + South Goa Tour")
                .transport("Airport Transfers Included")
                .hotel("4 Star Resort Stay")
                .price(18999.0).taxes(2499.0).discount(15).rating(4.6)
                .status("Active").featured(true)
                .image("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop")
                .description("A premium Goa holiday package with resort stay, breakfast, transfers and sightseeing.")
                .build(),
            TravelPackage.builder()
                .packageCode("PKG-1002")
                .title("Dubai Luxury Explorer")
                .destination("Dubai").duration("5 Days / 4 Nights")
                .category("International")
                .meals("Breakfast + Dinner")
                .sightseeing("Burj Khalifa, Marina Cruise, Desert Safari")
                .transport("Airport Transfers + Local Transfers")
                .hotel("5 Star Hotel Stay")
                .price(52999.0).taxes(4999.0).discount(10).rating(4.8)
                .status("Active").featured(false)
                .image("https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1400&auto=format&fit=crop")
                .description("Luxury Dubai package with premium hotel stay, transfers and top sightseeing experiences.")
                .build(),
            TravelPackage.builder()
                .packageCode("PKG-1003")
                .title("Kerala Backwaters Retreat")
                .destination("Kerala").duration("6 Days / 5 Nights")
                .category("Nature & Wellness")
                .meals("All Meals Included")
                .sightseeing("Alleppey Backwaters, Munnar Tea Gardens, Kovalam Beach")
                .transport("AC Coach + Houseboat Stay")
                .hotel("3 Star + Houseboat")
                .price(22999.0).taxes(2799.0).discount(12).rating(4.7)
                .status("Active").featured(true)
                .image("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1400&auto=format&fit=crop")
                .description("Rejuvenating Kerala package with houseboat, backwaters, tea gardens and Ayurvedic spa.")
                .build(),
            TravelPackage.builder()
                .packageCode("PKG-1004")
                .title("Rajasthan Royal Tour")
                .destination("Rajasthan").duration("7 Days / 6 Nights")
                .category("Heritage & Culture")
                .meals("Breakfast + Dinner")
                .sightseeing("Jaipur, Jodhpur, Jaisalmer, Udaipur")
                .transport("Private AC Car")
                .hotel("Heritage Hotels")
                .price(34999.0).taxes(3999.0).discount(8).rating(4.9)
                .status("Active").featured(false)
                .image("https://images.unsplash.com/photo-1477587458883-47145ed31fd1?q=80&w=1400&auto=format&fit=crop")
                .description("Explore the royal forts, palaces and desert of Rajasthan on this curated heritage tour.")
                .build()
        ));
    }

    private void seedDestinations() {
        if (destinationRepository.count() > 0) return;

        destinationRepository.saveAll(List.of(
            Destination.builder()
                .name("Goa").country("India").region("Western India")
                .rating(4.7).reviews(12450)
                .bestTime("November to February").climate("Tropical")
                .currency("INR").language("Konkani, English")
                .image("https://images.unsplash.com/photo-1607615050268-7ecd7b9a5c44?q=80&w=1400&auto=format&fit=crop")
                .description("India's smallest state, famous for its pristine beaches, vibrant nightlife, and Portuguese heritage.")
                .highlights("Baga Beach,Aguada Fort,Dudhsagar Falls,Church of Bom Jesus")
                .featured(true).status("Active")
                .build(),
            Destination.builder()
                .name("Manali").country("India").region("North India")
                .rating(4.8).reviews(9870)
                .bestTime("October to June").climate("Alpine")
                .currency("INR").language("Hindi, Manali")
                .image("https://images.unsplash.com/photo-1585128792020-803d29415281?q=80&w=1400&auto=format&fit=crop")
                .description("A picturesque hill station in Himachal Pradesh surrounded by snow-capped mountains and lush valleys.")
                .highlights("Rohtang Pass,Solang Valley,Old Manali,Hidimba Temple")
                .featured(true).status("Active")
                .build(),
            Destination.builder()
                .name("Udaipur").country("India").region("Rajasthan")
                .rating(4.9).reviews(8200)
                .bestTime("September to March").climate("Arid")
                .currency("INR").language("Hindi, Mewari")
                .image("https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1400&auto=format&fit=crop")
                .description("The City of Lakes — Udaipur enchants visitors with its romantic setting, royal palaces and shimmering lakes.")
                .highlights("Lake Pichola,City Palace,Jag Mandir,Monsoon Palace")
                .featured(true).status("Active")
                .build(),
            Destination.builder()
                .name("Dubai").country("UAE").region("Middle East")
                .rating(4.8).reviews(15300)
                .bestTime("November to March").climate("Desert")
                .currency("AED").language("Arabic, English")
                .image("https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1400&auto=format&fit=crop")
                .description("A dazzling city of superlatives — the world's tallest building, largest mall, and most luxurious hotels.")
                .highlights("Burj Khalifa,Dubai Mall,Palm Jumeirah,Desert Safari")
                .featured(true).status("Active")
                .build(),
            Destination.builder()
                .name("Kerala").country("India").region("South India")
                .rating(4.7).reviews(7650)
                .bestTime("September to March").climate("Tropical")
                .currency("INR").language("Malayalam")
                .image("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1400&auto=format&fit=crop")
                .description("God's Own Country — Kerala is a lush paradise of backwaters, tea hills, wildlife and Ayurvedic retreats.")
                .highlights("Alleppey Backwaters,Munnar,Kovalam Beach,Periyar Wildlife")
                .featured(false).status("Active")
                .build()
        ));
    }
}
