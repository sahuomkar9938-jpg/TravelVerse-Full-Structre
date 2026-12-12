package com.travelverse.service;

import com.travelverse.entity.Flight;
import com.travelverse.repository.FlightRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FlightService {

    private final FlightRepository flightRepository;

    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    public Flight getFlightById(Long id) {
        return flightRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Flight not found: " + id));
    }

    public List<Flight> getFeaturedFlights() {
        return flightRepository.findByFeaturedTrue();
    }

    public List<Flight> searchFlights(String from, String to) {
        return flightRepository
                .findByFromCityIgnoreCaseAndToCityIgnoreCase(from, to);
    }

    public Flight createFlight(Flight flight) {
        return flightRepository.save(flight);
    }

    public Flight updateFlight(Long id, Flight flight) {
        flight.setId(id);
        return flightRepository.save(flight);
    }

    public void deleteFlight(Long id) {
        flightRepository.deleteById(id);
    }
}