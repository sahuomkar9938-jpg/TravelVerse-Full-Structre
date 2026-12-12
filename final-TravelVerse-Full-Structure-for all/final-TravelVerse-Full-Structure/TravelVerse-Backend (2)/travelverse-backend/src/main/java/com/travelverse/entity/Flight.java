package com.travelverse.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "flights")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Flight {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String flightCode;  // e.g. FL-1001

    private String airline;
    private String flightNumber;
    private String fromCity;
    private String toCity;
    private String departureDate;
    private String departureTime;
    private String arrivalTime;
    private String duration;
    private String classType;
    private String baggage;
    private Integer seats;
    private Double price;
    private Double taxes;
    private String status;      // Active | Inactive
    private Boolean featured;
}
