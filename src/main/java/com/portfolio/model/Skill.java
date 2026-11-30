package com.portfolio.model;

public class Skill {
    private String name;
    private String category; // "Programming Languages", "Frameworks & Backend", "Tools & Cloud", "Core Fundamentals"
    private int proficiencyLevel; // e.g. 85 for 85%
    private String icon; // Icon label or SVG identifier

    public Skill() {
    }

    public Skill(String name, String category, int proficiencyLevel, String icon) {
        this.name = name;
        this.category = category;
        this.proficiencyLevel = proficiencyLevel;
        this.icon = icon;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public int getProficiencyLevel() {
        return proficiencyLevel;
    }

    public void setProficiencyLevel(int proficiencyLevel) {
        this.proficiencyLevel = proficiencyLevel;
    }

    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }
}
