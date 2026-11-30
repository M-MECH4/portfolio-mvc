package com.portfolio.controller;

import com.portfolio.model.ContactMessage;
import com.portfolio.service.PortfolioService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class PortfolioController {

    private final PortfolioService portfolioService;

    @Value("${portfolio.brand.name:MECHAA}")
    private String brandName;

    @Value("${portfolio.owner.name:Muhamad Amsyar Irfan Bin Mohd Azmi}")
    private String ownerName;

    @Value("${portfolio.owner.title:Computer Science Student & Full-Stack / AI Developer}")
    private String ownerTitle;

    @Value("${portfolio.owner.email:amsyarirfan2005@gmail.com}")
    private String ownerEmail;

    @Value("${portfolio.owner.github:https://github.com/M-MECH4}")
    private String ownerGithub;

    @Value("${portfolio.owner.linkedin:https://linkedin.com/in/mechaa}")
    private String ownerLinkedin;

    @Value("${portfolio.owner.instagram:https://instagram.com/m.mecha._}")
    private String ownerInstagram;

    @Value("${portfolio.owner.location:Malaysia (Remote Friendly)}")
    private String ownerLocation;

    public PortfolioController(PortfolioService portfolioService) {
        this.portfolioService = portfolioService;
    }

    @GetMapping("/")
    public String index(@RequestParam(value = "category", required = false) String category, Model model) {
        // Owner Profile & Brand Attributes
        model.addAttribute("brandName", brandName);
        model.addAttribute("ownerName", ownerName);
        model.addAttribute("ownerTitle", ownerTitle);
        model.addAttribute("ownerEmail", ownerEmail);
        model.addAttribute("ownerGithub", ownerGithub);
        model.addAttribute("ownerLinkedin", ownerLinkedin);
        model.addAttribute("ownerInstagram", ownerInstagram);
        model.addAttribute("ownerLocation", ownerLocation);

        // Portfolio Data
        model.addAttribute("projects", portfolioService.getAllProjects());
        model.addAttribute("featuredProjects", portfolioService.getFeaturedProjects());
        model.addAttribute("categories", portfolioService.getProjectCategories());
        model.addAttribute("selectedCategory", category != null ? category : "All");
        
        // Skills grouped by category for clean tabs/sections
        model.addAttribute("skillGroups", portfolioService.getSkillsGroupedByCategory());
        model.addAttribute("allSkills", portfolioService.getAllSkills());

        // Experiences and Education
        model.addAttribute("experiences", portfolioService.getAllExperiences());
        model.addAttribute("educations", portfolioService.getAllEducations());

        // Metrics & Stats
        model.addAttribute("projectCount", portfolioService.getProjectCount());
        model.addAttribute("skillCount", portfolioService.getSkillCount());

        // Empty ContactMessage object for form binding if not already in flash attributes
        if (!model.containsAttribute("contactMessage")) {
            model.addAttribute("contactMessage", new ContactMessage());
        }

        return "index";
    }

    @GetMapping({"/resume", "/download-resume"})
    public String downloadResume() {
        return "redirect:/docs/Muhamad_Amsyar_Irfan_Resume.pdf";
    }
}
