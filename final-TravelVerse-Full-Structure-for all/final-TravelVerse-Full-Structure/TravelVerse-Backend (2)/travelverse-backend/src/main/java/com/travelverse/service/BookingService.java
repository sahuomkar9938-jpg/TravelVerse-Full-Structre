package com.travelverse.service;

import com.travelverse.dto.BookingRequest;
import com.travelverse.entity.Booking;
import com.travelverse.entity.User;
import com.travelverse.repository.BookingRepository;
import com.travelverse.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    // ==========================================
    // CREATE BOOKING
    // ==========================================
    public Booking createBooking(BookingRequest req) {

        User user = getCurrentUser();

        String bookingCode =
                "BK-" + (System.currentTimeMillis() % 100000);

        Booking booking = Booking.builder()
                .bookingCode(bookingCode)
                .user(user)

                .customerName(
                        req.getFullName() != null
                                ? req.getFullName()
                                : user.getFullName())

                .email(
                        req.getEmail() != null
                                ? req.getEmail()
                                : user.getEmail())

                .phone(req.getPhone())
                .gender(req.getGender())
                .dob(req.getDob())
                .passport(req.getPassport())
                .city(req.getCity())
                .country(req.getCountry())

                .bookingType(req.getBookingType())
                .bookingTitle(req.getBookingTitle())
                .destination(req.getDestination())
                .travelDate(req.getTravelDate())
                .travelers(req.getTravelers())

                .amount(req.getAmount())
                .taxes(req.getTaxes())
                .convenienceFee(req.getConvenienceFee())
                .discount(req.getDiscount())
                .couponCode(req.getCouponCode())

                .paymentMethod(req.getPaymentMethod())
                .notes(req.getNotes())

                .hotelId(req.getHotelId())
                .flightId(req.getFlightId())
                .packageId(req.getPackageId())

                .paymentStatus("Paid")
                .bookingStatus("CONFIRMED")

                .build();

        return bookingRepository.save(booking);
    }

    // ==========================================
    // CURRENT USER BOOKINGS
    // ==========================================
    public List<Booking> getMyBookings() {

        User user = getCurrentUser();

        return bookingRepository
                .findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    // ==========================================
    // GET BOOKING BY ID
    // ==========================================
    public Booking getBookingById(Long id) {

        User user = getCurrentUser();

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Booking not found"));

        if (!booking.getUser().getId().equals(user.getId())
                && !isAdmin(user)) {

            throw new SecurityException("Access denied");
        }

        return booking;
    }

    // ==========================================
    // CANCEL BOOKING
    // ==========================================
    public Booking cancelBooking(Long id) {

        Booking booking = getBookingById(id);

        booking.setBookingStatus("CANCELLED");

        return bookingRepository.save(booking);
    }

    // ==========================================
    // ADMIN : GET ALL BOOKINGS
    // ==========================================
    public List<Booking> getAllBookings() {

        return bookingRepository.findAll();
    }

    // ==========================================
    // ADMIN : UPDATE BOOKING
    // ==========================================
    public Booking adminUpdateBooking(
            Long id,
            Booking updated) {

        Booking existing = bookingRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Booking not found"));

        existing.setBookingStatus(updated.getBookingStatus());
        existing.setPaymentStatus(updated.getPaymentStatus());
        existing.setNotes(updated.getNotes());

        return bookingRepository.save(existing);
    }

    // ==========================================
    // ADMIN : DELETE BOOKING
    // ==========================================
    public void deleteBooking(Long id) {

        bookingRepository.deleteById(id);
    }

    // ==========================================
    // CURRENT LOGGED-IN USER
    // ==========================================
    private User getCurrentUser() {

        String email =
                ((UserDetails) SecurityContextHolder
                        .getContext()
                        .getAuthentication()
                        .getPrincipal())
                        .getUsername();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalStateException("User not found"));
    }

    // ==========================================
    // CHECK ADMIN
    // ==========================================
    private boolean isAdmin(User user) {

        return user.getRole() == User.Role.ADMIN;
    }
}