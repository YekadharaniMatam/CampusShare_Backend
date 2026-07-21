package com.campusshare.dto;

import com.campusshare.entity.Category;
import com.campusshare.entity.ItemCondition;
import lombok.Data;

@Data
public class ItemDTO {

    private String title;

    private String description;

    private Category category;

    private ItemCondition condition;

}