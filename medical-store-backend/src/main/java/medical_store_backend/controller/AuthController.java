package medical_store_backend.controller;

import medical_store_backend.dto.LoginRequest;
import medical_store_backend.dto.LoginResponse;
import medical_store_backend.entity.User;
import medical_store_backend.service.AuthService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        var userOptional = authService.login(
                request.username(),
                request.password()
        );

        if (userOptional.isEmpty()) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid username or password");
        }

        User user = userOptional.get();

        LoginResponse response = new LoginResponse(
                "Login successful",
                user.getUserId(),
                user.getFullName(),
                user.getUsername(),
                user.getRole().name()
        );

        return ResponseEntity.ok(response);
    }
}