package com.campusshare.service;

import com.campusshare.dto.BorrowRequestDTO;
import com.campusshare.dto.BorrowRequestResponseDTO;
import com.campusshare.entity.*;
import com.campusshare.repository.BorrowRequestRepository;
import com.campusshare.repository.ItemRepository;
import com.campusshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BorrowRequestServiceImpl implements BorrowRequestService {

    private final BorrowRequestRepository borrowRequestRepository;

    private final ItemRepository itemRepository;

    private final UserRepository userRepository;

    @Override
    public BorrowRequestResponseDTO createRequest(
            BorrowRequestDTO dto,
            String email) {

        User borrower = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Item item = itemRepository.findById(dto.getItemId())
                .orElseThrow(() ->
                        new RuntimeException("Item not found"));

        if (!item.isAvailable()) {

            throw new RuntimeException(
                    "Item is already borrowed");

        }

        BorrowRequest request = BorrowRequest.builder()
                .item(item)
                .borrower(borrower)
                .build();

        BorrowRequest saved =
                borrowRequestRepository.save(request);

        return convertToDTO(saved);

    }

    @Override
    public List<BorrowRequestResponseDTO> getMyRequests(
            String email) {

        User borrower = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return borrowRequestRepository
                .findByBorrower(borrower)
                .stream()
                .map(this::convertToDTO)
                .toList();

    }

    @Override
    public List<BorrowRequestResponseDTO> getAllRequests() {

        return borrowRequestRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .toList();

    }

    @Override
    public BorrowRequestResponseDTO acceptRequest(Long requestId) {

        BorrowRequest request =
                borrowRequestRepository.findById(requestId)
                        .orElseThrow(() ->
                                new RuntimeException("Request not found"));

        request.setStatus(RequestStatus.ACCEPTED);

        Item item = request.getItem();

        item.setAvailable(false);

        itemRepository.save(item);

        BorrowRequest updatedRequest =
                borrowRequestRepository.save(request);

        return convertToDTO(updatedRequest);

    }

    @Override
    public BorrowRequestResponseDTO rejectRequest(Long requestId) {

        BorrowRequest request =
                borrowRequestRepository.findById(requestId)
                        .orElseThrow(() ->
                                new RuntimeException("Request not found"));

        request.setStatus(RequestStatus.REJECTED);

        BorrowRequest updatedRequest =
                borrowRequestRepository.save(request);

        return convertToDTO(updatedRequest);

    }

    @Override
public List<BorrowRequestResponseDTO> getBorrowHistory(
        String email) {


    User borrower = userRepository.findByEmail(email)
            .orElseThrow(() ->
                    new RuntimeException("User not found"));


    return borrowRequestRepository
            .findByBorrowerAndStatus(
                    borrower,
                    RequestStatus.RETURNED
            )
            .stream()
            .map(this::convertToDTO)
            .toList();

}
@Override
public List<BorrowRequestResponseDTO> getReceivedRequests(
        String ownerEmail) {

    User owner = userRepository.findByEmail(ownerEmail)
            .orElseThrow(() ->
                    new RuntimeException("User not found"));

    return borrowRequestRepository
            .findByItemOwner(owner)
            .stream()
            .map(this::convertToDTO)
            .toList();

}
    @Override
    public BorrowRequestResponseDTO returnItem(Long requestId) {

        BorrowRequest request =
                borrowRequestRepository.findById(requestId)
                        .orElseThrow(() ->
                                new RuntimeException("Request not found"));

        if (request.getStatus() != RequestStatus.ACCEPTED) {
            throw new RuntimeException("Only accepted requests can be returned");
        }

        request.setStatus(RequestStatus.RETURNED);

        Item item = request.getItem();

        item.setAvailable(true);

        itemRepository.save(item);

        BorrowRequest updatedRequest =
                borrowRequestRepository.save(request);

        return convertToDTO(updatedRequest);

    }

    private BorrowRequestResponseDTO convertToDTO(
            BorrowRequest request) {

        return BorrowRequestResponseDTO.builder()

                .id(request.getId())

                .itemId(request.getItem().getId())

                .itemName(request.getItem().getTitle())

                .borrowerName(
                        request.getBorrower().getFullName())

                .borrowerEmail(
                        request.getBorrower().getEmail())

                .status(
                        request.getStatus().name())

                .requestDate(
                        request.getRequestDate())

                .build();

    }

}