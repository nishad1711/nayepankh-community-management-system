package com.example.Community_Mangement_System_NayePankh.Service;

import com.example.Community_Mangement_System_NayePankh.Entity.Beneficiary;
import com.example.Community_Mangement_System_NayePankh.Entity.Distribution;
import com.example.Community_Mangement_System_NayePankh.Entity.Drive;
import com.example.Community_Mangement_System_NayePankh.Repository.BeneficiaryRepository;
import com.example.Community_Mangement_System_NayePankh.Repository.DistributionRepository;
import com.example.Community_Mangement_System_NayePankh.Repository.DriveRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
@RequiredArgsConstructor
public class DistributionService {

    private final DistributionRepository distributionRepository;
    private final BeneficiaryRepository beneficiaryRepository;
    private final DriveRepository driveRepository;

    public Distribution createDistribution(
            Long beneficiaryId,
            Long driveId,
            Distribution distribution) {

        Beneficiary beneficiary =
                beneficiaryRepository.findById(beneficiaryId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Beneficiary not found"));

        Drive drive =
                driveRepository.findById(driveId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Drive not found"));

        distribution.setBeneficiary(beneficiary);
        distribution.setDrive(drive);

        return distributionRepository.save(distribution);
    }

    public List<Distribution> getAllDistributions() {

        return distributionRepository.findAll();
    }

    public Distribution getDistributionById(Long id) {

        return distributionRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Distribution not found"));
    }

    public void deleteDistribution(Long id) {

        distributionRepository.deleteById(id);
    }
}
