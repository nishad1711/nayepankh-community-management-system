package com.example.Community_Mangement_System_NayePankh.Controller;

import com.example.Community_Mangement_System_NayePankh.Entity.Beneficiary;
import com.example.Community_Mangement_System_NayePankh.Service.BeneficiaryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/beneficiaries")
@RequiredArgsConstructor
public class BeneficiaryController {

    private final BeneficiaryService beneficiaryService;

    @PostMapping("/create")
    public ResponseEntity<Beneficiary> createBeneficiary(
            @RequestBody Beneficiary beneficiary) {

        return ResponseEntity.ok(
                beneficiaryService.createBeneficiary(beneficiary));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Beneficiary>> getAllBeneficiaries() {

        return ResponseEntity.ok(
                beneficiaryService.getAllBeneficiaries());
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<Beneficiary> getBeneficiaryById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                beneficiaryService.getBeneficiaryById(id));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Beneficiary> updateBeneficiary(
            @PathVariable Long id,
            @RequestBody Beneficiary beneficiary) {

        return ResponseEntity.ok(
                beneficiaryService.updateBeneficiary(id, beneficiary));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteBeneficiary(
            @PathVariable Long id) {

        beneficiaryService.deleteBeneficiary(id);

        return ResponseEntity.ok(
                "Beneficiary deleted successfully");
    }
}