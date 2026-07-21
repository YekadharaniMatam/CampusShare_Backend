package com.campusshare.repository;

import com.campusshare.entity.BorrowRequest;
import com.campusshare.entity.RequestStatus;
import com.campusshare.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BorrowRequestRepository
        extends JpaRepository<BorrowRequest, Long> {

    List<BorrowRequest> findByBorrower(User borrower);

    List<BorrowRequest> findByItemOwner(User owner);
    List<BorrowRequest> findByBorrowerAndStatus(
        User borrower,
        RequestStatus status
);
}