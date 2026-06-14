package com.example.Community_Mangement_System_NayePankh.Entity;

import com.example.Community_Mangement_System_NayePankh.Entity.type.NeedType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Beneficiary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private Integer age;

    private String gender;

    private String location;

    @Enumerated(EnumType.STRING)
    private NeedType needType;
}