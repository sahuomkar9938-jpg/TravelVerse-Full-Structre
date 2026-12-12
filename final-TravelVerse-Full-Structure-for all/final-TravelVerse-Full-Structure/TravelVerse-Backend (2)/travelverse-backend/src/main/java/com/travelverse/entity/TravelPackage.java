package com.travelverse.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "packages")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TravelPackage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String packageCode;  // e.g. PKG-1001

    @Column(nullable = false)
    private String title;

    private String destination;
    private String duration;
    private String category;
    private String meals;
    private String sightseeing;
    private String transport;
    private String hotel;
    private Double price;
    private Double taxes;
    private Integer discount;
    private Double rating;
    private String status;      // Active | Inactive
    private Boolean featured;

    @Column(length = 1000)
    private String image;

    @Column(length = 1000)
    private String description;
}
