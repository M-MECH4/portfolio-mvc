# MECHAA — Developer Portfolio (Spring Boot MVC + Vercel)

![Java](https://img.shields.io/badge/Java-17-ED8B00?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2.5-6DB33F?logo=springboot&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Static_%2B_Serverless-000000?logo=vercel&logoColor=white)
![Resend](https://img.shields.io/badge/Resend-Email_API-111111)

Personal developer portfolio for **Muhamad Amsyar Irfan (MECHAA)**, live at [mechaa-portfolio.vercel.app](https://mechaa-portfolio.vercel.app/). It supports two runtimes from one repository: a zero-build Vercel static site backed by a serverless Resend contact endpoint, and a Java 17 Spring Boot 3 MVC app with Thymeleaf templates.

## Features

- **Dual Theme System:** Dark Saturn space aurora theme and Starry Night light theme (`data-theme`) with `localStorage` persistence and `prefers-color-scheme` detection.
- **Interactive Streaming-Inspired Layout:** Animated crimson `M` intro loader, optional intro audio tracks (`.m4a`/`.webm`), indexed accordions, pause-on-hover tech stack marquee (including Java, Python, Flutter, Dart, Firebase, Oracle, PostgreSQL, and IREB CPRE), and multi-section preview modals.
- **Project & Credential Catalog:** Showcases **PeerPrints**, **HearMeOut**, **MUSTANG Car AutoSpa**, **FitCore**, **NullDirection**, **AI: The Artist of the Future**, verified **IREB CPRE** certification details, and an inline/downloadable resume (`PDF` and `HTML`).
- **Anti-Spam Contact Relay (`api/contact.mjs`):** Validates allowed origins, enforces a 16 KB JSON payload limit, checks a hidden honeypot field and 1-second minimum fill time, escapes HTML, and dispatches emails through the Resend REST API.
- **SEO & Media Optimization:** Ships Open Graph / LinkedIn preview metadata (`og-preview.png`), Twitter Card tags, JSON-LD `Person` structured data, `robots.txt`, `sitemap.xml`, multi-format crimson `M` favicons, and WebP assets with JPG fallbacks.
- **Spring Boot MVC Runtime (`src/`):** Server-rendered Thymeleaf template (`PortfolioController`), `/resume` and `/download-resume` routes, and Jakarta Bean Validation on `POST /contact` (`ContactController`).

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (`netflix-theme.css`), Vanilla JavaScript (`netflix-app.js`), Bebas Neue, Manrope & DM Mono |
| **Serverless API** | Node.js ESM (`api/contact.mjs`), Resend REST API |
| **Backend (MVC)** | Java 17, Spring Boot 3.2.5 (Web, Thymeleaf, Validation, DevTools), Maven |
| **Hosting & Headers** | Vercel (`vercel.json`) / Embedded Tomcat (`mvn spring-boot:run`) |

## Project Structure

```text
portfolio-mvc/
├── api/
│   └── contact.mjs                         # Vercel serverless contact handler (Resend API)
├── public/                                 # Static output directory deployed on Vercel
│   ├── index.html                          # Main portfolio markup, theme bootstrap & SEO tags
│   ├── robots.txt / sitemap.xml            # Search crawler rules and sitemap
│   ├── css/netflix-theme.css               # Dark Saturn aurora & Starry Night light themes
│   ├── js/netflix-app.js                   # Theme toggle, accordions, modals, audio & contact form
│   ├── docs/                               # Resume PDF, HTML resume & concept artwork PDF
│   ├── audio/                              # Intro audio tracks (.m4a, .webm)
│   └── images/                             # WebP/JPG project previews, storyboards, icons & OG card
├── src/main/
│   ├── java/com/portfolio/
│   │   ├── PortfolioApplication.java       # Spring Boot entry point
│   │   ├── controller/                     # PortfolioController (/, /resume), ContactController (/contact)
│   │   ├── model/                          # Project, Skill, Experience, Education, ContactMessage
│   │   └── service/PortfolioService.java   # Portfolio catalog, experience & in-memory message store
│   └── resources/
│       ├── application.properties          # Port, Thymeleaf & portfolio.owner.* metadata
│       ├── static/                         # Mirror of static assets for Spring Boot runtime
│       └── templates/index.html            # Thymeleaf view template
├── .env.example                            # Environment variable template for Resend
├── pom.xml                                 # Maven build configuration
└── vercel.json                             # Output directory, inline PDF headers & cache policies
```

## Configuration & Environment

Create `.env.local` (or set variables in Vercel Project Settings) for the serverless contact endpoint:

| Variable | Default | Description |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | *(required for relay)* | Resend API key used by `api/contact.mjs`. Returns `503` if unset. |
| `CONTACT_TO_EMAIL` | `amsyarirfan2005@gmail.com` | Destination inbox for contact submissions. |
| `CONTACT_FROM_EMAIL` | `MECHAA Portfolio <onboarding@resend.dev>` | Verified sender identity passed to Resend. |

HTTP response headers in `vercel.json` serve `/docs/*.pdf` inline, cache `/audio/*` immutably for one year, apply `stale-while-revalidate` to `/images/*`, and enforce `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.

## Getting Started

### Option 1: Vercel CLI (Static Site + Contact API)
```bash
cp .env.example .env.local
# Add your RESEND_API_KEY in .env.local
vercel dev
```

### Option 2: Spring Boot MVC (Java 17 + Maven)
```bash
mvn spring-boot:run
```
Open [http://localhost:8080](http://localhost:8080). You can also import `pom.xml` in Eclipse, STS, or IntelliJ IDEA as an Existing Maven Project and run `com.portfolio.PortfolioApplication`.

## Customization

- **Owner Metadata (Spring MVC):** Edit `portfolio.brand.name` and `portfolio.owner.*` in `src/main/resources/application.properties`.
- **Content & Projects:** Update `src/main/java/com/portfolio/service/PortfolioService.java` for the Spring MVC build and `public/index.html` / `public/js/netflix-app.js` for the Vercel static site.

## Author

- **Muhamad Amsyar Irfan Bin Mohd Azmi**
- GitHub: [@M-MECH4](https://github.com/M-MECH4)
- LinkedIn: [linkedin.com/in/mechaa](https://linkedin.com/in/mechaa)
- Email: `amsyarirfan2005@gmail.com`
