package com.travelverse.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "hotels")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Hotel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String hotelCode;   // e.g. HTL-1001

    @Column(nullable = false)
    private String name;

    private String city;
    private String country;
    private String location;
    private Double price;
    private Double taxes;
    private Integer discount;
    private Double rating;
    private String roomType;

    @Column(length = 500)
    private String amenities;

    private String cancellationPolicy;
    private String checkIn;
    private String checkOut;
    private String status;      // Active | Inactive
    private Boolean featured;

    @Column(length = 1000)
    private String image;

    @Column(length = 1000)
    private String description;
}
