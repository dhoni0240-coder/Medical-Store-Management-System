package medical_store_backend.service;

import medical_store_backend.repository.DashboardRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class DashboardService {

    private final DashboardRepository dashboardRepository;

    public DashboardService(DashboardRepository dashboardRepository) {
        this.dashboardRepository = dashboardRepository;
    }

    public int getTotalMedicines() {
        return dashboardRepository.getTotalMedicines();
    }

    public int getTotalCustomers() {
        return dashboardRepository.getTotalCustomers();
    }

    public int getTotalSuppliers() {
        return dashboardRepository.getTotalSuppliers();
    }

    public BigDecimal getTodaySales() {
        return dashboardRepository.getTodaySales();
    }
}