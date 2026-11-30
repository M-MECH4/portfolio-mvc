package com.portfolio.model;

import java.util.List;

public class Education {
    private String degree;
    private String school;
    private String location;
    private String period;
    private String gpa;
    private List<String> courses;
    private String honors;

    public Education() {
    }

    public Education(String degree, String school, String location, String period, String gpa,
                     List<String> courses, String honors) {
        this.degree = degree;
        this.school = school;
        this.location = location;
        this.period = period;
        this.gpa = gpa;
        this.courses = courses;
        this.honors = honors;
    }

    public String getDegree() {
        return degree;
    }

    public void setDegree(String degree) {
        this.degree = degree;
    }

    public String getSchool() {
        return school;
    }

    public void setSchool(String school) {
        this.school = school;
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

    public String getGpa() {
        return gpa;
    }

    public void setGpa(String gpa) {
        this.gpa = gpa;
    }

    public List<String> getCourses() {
        return courses;
    }

    public void setCourses(List<String> courses) {
        this.courses = courses;
    }

    public String getHonors() {
        return honors;
    }

    public void setHonors(String honors) {
        this.honors = honors;
    }
}
