package com.example.Community_Mangement_System_NayePankh;

import com.example.Community_Mangement_System_NayePankh.Entity.Users;
import com.example.Community_Mangement_System_NayePankh.Repository.UsersRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class CommunityMangementSystemNayePankhApplication {

	public static void main(String[] args) {
		SpringApplication.run(CommunityMangementSystemNayePankhApplication.class, args);
	}
    @Bean
    CommandLineRunner init(
            UsersRepository repository,
            PasswordEncoder encoder) {

        return args -> {

            if (repository.findByUsername("admin").isEmpty()) {

                Users admin = new Users();

                admin.setUsername("admin");
                admin.setPassword(
                        encoder.encode("admin123"));
                admin.setRole("ADMIN");

                repository.save(admin);
            }
        };
    }
}
