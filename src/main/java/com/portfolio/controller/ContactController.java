package com.portfolio.controller;

import com.portfolio.model.ContactMessage;
import com.portfolio.service.PortfolioService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class ContactController {

    private final PortfolioService portfolioService;

    @Value("${portfolio.owner.name:Alex Rivera}")
    private String ownerName;

    @Value("${portfolio.owner.title:Student & Tech Generalist}")
    private String ownerTitle;

    @Value("${portfolio.owner.email:alex.rivera@example.com}")
    private String ownerEmail;

    @Value("${portfolio.owner.github:https://github.com}")
    private String ownerGithub;

    @Value("${portfolio.owner.linkedin:https://linkedin.com}")
    private String ownerLinkedin;

    @Value("${portfolio.owner.location:San Francisco / Open to Relocation}")
    private String ownerLocation;

    public ContactController(PortfolioService portfolioService) {
        this.portfolioService = portfolioService;
    }

    @PostMapping("/contact")
    public String handleContactSubmit(
            @Valid @ModelAttribute("contactMessage") ContactMessage contactMessage,
            BindingResult bindingResult,
            Model model,
            RedirectAttributes redirectAttributes) {

        if (bindingResult.hasErrors()) {
            // Re-populate page model attributes so the view renders properly with error messages
            populatePageData(model);
            model.addAttribute("formError", true);
            return "index";
        }

        // Business logic: save message
        portfolioService.saveMessage(contactMessage);

        redirectAttributes.addFlashAttribute("successMessage",
                "Thank you, " + contactMessage.getName() + "! Your message has been sent successfully.");
        return "redirect:/#contact";
    }

    private void populatePageData(Model model) {
        model.addAttribute("ownerName", ownerName);
        model.addAttribute("ownerTitle", ownerTitle);
        model.addAttribute("ownerEmail", ownerEmail);
        model.addAttribute("ownerGithub", ownerGithub);
        model.addAttribute("ownerLinkedin", ownerLinkedin);
        model.addAttribute("ownerLocation", ownerLocation);

        model.addAttribute("projects", portfolioService.getAllProjects());
        model.addAttribute("featuredProjects", portfolioService.getFeaturedProjects());
        model.addAttribute("categories", portfolioService.getProjectCategories());
        model.addAttribute("selectedCategory", "All");
        model.addAttribute("skillGroups", portfolioService.getSkillsGroupedByCategory());
        model.addAttribute("allSkills", portfolioService.getAllSkills());
        model.addAttribute("experiences", portfolioService.getAllExperiences());
        model.addAttribute("educations", portfolioService.getAllEducations());
        model.addAttribute("projectCount", portfolioService.getProjectCount());
        model.addAttribute("skillCount", portfolioService.getSkillCount());
    }
}
