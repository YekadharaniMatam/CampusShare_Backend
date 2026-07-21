package com.campusshare.dto;

import com.campusshare.entity.Category;
import com.campusshare.entity.ItemCondition;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ItemResponseDTO {

    private Long id;

    private String title;

    private String description;

    private Category category;

    private ItemCondition condition;

    private boolean available;

    private String ownerName;

    private String ownerEmail;

    private LocalDateTime createdAt;

}