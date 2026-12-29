package medical_store_backend.controller;

import medical_store_backend.service.DashboardService;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/total-medicines")
    public int getTotalMedicines() {
        return dashboardService.getTotalMedicines();
    }

    @GetMapping("/total-customers")
    public int getTotalCustomers() {
        return dashboardService.getTotalCustomers();
    }

    @GetMapping("/total-suppliers")
    public int getTotalSuppliers() {
        return dashboardService.getTotalSuppliers();
    }

    @GetMapping("/today-sales")
    public BigDecimal getTodaySales() {
        return dashboardService.getTodaySales();
    }
}