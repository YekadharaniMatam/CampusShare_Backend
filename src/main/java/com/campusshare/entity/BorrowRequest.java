package com.campusshare.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BorrowRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @ManyToOne
    @JoinColumn(name = "item_id")
    private Item item;


    @ManyToOne
    @JoinColumn(name = "borrower_id")
    private User borrower;


    @Enumerated(EnumType.STRING)
    private RequestStatus status;


    private LocalDateTime requestDate;


    @PrePersist
    public void onCreate(){
        requestDate = LocalDateTime.now();
        status = RequestStatus.PENDING;
    }
}