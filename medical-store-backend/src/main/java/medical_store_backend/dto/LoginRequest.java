package medical_store_backend.dto;

public record LoginRequest(
        String username,
        String password
) {
}