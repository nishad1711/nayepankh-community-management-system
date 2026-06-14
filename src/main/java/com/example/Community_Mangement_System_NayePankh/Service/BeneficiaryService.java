package com.example.Community_Mangement_System_NayePankh.Service;

import com.example.Community_Mangement_System_NayePankh.Entity.Beneficiary;
import com.example.Community_Mangement_System_NayePankh.Repository.BeneficiaryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BeneficiaryService {

    private final BeneficiaryRepository beneficiaryRepository;

    public Beneficiary createBeneficiary(
            Beneficiary beneficiary) {

        return beneficiaryRepository.save(beneficiary);
    }

    public List<Beneficiary> getAllBeneficiaries() {

        return beneficiaryRepository.findAll();
    }

    public Beneficiary getBeneficiaryById(Long id) {

        return beneficiaryRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Beneficiary not found"));
    }

    public Beneficiary updateBeneficiary(
            Long id,
            Beneficiary beneficiary) {

        Beneficiary existing =
                getBeneficiaryById(id);

        existing.setName(beneficiary.getName());
        existing.setAge(beneficiary.getAge());
        existing.setGender(beneficiary.getGender());
        existing.setLocation(beneficiary.getLocation());
        existing.setNeedType(beneficiary.getNeedType());

        return beneficiaryRepository.save(existing);
    }

    public void deleteBeneficiary(Long id) {

        beneficiaryRepository.deleteById(id);
    }
}