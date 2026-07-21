package com.campusshare.service;

import com.campusshare.dto.BorrowRequestDTO;
import com.campusshare.dto.BorrowRequestResponseDTO;

import java.util.List;

public interface BorrowRequestService {


    BorrowRequestResponseDTO createRequest(
            BorrowRequestDTO dto,
            String email
    );


    List<BorrowRequestResponseDTO> getMyRequests(
            String email
    );

List<BorrowRequestResponseDTO> getBorrowHistory(
        String email
);
List<BorrowRequestResponseDTO> getReceivedRequests(String ownerEmail);
    List<BorrowRequestResponseDTO> getAllRequests();

    BorrowRequestResponseDTO acceptRequest(Long requestId);

BorrowRequestResponseDTO rejectRequest(Long requestId);
BorrowRequestResponseDTO returnItem(Long requestId);

}