package com.example.Community_Mangement_System_NayePankh.Repository;

import com.example.Community_Mangement_System_NayePankh.Entity.Distribution;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.Repository;

public interface DistributionRepository extends JpaRepository<Distribution, Long> {
}