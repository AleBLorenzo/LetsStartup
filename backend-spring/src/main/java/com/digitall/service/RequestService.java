package com.digitall.service;

import com.digitall.dto.RequestDTO;
import com.digitall.repository.ClientRepository;
import com.digitall.repository.RequestRepository;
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
 * Request Service
 * ===============
 * Business logic for Request (service inquiries) operations.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Service
@RequiredArgsConstructor
public class RequestService {

    private final RequestRepository requestRepository;
    private final ClientRepository clientRepository;
    private final ServiceRepository serviceRepository;
    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

    /**
     * Get all requests
     */
    public List<RequestDTO> getAllRequests() {
        return requestRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    /**
     * Get request by ID
     */
    public Optional<RequestDTO> getRequestById(Long id) {
        return requestRepository.findById(id)
                .map(this::toDTO);
    }

    /**
     * Create new request
     */
    @Transactional
    public RequestDTO createRequest(RequestDTO dto) {
        com.digitall.model.Request request = com.digitall.model.Request.builder()
                .subject(dto.getSubject())
                .message(dto.getMessage())
                .status(dto.getStatus() != null ? dto.getStatus() : "pending")
                .priority(dto.getPriority() != null ? dto.getPriority() : "normal")
                .budget(dto.getBudget())
                .timeline(dto.getTimeline())
                .notes(dto.getNotes())
                .assignedTo(dto.getAssignedTo())
                .serviceIds(dto.getServiceIds())
                .build();
        
        // Link client if provided
        if (dto.getClientId() != null) {
            clientRepository.findById(dto.getClientId())
                    .ifPresent(request::setClient);
        }
        
        // Link service if provided
        if (dto.getServiceId() != null) {
            serviceRepository.findById(dto.getServiceId())
                    .ifPresent(request::setService);
        }
        
        request = requestRepository.save(request);
        return toDTO(request);
    }

    /**
     * Update existing request
     */
    @Transactional
    public Optional<RequestDTO> updateRequest(Long id, RequestDTO dto) {
        return requestRepository.findById(id)
                .map(request -> {
                    if (dto.getSubject() != null) request.setSubject(dto.getSubject());
                    if (dto.getMessage() != null) request.setMessage(dto.getMessage());
                    if (dto.getStatus() != null) request.setStatus(dto.getStatus());
                    if (dto.getPriority() != null) request.setPriority(dto.getPriority());
                    if (dto.getBudget() != null) request.setBudget(dto.getBudget());
                    if (dto.getTimeline() != null) request.setTimeline(dto.getTimeline());
                    if (dto.getNotes() != null) request.setNotes(dto.getNotes());
                    if (dto.getAssignedTo() != null) request.setAssignedTo(dto.getAssignedTo());
                    if (dto.getServiceIds() != null) request.setServiceIds(dto.getServiceIds());
                    
                    if (dto.getClientId() != null) {
                        clientRepository.findById(dto.getClientId())
                                .ifPresent(request::setClient);
                    }
                    
                    if (dto.getServiceId() != null) {
                        serviceRepository.findById(dto.getServiceId())
                                .ifPresent(request::setService);
                    }
                    
                    request = requestRepository.save(request);
                    return toDTO(request);
                });
    }

    /**
     * Delete request
     */
    @Transactional
    public boolean deleteRequest(Long id) {
        if (requestRepository.existsById(id)) {
            requestRepository.deleteById(id);
            return true;
        }
        return false;
    }

    /**
     * Count total requests
     */
    public long countRequests() {
        return requestRepository.count();
    }

    /**
     * Count requests by status
     */
    public long countByStatus(String status) {
        return requestRepository.countByStatus(status);
    }

    /**
     * Count requests by priority
     */
    public long countByPriority(String priority) {
        return requestRepository.countByPriority(priority);
    }

    /**
     * Get recent requests (last 10)
     */
    public List<RequestDTO> getRecentRequests(int limit) {
        return requestRepository.findTop10ByOrderByCreatedAtDesc()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    /**
     * Convert entity to DTO
     */
    private RequestDTO toDTO(com.digitall.model.Request request) {
        return RequestDTO.builder()
                .id(request.getId())
                .clientId(request.getClient() != null ? request.getClient().getId() : null)
                .clientName(request.getClient() != null ? request.getClient().getName() : null)
                .clientCompany(request.getClient() != null ? request.getClient().getCompany() : null)
                .serviceId(request.getService() != null ? request.getService().getId() : null)
                .serviceName(request.getService() != null ? request.getService().getName() : null)
                .serviceIds(request.getServiceIds())
                .status(request.getStatus())
                .priority(request.getPriority())
                .subject(request.getSubject())
                .message(request.getMessage())
                .budget(request.getBudget())
                .timeline(request.getTimeline())
                .notes(request.getNotes())
                .assignedTo(request.getAssignedTo())
                .createdAt(formatDateTime(request.getCreatedAt()))
                .updatedAt(formatDateTime(request.getUpdatedAt()))
                .build();
    }

    private String formatDateTime(LocalDateTime dateTime) {
        return dateTime != null ? dateTime.format(FORMATTER) : null;
    }
}
