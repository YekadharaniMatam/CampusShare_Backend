package com.campusshare.dto;

import lombok.*;

import java.time.LocalDateTime;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BorrowRequestResponseDTO {


    private Long id;

    private Long itemId;

    private String itemName;

    private String borrowerName;

    private String borrowerEmail;

    private String status;

    private LocalDateTime requestDate;

}