package com.example.Community_Mangement_System_NayePankh.Service;

import com.example.Community_Mangement_System_NayePankh.Entity.Drive;
import com.example.Community_Mangement_System_NayePankh.Repository.DriveRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DriveService {

    private final DriveRepository driveRepository;

    public Drive createDrive(Drive drive) {

        return driveRepository.save(drive);
    }

    public List<Drive> getAllDrives() {

        return driveRepository.findAll();
    }

    public Drive getDriveById(Long id) {

        return driveRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Drive not found"));
    }

    public Drive updateDrive(
            Long id,
            Drive drive) {

        Drive existing =
                getDriveById(id);

        existing.setTitle(drive.getTitle());
        existing.setDate(drive.getDate());
        existing.setLocation(drive.getLocation());
        existing.setCategory(drive.getCategory());

        return driveRepository.save(existing);
    }

    public void deleteDrive(Long id) {

        driveRepository.deleteById(id);
    }
}
