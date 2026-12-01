# MECHAA — Developer Portfolio (Spring Boot MVC + Vercel)

A Netflix-inspired personal developer portfolio for **Muhamad Amsyar Irfan (MECHAA)** — built to run both as a **Spring Boot 3 MVC** application with Thymeleaf and as a **Vercel static site with serverless contact delivery**.

---

## ✨ Features

- **Netflix-Inspired Streaming UI**: Custom animated `M` loader, intro audio support, hero showcase, Top-10 project carousel, and interactive project detail modals.
- **Dual Runtime Architecture**:
  - **Spring Boot MVC (`src/`)**: Java 17 + Spring Boot 3.2.5 + Thymeleaf server-rendered templates with Jakarta Bean Validation (`@Valid`) and `/resume` redirect endpoint.
  - **Vercel Static + Serverless (`public/` + `api/contact.mjs`)**: Zero-build static deployment paired with an Edge/Node serverless contact handler powered by the [Resend](https://resend.com/) API.
- **Anti-Spam Contact Relay**: `api/contact.mjs` includes origin validation, JSON payload size limits, honeypot field filtering, minimum form fill-time checks, and HTML-escaped email formatting.
- **Interactive Resume & Project Showcases**: Includes printable/downloadable resume (`docs/Muhamad_Amsyar_Irfan_Resume.pdf`, `docs/resume.html`) and visual storyboards for featured engineering and creative AI projects.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend (MVC)** | Java 17, Spring Boot 3.2.5 (Web, Thymeleaf, Validation, DevTools) |
| **Serverless API** | Node.js ESM (`api/contact.mjs`), Resend REST API |
| **Frontend** | HTML5, CSS3 (`netflix-theme.css`), Vanilla JavaScript (`netflix-app.js`), Bebas Neue & Inter |
| **Deployment** | Vercel (`vercel.json`) / Embedded Tomcat (`mvn spring-boot:run`) |

---

## 📁 Project Structure

```text
portfolio-mvc/
├── api/
│   └── contact.mjs                         # Vercel serverless contact endpoint (Resend API)
├── public/                                 # Static site root for Vercel deployment
│   ├── index.html                          # Netflix-themed portfolio page
│   ├── css/netflix-theme.css               # Custom dark streaming UI styles
│   ├── js/netflix-app.js                   # Carousel, modal, audio & form interactions
│   ├── docs/                               # Resume PDF, HTML resume & artwork PDF
│   ├── audio/                              # Intro audio tracks (.m4a / .webm)
│   └── images/                             # Project previews, storyboards & tech icons
├── src/main/java/com/portfolio/
│   ├── PortfolioApplication.java           # Spring Boot entry point
│   ├── controller/
│   │   ├── PortfolioController.java        # Serves GET / and /resume (/download-resume)
│   │   └── ContactController.java          # Handles POST /contact with Bean Validation
│   ├── model/                              # Project, Skill, Experience, Education, ContactMessage
│   └── service/
│       └── PortfolioService.java           # Portfolio catalog, skills & message store
├── src/main/resources/
│   ├── application.properties              # Server port, Thymeleaf & owner metadata
│   ├── static/                             # Spring Boot static assets
│   └── templates/index.html                # Thymeleaf view template
├── .env.example                            # Environment variable template for Vercel
├── pom.xml                                 # Maven build configuration
└── vercel.json                             # Vercel output directory & security headers
```

---

## 🚀 Getting Started

### Option 1: Run with Vercel CLI (Static + Contact API)

1. Copy `.env.example` to `.env.local` and configure your Resend API key:
   ```env
   RESEND_API_KEY=re_xxxxxxxxx
   CONTACT_TO_EMAIL=amsyarirfan2005@gmail.com
   CONTACT_FROM_EMAIL=MECHAA Portfolio <onboarding@resend.dev>
   ```
2. Start the local Vercel dev server:
   ```bash
   vercel dev
   ```

### Option 2: Run with Spring Boot (Java 17 + Maven)

```bash
mvn spring-boot:run
```

Then open **[http://localhost:8080](http://localhost:8080)** in your browser.

> **Eclipse / STS / IntelliJ:** Import as an **Existing Maven Project** (`pom.xml`) and run `com.portfolio.PortfolioApplication`.

---

## ⚙️ Customization

- **Owner Metadata**: Update `portfolio.brand.name`, `portfolio.owner.*` properties in `src/main/resources/application.properties`.
- **Projects, Skills & Experience**: Edit `src/main/java/com/portfolio/service/PortfolioService.java` (for Spring MVC) and `public/index.html` / `public/js/netflix-app.js` (for the static Vercel build).
- **HTTP Headers & Caching**: Configured in `vercel.json` for PDF inline viewing, immutable audio caching, and `X-Content-Type-Options: nosniff`.

---

## 📬 Contact

- **Author:** Muhamad Amsyar Irfan Bin Mohd Azmi
- **GitHub:** [@M-MECH4](https://github.com/M-MECH4)
- **LinkedIn:** [linkedin.com/in/mechaa](https://linkedin.com/in/mechaa)
- **Email:** amsyarirfan2005@gmail.com
