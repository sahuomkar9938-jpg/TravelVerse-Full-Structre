package com.travelverse.dto;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
@Data
public class BookingRequest {
    @NotBlank private String bookingType;
    private Long hotelId;
    private Long flightId;
    private Long packageId;
    private String bookingTitle;
    private String destination;
    private String travelDate;
    private Integer travelers;
    private Double amount;
    private Double taxes;
    private Double convenienceFee;
    private Double discount;
    private String couponCode;
    private String paymentMethod;
    private String notes;
    private String fullName;
    private String email;
    private String phone;
    private String gender;
    private String dob;
    private String passport;
    private String city;
    private String country;
}
