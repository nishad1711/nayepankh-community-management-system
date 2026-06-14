package com.example.Community_Mangement_System_NayePankh.Controller;

import com.example.Community_Mangement_System_NayePankh.Entity.Volunteer;
import com.example.Community_Mangement_System_NayePankh.Service.VolunteerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/volunteers")
@RequiredArgsConstructor
public class VolunteerController {

    private final VolunteerService volunteerService;

    @PostMapping("/create")
    public ResponseEntity<Volunteer> createVolunteer(
            @RequestBody Volunteer volunteer) {

        return ResponseEntity.ok(
                volunteerService.createVolunteer(volunteer));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Volunteer>> getAllVolunteers() {

        return ResponseEntity.ok(
                volunteerService.getAllVolunteers());
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<Volunteer> getVolunteerById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                volunteerService.getVolunteerById(id));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Volunteer> updateVolunteer(
            @PathVariable Long id,
            @RequestBody Volunteer volunteer) {

        return ResponseEntity.ok(
                volunteerService.updateVolunteer(id, volunteer));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteVolunteer(
            @PathVariable Long id) {

        volunteerService.deleteVolunteer(id);

        return ResponseEntity.ok(
                "Volunteer deleted successfully");
    }
}