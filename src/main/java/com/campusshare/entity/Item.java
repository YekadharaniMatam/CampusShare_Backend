package com.campusshare.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Item {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(length = 500)
    private String description;

    @Enumerated(EnumType.STRING)
    private Category category;
@Enumerated(EnumType.STRING)
@Column(name = "item_condition")
private ItemCondition condition;

    private boolean available = true;

    @ManyToOne
    @JoinColumn(name="owner_id")
    private User owner;

    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate(){

        createdAt=LocalDateTime.now();

    }

}