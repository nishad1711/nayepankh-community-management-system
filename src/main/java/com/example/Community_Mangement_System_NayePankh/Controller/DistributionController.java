package com.example.Community_Mangement_System_NayePankh.Controller;

import com.example.Community_Mangement_System_NayePankh.Entity.Distribution;
import com.example.Community_Mangement_System_NayePankh.Service.DistributionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/distributions")
@RequiredArgsConstructor
public class DistributionController {

    private final DistributionService distributionService;

    @PostMapping("/create")
    public ResponseEntity<Distribution> createDistribution(
            @RequestParam Long beneficiaryId,
            @RequestParam Long driveId,
            @RequestBody Distribution distribution) {

        return ResponseEntity.ok(
                distributionService.createDistribution(
                        beneficiaryId,
                        driveId,
                        distribution));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Distribution>> getAllDistributions() {

        return ResponseEntity.ok(
                distributionService.getAllDistributions());
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<Distribution> getDistributionById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                distributionService.getDistributionById(id));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteDistribution(
            @PathVariable Long id) {

        distributionService.deleteDistribution(id);

        return ResponseEntity.ok(
                "Distribution deleted successfully");
    }
}
