package com.example.Community_Mangement_System_NayePankh.Repository;

import com.example.Community_Mangement_System_NayePankh.Entity.Volunteer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.Repository;

public interface VolunteerRepository extends JpaRepository<Volunteer, Long> {
}