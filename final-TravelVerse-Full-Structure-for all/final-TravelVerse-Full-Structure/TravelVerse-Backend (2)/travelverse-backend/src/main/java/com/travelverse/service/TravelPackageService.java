package com.travelverse.service;

import com.travelverse.entity.TravelPackage;
import com.travelverse.repository.TravelPackageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TravelPackageService {

    private final TravelPackageRepository packageRepository;

    public List<TravelPackage> getAllPackages() {
        return packageRepository.findAll();
    }

    public TravelPackage getPackageById(Long id) {
        return packageRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Package not found: " + id));
    }

    public List<TravelPackage> getFeaturedPackages() {
        return packageRepository.findByFeaturedTrue();
    }

    public List<TravelPackage> getByCategory(String category) {
        return packageRepository.findByCategoryIgnoreCase(category);
    }

    public TravelPackage createPackage(TravelPackage pkg) {
        return packageRepository.save(pkg);
    }

    public TravelPackage updatePackage(Long id, TravelPackage pkg) {
        pkg.setId(id);
        return packageRepository.save(pkg);
    }

    public void deletePackage(Long id) {
        packageRepository.deleteById(id);
    }
}