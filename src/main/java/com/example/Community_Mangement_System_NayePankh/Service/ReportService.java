package com.example.Community_Mangement_System_NayePankh.Service;

import com.example.Community_Mangement_System_NayePankh.Repository.BeneficiaryRepository;
import com.example.Community_Mangement_System_NayePankh.Repository.DistributionRepository;
import com.example.Community_Mangement_System_NayePankh.Repository.DriveRepository;
import com.example.Community_Mangement_System_NayePankh.Repository.VolunteerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final BeneficiaryRepository beneficiaryRepository;
    private final VolunteerRepository volunteerRepository;
    private final DriveRepository driveRepository;
    private final DistributionRepository distributionRepository;

    public Map<String, Long> getSummaryReport() {

        Map<String, Long> report = new HashMap<>();

        report.put(
                "totalBeneficiaries",
                beneficiaryRepository.count());

        report.put(
                "totalVolunteers",
                volunteerRepository.count());

        report.put(
                "totalDrives",
                driveRepository.count());

        report.put(
                "totalDistributions",
                distributionRepository.count());

        return report;
    }
}