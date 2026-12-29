package medical_store_backend.repository;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;

@Repository
public class DashboardRepository {

    private final JdbcTemplate jdbcTemplate;

    public DashboardRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // Total Medicines
    public int getTotalMedicines() {
        String sql = "SELECT COUNT(*) FROM medicines";
        return jdbcTemplate.queryForObject(sql, Integer.class);
    }

    // Total Customers
    public int getTotalCustomers() {
        String sql = "SELECT COUNT(*) FROM customers";
        return jdbcTemplate.queryForObject(sql, Integer.class);
    }

    // Total Suppliers
    public int getTotalSuppliers() {
        String sql = "SELECT COUNT(*) FROM suppliers";
        return jdbcTemplate.queryForObject(sql, Integer.class);
    }

    // Today's Sales
    public BigDecimal getTodaySales() {
        String sql = """
                SELECT COALESCE(SUM(final_amount), 0)
                FROM bills
                WHERE DATE(bill_date) = CURDATE()
                """;

        return jdbcTemplate.queryForObject(sql, BigDecimal.class);
    }
}