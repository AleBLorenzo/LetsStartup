package com.digitall.service;

import com.digitall.dto.ClientDTO;
import com.digitall.model.Client;
import com.digitall.repository.ClientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Client Service
 * ==============
 * Business logic for Client operations.
 * 
 * @author DigitAll
 * @version 1.0.0
 */
@Service
@RequiredArgsConstructor
public class ClientService {

    private final ClientRepository clientRepository;
    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

    /**
     * Get all clients
     */
    public List<ClientDTO> getAllClients() {
        return clientRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    /**
     * Get client by ID
     */
    public Optional<ClientDTO> getClientById(Long id) {
        return clientRepository.findById(id)
                .map(this::toDTO);
    }

    /**
     * Create new client
     */
    @Transactional
    public ClientDTO createClient(ClientDTO dto) {
        Client client = Client.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .phone(dto.getPhone())
                .company(dto.getCompany())
                .website(dto.getWebsite())
                .industry(dto.getIndustry())
                .employeeCount(dto.getEmployeeCount())
                .notes(dto.getNotes())
                .status(dto.getStatus() != null ? dto.getStatus() : "potential")
                .source(dto.getSource() != null ? dto.getSource() : "website")
                .build();
        
        client = clientRepository.save(client);
        return toDTO(client);
    }

    /**
     * Update existing client
     */
    @Transactional
    public Optional<ClientDTO> updateClient(Long id, ClientDTO dto) {
        return clientRepository.findById(id)
                .map(client -> {
                    if (dto.getName() != null) client.setName(dto.getName());
                    if (dto.getEmail() != null) client.setEmail(dto.getEmail());
                    if (dto.getPhone() != null) client.setPhone(dto.getPhone());
                    if (dto.getCompany() != null) client.setCompany(dto.getCompany());
                    if (dto.getWebsite() != null) client.setWebsite(dto.getWebsite());
                    if (dto.getIndustry() != null) client.setIndustry(dto.getIndustry());
                    if (dto.getEmployeeCount() != null) client.setEmployeeCount(dto.getEmployeeCount());
                    if (dto.getNotes() != null) client.setNotes(dto.getNotes());
                    if (dto.getStatus() != null) client.setStatus(dto.getStatus());
                    if (dto.getSource() != null) client.setSource(dto.getSource());
                    
                    client = clientRepository.save(client);
                    return toDTO(client);
                });
    }

    /**
     * Delete client
     */
    @Transactional
    public boolean deleteClient(Long id) {
        if (clientRepository.existsById(id)) {
            clientRepository.deleteById(id);
            return true;
        }
        return false;
    }

    /**
     * Count total clients
     */
    public long countClients() {
        return clientRepository.count();
    }

    /**
     * Convert entity to DTO
     */
    private ClientDTO toDTO(Client client) {
        return ClientDTO.builder()
                .id(client.getId())
                .name(client.getName())
                .email(client.getEmail())
                .phone(client.getPhone())
                .company(client.getCompany())
                .website(client.getWebsite())
                .industry(client.getIndustry())
                .employeeCount(client.getEmployeeCount())
                .notes(client.getNotes())
                .status(client.getStatus())
                .source(client.getSource())
                .createdAt(formatDateTime(client.getCreatedAt()))
                .updatedAt(formatDateTime(client.getUpdatedAt()))
                .build();
    }

    private String formatDateTime(LocalDateTime dateTime) {
        return dateTime != null ? dateTime.format(FORMATTER) : null;
    }
}
