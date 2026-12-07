
# Rajnandini Naik | Personal Portfolio

A modern, responsive personal portfolio website built with HTML5, CSS3, and Vanilla JavaScript to showcase my professional profile, academic background, work, and achievements.

<p align="center">
  <a href="https://rajnandini-naik.github.io/Portfolio/">
    <strong>🌐 View Live Portfolio</strong>
  </a>
</p>

---

## ✨ Features

- Fully responsive design for mobile, tablet, laptop, and desktop.
- Light and dark themes with a sun/moon toggle.
- Theme preference saved using local storage, with system preference detection.
- Configuration-driven content management using separate JavaScript data files.
- Sections can be enabled or disabled and are automatically hidden when empty.
- Dedicated sections for personal introduction, education, skills, projects, achievements, and contact.
- Interactive, paginated skills carousel with technology logos and responsive slide calculations.
- Project page with category filters, search, sorting, and featured projects.
- Support for multiple categories per project.
- Project details and bullet points displayed by default.
- GitHub and Live Demo buttons displayed only when URLs are available.
- Contact links with copy-to-clipboard functionality.
- Résumé viewing and downloading functionality.
- Smooth navigation, hover effects, lift effects, and glow effects.
- Support for `prefers-reduced-motion`.
- Accessibility features including semantic HTML, keyboard navigation, visible focus states, and accessible labels.

---

## 💻 Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling, layouts, themes, and animations |
| Vanilla JavaScript | Dynamic content and interactive functionality |
| Local Storage | Theme preference persistence |
| GitHub Pages | Website deployment |

**No frameworks, npm packages, dependencies, or build tools required.**

---

## 📁 Project Structure

```text
portfolio/
│
├── index.html
├── projects.html
│
├── assets/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── site-config.js
│   │   ├── projects-data.js
│   │   ├── skills-data.js
│   │   ├── experience-data.js
│   │   ├── education-data.js
│   │   └── main.js
│   │
│   ├── images/
│   │   └── profile.jpg
│   │
│   └── resume/
│       └── Rajnandini_resume.pdf
│
└── README.md
```

---

## 🚀 Getting Started

You can run this portfolio locally without installing any dependencies.

**1. Clone the repository**

```bash
git clone https://github.com/Rajnandini-Naik/Portfolio.git
```

**2. Navigate to the project directory**

```bash
cd Portfolio
```

**3. Run the website**

Simply open `index.html` in your browser.

Alternatively, use Python's built-in local server:

```bash
python -m http.server 8000
```

Visit:

```text
http://localhost:8000
```

---

## ⚙️ Customization

The website uses separate JavaScript files to make content updates simple and organized.

| File | Purpose |
|---|---|
| `site-config.js` | Personal information, contact links, and section visibility |
| `projects-data.js` | Project information, categories, ordering, and featured projects |
| `skills-data.js` | Skills and technology logos |
| `education-data.js` | Educational details |
| `experience-data.js` | Experience information |
| `main.js` | Website functionality and interactions |

### Updating Personal Information
Edit `assets/js/site-config.js` to update personal details, contact information, social links, and section visibility.

### Managing Projects
Edit `assets/js/projects-data.js` to add, hide, reorder, categorize, or update projects.

### Updating Other Content
- Edit `skills-data.js` to update skills.
- Edit `education-data.js` to update education.
- Edit `experience-data.js` to update experience.

### Replacing Profile Photo
Replace the existing image at:

`assets/images/profile.jpg`

### Updating Résumé
Replace the existing PDF at:

`assets/resume/Rajnandini_resume.pdf`

Keep the filenames and paths unchanged to maintain existing functionality.

---

## 🔄 Updating the Live Website

Whenever you make changes to your portfolio locally, you can push those updates to GitHub using **Git Bash**. GitHub Pages will automatically publish the latest changes.

### Step 1: Open Git Bash

Open Git Bash inside your portfolio project folder.

Alternatively, navigate to your project directory:

```bash
cd /path/to/Portfolio
```

### Step 2: Check Changed Files

Check which files have been modified:

```bash
git status
```

### Step 3: Stage Your Changes

Add all modified and new files:

```bash
git add .
```

### Step 4: Commit Your Changes

Save your changes with a meaningful commit message:

```bash
git commit -m "Update portfolio content and design"
```

### Step 5: Push Changes to GitHub

Push your latest changes to the main branch:

```bash
git push origin main
```

### Step 6: Verify Deployment

- Open your GitHub repository and check the latest commit.
- Go to **Actions** to check the GitHub Pages deployment status, if applicable.
- Once deployment is complete, visit your live portfolio.

🌐 **Live Website:** [Rajnandini Naik | Portfolio](https://rajnandini-naik.github.io/Portfolio/)

### Quick Commands

For future updates, you can simply run these commands in Git Bash:

```bash
git add .
git commit -m "Describe your changes"
git push origin main
```

**Note:** Make sure you are working on the correct branch (`main`). GitHub Pages will automatically update your live website after a successful deployment. It may take a few minutes for the changes to appear.

---

## 📬 Contact

**Rajnandini Naik**

- **Email:** [rajnandininaik101@gmail.com](mailto:rajnandininaik101@gmail.com)
- **LinkedIn:** [Connect with me](https://www.linkedin.com/in/rajnandini-naik-12170026b/)
- **Portfolio:** [Visit Website](https://rajnandini-naik.github.io/Portfolio/)

---

## 📄 License

This project is a personal portfolio.

---

<p align="center">
  <strong>Designed & Developed by Rajnandini Naik</strong>
  <br>
  <a href="https://rajnandini-naik.github.io/Portfolio/">View Portfolio ↗</a>
</p>
