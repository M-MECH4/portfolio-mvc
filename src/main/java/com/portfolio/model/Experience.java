package com.portfolio.model;

import java.util.List;

public class Experience {
    private String title;
    private String company;
    private String location;
    private String period;
    private String description;
    private List<String> bulletPoints;
    private String type; // e.g. "Internship", "Academic", "Open Source", "Leadership"

    public Experience() {
    }

    public Experience(String title, String company, String location, String period,
                      String description, List<String> bulletPoints, String type) {
        this.title = title;
        this.company = company;
        this.location = location;
        this.period = period;
        this.description = description;
        this.bulletPoints = bulletPoints;
        this.type = type;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getPeriod() {
        return period;
    }

    public void setPeriod(String period) {
        this.period = period;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<String> getBulletPoints() {
        return bulletPoints;
    }

    public void setBulletPoints(List<String> bulletPoints) {
        this.bulletPoints = bulletPoints;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }
}
