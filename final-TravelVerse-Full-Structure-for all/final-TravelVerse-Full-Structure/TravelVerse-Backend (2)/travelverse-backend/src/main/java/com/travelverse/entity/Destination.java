package com.travelverse.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "destinations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Destination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String country;
    private String region;
    private Double rating;
    private Integer reviews;
    private String bestTime;
    private String climate;
    private String currency;
    private String language;

    @Column(length = 1000)
    private String image;

    @Column(length = 2000)
    private String description;

    private String highlights;  // comma-separated
    private Boolean featured;
    private String status;      // Active | Inactive
}
