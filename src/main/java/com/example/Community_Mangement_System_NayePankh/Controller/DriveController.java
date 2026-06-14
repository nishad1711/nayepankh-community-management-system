package com.example.Community_Mangement_System_NayePankh.Controller;

import com.example.Community_Mangement_System_NayePankh.Entity.Drive;
import com.example.Community_Mangement_System_NayePankh.Service.DriveService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/drives")
@RequiredArgsConstructor
public class DriveController {

    private final DriveService driveService;

    @PostMapping("/create")
    public ResponseEntity<Drive> createDrive(
            @RequestBody Drive drive) {

        return ResponseEntity.ok(
                driveService.createDrive(drive));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Drive>> getAllDrives() {

        return ResponseEntity.ok(
                driveService.getAllDrives());
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<Drive> getDriveById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                driveService.getDriveById(id));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Drive> updateDrive(
            @PathVariable Long id,
            @RequestBody Drive drive) {

        return ResponseEntity.ok(
                driveService.updateDrive(id, drive));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteDrive(
            @PathVariable Long id) {

        driveService.deleteDrive(id);

        return ResponseEntity.ok(
                "Drive deleted successfully");
    }
}