package com.example.Community_Mangement_System_NayePankh.Service;

import com.example.Community_Mangement_System_NayePankh.Entity.Volunteer;
import com.example.Community_Mangement_System_NayePankh.Repository.VolunteerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VolunteerService {

    private final VolunteerRepository volunteerRepository;

    public Volunteer createVolunteer(
            Volunteer volunteer) {

        return volunteerRepository.save(volunteer);
    }

    public List<Volunteer> getAllVolunteers() {

        return volunteerRepository.findAll();
    }

    public Volunteer getVolunteerById(Long id) {

        return volunteerRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Volunteer not found"));
    }

    public Volunteer updateVolunteer(
            Long id,
            Volunteer volunteer) {

        Volunteer existing =
                getVolunteerById(id);

        existing.setName(volunteer.getName());
        existing.setEmail(volunteer.getEmail());
        existing.setPhone(volunteer.getPhone());
        existing.setSkills(volunteer.getSkills());

        return volunteerRepository.save(existing);
    }

    public void deleteVolunteer(Long id) {

        volunteerRepository.deleteById(id);
    }
}