package com.travelverse.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String bookingCode;   // e.g. BK-1001

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    // Customer details (denormalized for admin view)
    private String customerName;
    private String email;
    private String phone;

    // Traveler details from checkout
    private String gender;
    private String dob;
    private String passport;
    private String city;
    private String country;

    // Booking item
    private String bookingType;    // Hotel | Flight | Package
    private String bookingTitle;
    private String destination;
    private String travelDate;
    private Integer travelers;
    private Double amount;
    private Double taxes;
    private Double convenienceFee;
    private String paymentMethod;
    private String couponCode;
    private Double discount;

    // Status
    private String paymentStatus;  // Paid | Pending | Failed
    private String bookingStatus;  // Confirmed | Pending | Completed | Cancelled
    private String notes;

    // Reference IDs (nullable — which item was booked)
    private Long hotelId;
    private Long flightId;
    private Long packageId;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
