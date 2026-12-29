package medical_store_backend.service;

import medical_store_backend.entity.User;
import medical_store_backend.repository.UserRepository;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder;

    // Constructor Injection
    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    // Login Authentication
    public Optional<User> login(String username, String password) {

        if (username == null || username.isBlank()
                || password == null || password.isBlank()) {
            return Optional.empty();
        }

        Optional<User> userOptional =
                userRepository.findByUsername(username);

        if (userOptional.isEmpty()) {
            return Optional.empty();
        }

        User user = userOptional.get();

        boolean passwordMatches =
                passwordEncoder.matches(password, user.getPassword());

        if (passwordMatches) {
            return Optional.of(user);
        }

        return Optional.empty();
    }
}