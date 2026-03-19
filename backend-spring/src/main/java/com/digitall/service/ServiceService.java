package com.digitall.service;

import com.digitall.dto.ServiceDTO;
import com.digitall.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Service Service
 * ==============
 * Business logic for Service (product catalog) operations.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Service
@RequiredArgsConstructor
public class ServiceService {

    private final ServiceRepository serviceRepository;
    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

    /**
     * Get all services
     */
    public List<ServiceDTO> getAllServices() {
        return serviceRepository.findAllByOrderBySortOrderAsc()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    /**
     * Get active services only
     */
    public List<ServiceDTO> getActiveServices() {
        return serviceRepository.findByActiveTrueOrderBySortOrderAsc()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    /**
     * Get service by ID
     */
    public Optional<ServiceDTO> getServiceById(Long id) {
        return serviceRepository.findById(id)
                .map(this::toDTO);
    }

    /**
     * Create new service
     */
    @Transactional
    public ServiceDTO createService(ServiceDTO dto) {
        com.digitall.model.Service service = com.digitall.model.Service.builder()
                .name(dto.getName())
                .nameEn(dto.getNameEn())
                .description(dto.getDescription())
                .descriptionEn(dto.getDescriptionEn())
                .shortDescription(dto.getShortDescription())
                .shortDescriptionEn(dto.getShortDescriptionEn())
                .price(dto.getPrice())
                .priceType(dto.getPriceType() != null ? dto.getPriceType() : "fixed")
                .durationDays(dto.getDurationDays())
                .icon(dto.getIcon())
                .features(dto.getFeatures())
                .active(dto.getActive() != null ? dto.getActive() : true)
                .sortOrder(dto.getSortOrder() != null ? dto.getSortOrder() : 0)
                .build();
        
        service = serviceRepository.save(service);
        return toDTO(service);
    }

    /**
     * Update existing service
     */
    @Transactional
    public Optional<ServiceDTO> updateService(Long id, ServiceDTO dto) {
        return serviceRepository.findById(id)
                .map(service -> {
                    if (dto.getName() != null) service.setName(dto.getName());
                    if (dto.getNameEn() != null) service.setNameEn(dto.getNameEn());
                    if (dto.getDescription() != null) service.setDescription(dto.getDescription());
                    if (dto.getDescriptionEn() != null) service.setDescriptionEn(dto.getDescriptionEn());
                    if (dto.getShortDescription() != null) service.setShortDescription(dto.getShortDescription());
                    if (dto.getShortDescriptionEn() != null) service.setShortDescriptionEn(dto.getShortDescriptionEn());
                    if (dto.getPrice() != null) service.setPrice(dto.getPrice());
                    if (dto.getPriceType() != null) service.setPriceType(dto.getPriceType());
                    if (dto.getDurationDays() != null) service.setDurationDays(dto.getDurationDays());
                    if (dto.getIcon() != null) service.setIcon(dto.getIcon());
                    if (dto.getFeatures() != null) service.setFeatures(dto.getFeatures());
                    if (dto.getActive() != null) service.setActive(dto.getActive());
                    if (dto.getSortOrder() != null) service.setSortOrder(dto.getSortOrder());
                    
                    service = serviceRepository.save(service);
                    return toDTO(service);
                });
    }

    /**
     * Delete service
     */
    @Transactional
    public boolean deleteService(Long id) {
        if (serviceRepository.existsById(id)) {
            serviceRepository.deleteById(id);
            return true;
        }
        return false;
    }

    /**
     * Count total services
     */
    public long countServices() {
        return serviceRepository.count();
    }

    /**
     * Count active services
     */
    public long countActiveServices() {
        return serviceRepository.countByActiveTrue();
    }

    /**
     * Calculate average price
     */
    public double getAveragePrice() {
        List<com.digitall.model.Service> services = serviceRepository.findByActiveTrueOrderBySortOrderAsc();
        if (services.isEmpty()) return 0.0;
        
        double sum = services.stream()
                .filter(s -> s.getPrice() != null)
                .mapToDouble(com.digitall.model.Service::getPrice)
                .sum();
        
        long countWithPrice = services.stream()
                .filter(s -> s.getPrice() != null)
                .count();
        
        return countWithPrice > 0 ? sum / countWithPrice : 0.0;
    }

    /**
     * Convert entity to DTO
     */
    private ServiceDTO toDTO(com.digitall.model.Service service) {
        return ServiceDTO.builder()
                .id(service.getId())
                .name(service.getName())
                .nameEn(service.getNameEn())
                .description(service.getDescription())
                .descriptionEn(service.getDescriptionEn())
                .shortDescription(service.getShortDescription())
                .shortDescriptionEn(service.getShortDescriptionEn())
                .price(service.getPrice())
                .priceType(service.getPriceType())
                .durationDays(service.getDurationDays())
                .icon(service.getIcon())
                .features(service.getFeatures())
                .active(service.getActive())
                .sortOrder(service.getSortOrder())
                .createdAt(formatDateTime(service.getCreatedAt()))
                .updatedAt(formatDateTime(service.getUpdatedAt()))
                .build();
    }

    private String formatDateTime(LocalDateTime dateTime) {
        return dateTime != null ? dateTime.format(FORMATTER) : null;
    }
}
