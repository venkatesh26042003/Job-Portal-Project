package com.example.jobportal.config;

import com.example.jobportal.entity.User;
import com.example.jobportal.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner run(UserRepository userRepository, BCryptPasswordEncoder encoder){
        return args -> {
            if(userRepository.findByEmail("admin@portal.com")==null){
                userRepository.save(new User("Admin","admin@portal.com", encoder.encode("admin123"), "ROLE_ADMIN"));
            }
            if(userRepository.findByEmail("employer@portal.com")==null){
                userRepository.save(new User("Employer","employer@portal.com", encoder.encode("employer123"), "ROLE_EMPLOYER"));
            }
            if(userRepository.findByEmail("employee@portal.com")==null){
                userRepository.save(new User("Employee","employee@portal.com", encoder.encode("employee123"), "ROLE_USER"));
            }
        };
    }
}
