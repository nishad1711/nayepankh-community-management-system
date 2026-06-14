package com.example.Community_Mangement_System_NayePankh.Repository;

import com.example.Community_Mangement_System_NayePankh.Entity.Users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.Repository;

import java.util.Optional;


public interface UsersRepository extends JpaRepository<Users, Long> {
    Optional<Users> findByUsername(String username);
}