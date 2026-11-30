# 🚀 Modern Spring Boot MVC Portfolio

A clean, responsive, dark-mode personal portfolio web application built with **Spring Boot 3 (Spring MVC)**, **Thymeleaf**, and **Modern Glassmorphism UI**. Designed specifically to import and run seamlessly in **Eclipse IDE** (or IntelliJ IDEA / VS Code / Terminal).

---

## 🏗️ Architecture Overview (Model-View-Controller)

This project strictly adheres to the standard enterprise **MVC** pattern:

```
portfolio-mvc/
├── pom.xml                                     # Maven dependencies & build configuration
├── src/main/java/com/portfolio/
│   ├── PortfolioApplication.java               # Spring Boot entry point (Run As -> Java Application)
│   ├── controller/
│   │   ├── PortfolioController.java            # Maps GET / and supplies page data to view
│   │   └── ContactController.java              # Handles POST /contact with Bean Validation
│   ├── model/
│   │   ├── Project.java                        # Model for projects and GitHub links
│   │   ├── Skill.java                          # Model for technical skills and proficiency
│   │   ├── Experience.java                     # Model for internships and work history
│   │   ├── Education.java                      # Model for degrees, coursework, and honors
│   │   └── ContactMessage.java                 # Form binding model with validation rules
│   └── service/
│       └── PortfolioService.java               # Business logic and in-memory mock data
└── src/main/resources/
    ├── application.properties                  # App settings & personal metadata
    ├── static/
    │   ├── css/style.css                       # Glassmorphism dark mode styles
    │   └── js/main.js                          # Dynamic typewriter effect & project filters
    └── templates/
        └── index.html                          # Thymeleaf MVC View template
```

---

## 💻 How to Open and Run in Eclipse IDE

### Step 1: Open Eclipse
1. Launch **Eclipse IDE for Java Developers** (or Eclipse for Enterprise Java / Spring Tool Suite).

### Step 2: Import the Project
1. In the top menu, go to **File** ➔ **Import...**
2. In the import wizard, expand the **Maven** folder and select **Existing Maven Projects**, then click **Next**.
3. Click **Browse...** next to *Root Directory* and choose:
   ```
   C:\Users\ASUS TUF GAMING\portfolio-mvc
   ```
4. Check the box next to `/pom.xml` and click **Finish**.
5. Eclipse will automatically resolve dependencies and build the project workspace.

### Step 3: Run the Application
1. In the **Project Explorer** (left panel), navigate to:
   `src/main/java` ➔ `com.portfolio` ➔ `PortfolioApplication.java`.
2. Right-click `PortfolioApplication.java`.
3. Select **Run As** ➔ **Java Application** (or **Spring Boot App** if using STS).
4. Watch the Eclipse **Console** at the bottom. You will see the Spring Boot banner and:
   ```
   =================================================
   🚀 Portfolio MVC Application running successfully!
   🌐 Open in your browser: http://localhost:8080
   =================================================
   ```

### Step 4: View in Your Browser
Open any web browser and go to:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## ⚡ Alternative: Running from Command Prompt / PowerShell

If you have Maven or Java installed on your system, you can also run it directly:

```powershell
cd "C:\Users\ASUS TUF GAMING\portfolio-mvc"
mvn spring-boot:run
```

---

## 🎨 Features & Highlights

- **Sleek Modern Dark Mode**: Custom neon accents, ambient glow orbs, and glassmorphism cards.
- **Dynamic Subtitle Typewriter**: Interactive typing effect highlighting your strengths.
- **Category Filterable Projects**: Filter between *Web Apps*, *AI & Data*, and *Systems & Tools*.
- **Interactive Technical Skill Bars**: Visual progress tracks grouped into logical categories.
- **Experience & Education Timeline**: Dual-column layout for internships, leadership, and university credentials.
- **Working MVC Contact Form**: Validates inputs with Jakarta Bean Validation (`@NotBlank`, `@Email`, `@Size`) and displays flash messages.
- **Zero External Dependencies to Install**: Uses embedded Tomcat server provided by Spring Boot.

---

## 🛠️ How to Customize Your Information

1. **Your Name & Social Links**:
   Open [`src/main/resources/application.properties`](file:///C:/Users/ASUS%20TUF%20GAMING/portfolio-mvc/src/main/resources/application.properties) and update:
   - `portfolio.owner.name`
   - `portfolio.owner.title`
   - `portfolio.owner.email`
   - `portfolio.owner.github`
   - `portfolio.owner.linkedin`

2. **Projects, Skills, and Experience**:
   Open [`src/main/java/com/portfolio/service/PortfolioService.java`](file:///C:/Users/ASUS%20TUF%20GAMING/portfolio-mvc/src/main/java/com/portfolio/service/PortfolioService.java) to add or edit any projects, skills, job history, or education details.

3. **Styling & Layout**:
   - Styling: [`src/main/resources/static/css/style.css`](file:///C:/Users/ASUS%20TUF%20GAMING/portfolio-mvc/src/main/resources/static/css/style.css)
   - HTML Layout: [`src/main/resources/templates/index.html`](file:///C:/Users/ASUS%20TUF%20GAMING/portfolio-mvc/src/main/resources/templates/index.html)
