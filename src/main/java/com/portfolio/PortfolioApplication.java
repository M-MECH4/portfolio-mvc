package com.portfolio;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for the Spring Boot MVC Portfolio Application.
 * In Eclipse, right-click this file -> Run As -> Java Application.
 */
@SpringBootApplication
public class PortfolioApplication {

    public static void main(String[] args) {
        SpringApplication.run(PortfolioApplication.class, args);
        System.out.println("=================================================");
        System.out.println("🚀 Portfolio MVC Application running successfully!");
        System.out.println("🌐 Open in your browser: http://localhost:8080");
        System.out.println("=================================================");
    }
}
