package com.travelverse.service;

import com.travelverse.entity.Hotel;
import com.travelverse.repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HotelService {

    private final HotelRepository hotelRepository;

    // ==========================
    // Get All Hotels
    // ==========================
    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    // ==========================
    // Get Hotel By Id
    // ==========================
    public Hotel getHotelById(Long id) {
        return hotelRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Hotel not found with id : " + id));
    }

    // ==========================
    // Featured Hotels
    // ==========================
    public List<Hotel> getFeaturedHotels() {
        return hotelRepository.findByFeaturedTrue();
    }

    // ==========================
    // Hotels By City
    // ==========================
    public List<Hotel> getHotelsByCity(String city) {
        return hotelRepository.findByCityIgnoreCase(city);
    }

    // ==========================
    // Create Hotel
    // ==========================
    public Hotel createHotel(Hotel hotel) {
        return hotelRepository.save(hotel);
    }

    // ==========================
    // Update Hotel
    // ==========================
    public Hotel updateHotel(Long id, Hotel hotel) {

        Hotel existingHotel = getHotelById(id);

        existingHotel.setHotelCode(hotel.getHotelCode());
        existingHotel.setName(hotel.getName());
        existingHotel.setCity(hotel.getCity());
        existingHotel.setCountry(hotel.getCountry());
        existingHotel.setLocation(hotel.getLocation());
        existingHotel.setPrice(hotel.getPrice());
        existingHotel.setTaxes(hotel.getTaxes());
        existingHotel.setDiscount(hotel.getDiscount());
        existingHotel.setRating(hotel.getRating());
        existingHotel.setRoomType(hotel.getRoomType());
        existingHotel.setAmenities(hotel.getAmenities());
        existingHotel.setCancellationPolicy(hotel.getCancellationPolicy());
        existingHotel.setCheckIn(hotel.getCheckIn());
        existingHotel.setCheckOut(hotel.getCheckOut());
        existingHotel.setStatus(hotel.getStatus());
        existingHotel.setFeatured(hotel.getFeatured());
        existingHotel.setImage(hotel.getImage());
        existingHotel.setDescription(hotel.getDescription());

        return hotelRepository.save(existingHotel);
    }

    // ==========================
    // Delete Hotel
    // ==========================
    public void deleteHotel(Long id) {

        Hotel hotel = getHotelById(id);

        hotelRepository.delete(hotel);
    }
}