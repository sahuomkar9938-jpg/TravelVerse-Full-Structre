package com.travelverse.repository;

import com.travelverse.entity.Destination;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DestinationRepository extends JpaRepository<Destination, Long> {
    List<Destination> findByStatus(String status);
    List<Destination> findByFeaturedTrue();
}
