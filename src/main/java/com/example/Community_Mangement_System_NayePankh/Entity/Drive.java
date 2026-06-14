package com.example.Community_Mangement_System_NayePankh.Entity;

import com.example.Community_Mangement_System_NayePankh.Entity.type.DriveCategory;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Drive {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private LocalDate date;

    private String location;

    @Enumerated(EnumType.STRING)
    private DriveCategory category;
}