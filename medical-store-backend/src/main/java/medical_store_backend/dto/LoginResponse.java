package medical_store_backend.dto;

public record LoginResponse(
        String message,
        Integer userId,
        String fullName,
        String username,
        String role
) {
}