package com.portfolio.service;

import com.portfolio.model.ContactMessage;
import com.portfolio.model.Education;
import com.portfolio.model.Experience;
import com.portfolio.model.Project;
import com.portfolio.model.Skill;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.stream.Collectors;

@Service
public class PortfolioService {

    private final List<Project> projects = new ArrayList<>();
    private final List<Skill> skills = new ArrayList<>();
    private final List<Experience> experiences = new ArrayList<>();
    private final List<Education> educations = new ArrayList<>();
    private final List<ContactMessage> messages = new CopyOnWriteArrayList<>();

    public PortfolioService() {
        initSampleData();
    }

    private void initSampleData() {
        // --- Top 10 Projects ---
        projects.add(new Project(
                1L,
                "PeerPrints - Decentralized Campus P2P Printing Network",
                "Full-Stack Web & Services",
                "On-demand peer-to-peer printing network connecting campus students with local print hosts.",
                "Featured ongoing project engineered to resolve student assignment printing bottlenecks across university residential colleges. Features automated document processing, quote calculators, order dispatch, and host print-job management.",
                Arrays.asList("Full-Stack", "JavaScript", "REST APIs", "Cloud Services", "Mobile-First"),
                "https://github.com/M-MECH4",
                "https://github.com/M-MECH4",
                "FEATURED ONGOING PROJECT",
                true
        ));

        projects.add(new Project(
                2L,
                "HearMeOut - AI Sign Language & Accessible Counter Kiosk",
                "AI & Computer Vision",
                "Multi-station accessible kiosk with real-time BIM sign recognition, 3D avatar, and medical triage.",
                "Accessible assistive kiosk with real-time Bahasa Isyarat Malaysia (BIM) sign language recognition via MediaPipe AI, 3D animated signing avatar, speech-to-text counter console, interactive SVG body map triage station with Wong-Baker pain scale, and instantaneous 1-tap SOS emergency dispatch with GPS coordinates.",
                Arrays.asList("Python", "MediaPipe AI", "WebSockets", "JavaScript (ES6)", "HTML5 / CSS3", "BIM"),
                "https://github.com/M-MECH4",
                "http://localhost:8080/index.html",
                "TOP 10 #2",
                true
        ));

        projects.add(new Project(
                3L,
                "MUSTANG - Car AutoSpa Booking Management System",
                "Enterprise Java & Oracle DB",
                "Enterprise programming system: vehicle reservation portal, PL/SQL trigger engine, and Heroku microservice.",
                "Comprehensive Car AutoSpa & Detailing workshop booking management architecture with a 7-entity relational schema (STAFF hierarchy, CUSTOMER, VEHICLE, and PACKAGE specialization for ROUTINE and FESTIVE discounts). Implemented Oracle PL/SQL triggers for automated human-friendly ID generation ('C001', 'S001', 'P001', 'B001'), composite-key transaction integrity, and Heroku cloud deployment.",
                Arrays.asList("Java Servlet", "JSP", "Oracle SQL", "PL/SQL Triggers", "PostgreSQL", "Heroku"),
                "https://github.com/M-MECH4/Car-Autospa-Booking-Management-System",
                "https://github.com/M-MECH4/Car-Autospa-Booking-Management-System",
                "TOP 10 #3",
                true
        ));

        projects.add(new Project(
                4L,
                "CSC584: FitCore - Gym Management System",
                "Enterprise Java MVC",
                "Full-stack gym operations management system demonstrating enterprise MVC architecture, member & equipment tracking.",
                "UiTM Melaka Kampus Jasin CSC584 Enterprise Programming Project: A comprehensive Gym Management Web System built with Java MVC architecture. Engineered for complete gym operational workflows: member onboarding (120+ active members), equipment inventory management (32+ equipment records), membership payment processing, dynamic promotional discount codes (15% member specials), and staff administrative reporting.",
                Arrays.asList("CSC584", "Java Servlet", "JSP", "DAO Pattern", "PostgreSQL", "Apache Tomcat"),
                "https://github.com/2024679988-sys/CSC584",
                "https://github.com/2024679988-sys/CSC584",
                "CSC584 ENTERPRISE",
                true
        ));

        projects.add(new Project(
                5L,
                "AI: The Artist of the Future - Creative Concept Artwork",
                "Creative AI & Digital Art",
                "High-resolution digital artwork and visual concept design exploring the symbiosis of AI and human artistic expression.",
                "Authored and designed by Muhamad Amsyar Irfan bin Mohd Azmi in Adobe Photoshop (PSD). Features advanced visual compositing, color grading, prompt architecture, and atmospheric lighting, interrogating the future of generative artificial intelligence in creative industries.",
                Arrays.asList("Adobe Photoshop", "Creative AI", "Digital Compositing", "Visual Concept", "Graphic Design"),
                "https://github.com/M-MECH4",
                "https://instagram.com/m.mecha._",
                "CREATIVE AI",
                true
        ));

        projects.add(new Project(
                6L,
                "NullDirection - Road Hazard Map & GPS Telemetry Platform",
                "Mobile & Cloud Systems",
                "Crowdsourced road hazard reporting Android app and Firebase Web Operations Console built with Flutter and OpenStreetMap.",
                "ICT602 Mobile Technology Group Project (Group NULL): Built with Flutter, Firebase Authentication, Cloud Firestore, and OpenStreetMap (flutter_map) featuring 30-second GPS telemetry, reverse geocoding, quick-fill location tagging, and a live Firebase Hosting console.",
                Arrays.asList("Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "OpenStreetMap", "Geolocator GPS"),
                "https://github.com/M-MECH4/NullDirection",
                "https://nulldirectiondb.web.app",
                "ICT602",
                true
        ));

        // --- Skills (Grouped by Netflix Tech Genres) ---
        skills.add(new Skill("Java 17 / Spring Boot", "Enterprise Backend & DB", 94, "server"));
        skills.add(new Skill("Oracle SQL & PL/SQL Triggers", "Enterprise Backend & DB", 92, "database"));
        skills.add(new Skill("PostgreSQL & MySQL", "Enterprise Backend & DB", 88, "database"));
        skills.add(new Skill("RESTful API Architecture", "Enterprise Backend & DB", 95, "network"));
        skills.add(new Skill("Heroku & Cloud Deployment", "Enterprise Backend & DB", 85, "box"));

        skills.add(new Skill("Python 3 & Automation", "AI & Computer Vision", 92, "code"));
        skills.add(new Skill("MediaPipe AI & Gesture Recognition", "AI & Computer Vision", 90, "cpu"));
        skills.add(new Skill("Computer Vision & 3D Avatars", "AI & Computer Vision", 86, "layers"));
        skills.add(new Skill("WebSockets & Real-Time Sync", "AI & Computer Vision", 90, "zap"));

        skills.add(new Skill("Flutter & Dart", "Mobile & Frontend", 88, "smartphone"));
        skills.add(new Skill("JavaScript (ES6+) & Modern Web", "Mobile & Frontend", 90, "code"));
        skills.add(new Skill("HTML5 / Modern CSS / Glassmorphism", "Mobile & Frontend", 94, "layout"));
        skills.add(new Skill("Interactive SVG Architecture", "Mobile & Frontend", 87, "grid"));

        skills.add(new Skill("Git & GitHub Version Control", "DevOps & Systems", 93, "git-branch"));
        skills.add(new Skill("Eclipse IDE / VS Code", "DevOps & Systems", 96, "cpu"));
        skills.add(new Skill("Apache Maven & Build Automation", "DevOps & Systems", 89, "tool"));
        skills.add(new Skill("Linux & PowerShell Scripting", "DevOps & Systems", 86, "terminal"));

        // --- Experiences (Seasons) ---
        experiences.add(new Experience(
                "Restaurant Service Crew / Operations Assistant",
                "Jentayu Stesen Restaurant",
                "Pasir Mas, Kelantan",
                "Feb 2024 - Mar 2024",
                "Food and beverage service, order management, and dining floor operations during university semester break.",
                Arrays.asList(
                        "Provided welcoming, attentive dining service, accurate order management, and fast table turnaround in high-volume dining.",
                        "Maintained strict food safety hygiene, dining floor cleanliness, and coordinated kitchen-to-floor communication during rush hours."
                ),
                "Restaurant Operations"
        ));

        experiences.add(new Experience(
                "Part-Time Print Production Assistant",
                "NTS Printing",
                "Pasir Mas, Kelantan",
                "Aug 2023 - Sep 2023",
                "Print production assistant and client order coordination prior to university admission.",
                Arrays.asList(
                        "Operated high-volume digital printing, document binding, and finishing machinery under tight deadlines.",
                        "Interacted with clients to review print specifications, ensure accuracy, and expedite delivery orders."
                ),
                "Print Production"
        ));

        experiences.add(new Experience(
                "Lead Assistive Tech Developer & System Architect",
                "HearMeOut Assistive Tech Project",
                "Malaysia",
                "2024 - Present",
                "Lead developer for the HearMeOut distributed counter and accessible triage kiosk system.",
                Arrays.asList(
                        "Engineered real-time Malaysian Sign Language (BIM) AI recognition with MediaPipe.",
                        "Designed 3D signing avatar engine and interactive SVG body triage map with Wong-Baker scale.",
                        "Built real-time cross-tab synchronization between staff and customer consoles."
                ),
                "Assistive AI"
        ));

        experiences.add(new Experience(
                "Full-Stack & Database Architect",
                "MUSTANG Automotive Systems (UiTM)",
                "Shah Alam, Malaysia",
                "2023 - 2024",
                "Architected comprehensive Car AutoSpa & Detailing booking management system and cloud microservice.",
                Arrays.asList(
                        "Designed 7-entity relational schema with table inheritance for festive discount packages.",
                        "Engineered automated PL/SQL triggers for ID sequencing ('C001', 'S001', 'P001', 'B001').",
                        "Developed and deployed cloud OTP verification microservice on Heroku for student access."
                ),
                "Enterprise Systems"
        ));

        experiences.add(new Experience(
                "Mobile & Cloud Systems Developer",
                "ICT602 & Independent Projects",
                "GitHub",
                "2024 - Present",
                "Building cross-platform Flutter apps, Firebase consoles, and full-stack web tools.",
                Arrays.asList(
                        "Engineered NullDirection mobile telemetry and OpenStreetMap hazard mapping with Cloud Firestore.",
                        "Published open-source mobile prototypes and database blueprints for community use."
                ),
                "Mobile & Cloud"
        ));

        // --- Education (Background Study: Latest First) ---
        educations.add(new Education(
                "Bachelor of Computer Science (Hons)",
                "UiTM Kampus Jasin",
                "Jasin, Melaka",
                "2023 - Present",
                "Dean's List / Academic Excellence",
                Arrays.asList(
                        "Enterprise Relational Database Systems (Oracle PL/SQL) & Data Structures",
                        "Architected MUSTANG Car AutoSpa Booking Management System & Heroku microservice",
                        "Lead developer for HearMeOut AI Sign Language Kiosk (MFD / Pasukan GENGAR)"
                ),
                "Undergraduate Degree"
        ));

        educations.add(new Education(
                "Program Matrikulasi Kejuruteraan (Engineering Matriculation)",
                "Kolej Matrikulasi Kejuruteraan Pahang (KMKP)",
                "Jengka, Pahang",
                "2022 - 2023",
                "Pre-University Engineering Excellence (CGPA 3.50)",
                Arrays.asList(
                        "Intensive curriculum in Advanced Mathematics, Physics, and Engineering Sciences",
                        "Built rigorous analytical, computational, and technical problem-solving capabilities",
                        "Completed matriculation with high standing to pursue Computer Science at UiTM"
                ),
                "Pre-University Engineering"
        ));

        educations.add(new Education(
                "Secondary Education & Islamic Foundations",
                "Maahad Muhammadi Pasir Mas",
                "Pasir Mas, Kelantan",
                "2018 - 2022",
                "Academic & Leadership Distinction",
                Arrays.asList(
                        "Strong academic foundations in discipline and analytical problem solving",
                        "Active involvement in student leadership and co-curricular excellence",
                        "Graduated with distinction, qualifying for Pre-University Engineering Matriculation"
                ),
                "Secondary School Foundation"
        ));
    }

    public List<Project> getAllProjects() {
        return Collections.unmodifiableList(projects);
    }

    public List<Project> getFeaturedProjects() {
        return projects.stream()
                .filter(Project::isFeatured)
                .collect(Collectors.toList());
    }

    public List<String> getProjectCategories() {
        return projects.stream()
                .map(Project::getCategory)
                .distinct()
                .collect(Collectors.toList());
    }

    public List<Skill> getAllSkills() {
        return Collections.unmodifiableList(skills);
    }

    public Map<String, List<Skill>> getSkillsGroupedByCategory() {
        return skills.stream()
                .collect(Collectors.groupingBy(Skill::getCategory, LinkedHashMap::new, Collectors.toList()));
    }

    public List<Experience> getAllExperiences() {
        return Collections.unmodifiableList(experiences);
    }

    public List<Education> getAllEducations() {
        return Collections.unmodifiableList(educations);
    }

    public void saveMessage(ContactMessage message) {
        messages.add(message);
        System.out.println("📬 New Contact Message Received from: " + message.getName() + " (" + message.getEmail() + ")");
        System.out.println("   Subject: " + message.getSubject());
        System.out.println("   Message: " + message.getMessage());
    }

    public List<ContactMessage> getAllMessages() {
        return Collections.unmodifiableList(messages);
    }

    public int getProjectCount() {
        return projects.size();
    }

    public int getSkillCount() {
        return skills.size();
    }
}
