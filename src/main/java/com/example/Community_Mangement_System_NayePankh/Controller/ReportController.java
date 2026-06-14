package com.example.Community_Mangement_System_NayePankh.Controller;

import com.example.Community_Mangement_System_NayePankh.Service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Long>> getSummary() {

        return ResponseEntity.ok(
                reportService.getSummaryReport());
    }
}