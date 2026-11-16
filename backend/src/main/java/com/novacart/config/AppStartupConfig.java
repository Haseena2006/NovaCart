package com.novacart.config;

import com.novacart.service.AuthService;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class AppStartupConfig {
    @Bean
    ApplicationRunner initializeAdmin(AuthService authService) {
        return args -> authService.initializeAdminUser();
    }
}
