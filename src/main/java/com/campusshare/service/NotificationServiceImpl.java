package com.campusshare.service;

import com.campusshare.dto.NotificationResponseDTO;
import com.campusshare.entity.BorrowRequest;
import com.campusshare.entity.RequestStatus;
import com.campusshare.entity.User;
import com.campusshare.repository.BorrowRequestRepository;
import com.campusshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final BorrowRequestRepository borrowRequestRepository;
    private final UserRepository userRepository;

    @Override
    public List<NotificationResponseDTO> getNotifications(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<NotificationResponseDTO> notifications = new ArrayList<>();

        // Notifications for the borrower
        List<BorrowRequest> myRequests =
                borrowRequestRepository.findByBorrower(user);

        for (BorrowRequest request : myRequests) {

            if (request.getStatus() == RequestStatus.ACCEPTED) {

                notifications.add(
                        NotificationResponseDTO.builder()
                                .message("Your request for \"" +
                                        request.getItem().getTitle() +
                                        "\" was accepted.")
                                .type("SUCCESS")
                                .date(request.getRequestDate())
                                .build()
                );

            } else if (request.getStatus() == RequestStatus.REJECTED) {

                notifications.add(
                        NotificationResponseDTO.builder()
                                .message("Your request for \"" +
                                        request.getItem().getTitle() +
                                        "\" was rejected.")
                                .type("ERROR")
                                .date(request.getRequestDate())
                                .build()
                );

            } else {

                notifications.add(
                        NotificationResponseDTO.builder()
                                .message("Your request for \"" +
                                        request.getItem().getTitle() +
                                        "\" is pending.")
                                .type("INFO")
                                .date(request.getRequestDate())
                                .build()
                );
            }
        }

        // Notifications for the owner
        List<BorrowRequest> ownerRequests =
                borrowRequestRepository.findByItemOwner(user);

        for (BorrowRequest request : ownerRequests) {

            notifications.add(
                    NotificationResponseDTO.builder()
                            .message(request.getBorrower().getFullName()
                                    + " requested your item \""
                                    + request.getItem().getTitle() + "\".")
                            .type("REQUEST")
                            .date(request.getRequestDate())
                            .build()
            );
        }

        return notifications;
    }
}