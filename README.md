# Kamus Serumpun — Interactive Nusantara Language Dictionary

**Kamus Serumpun** is an interactive linguistic exploration platform designed to compare the vocabulary of languages spoken across the Nusantara region.

Inspired by the concept of a picture dictionary, the platform allows users to select and compare up to three languages simultaneously, exploring both linguistic similarities and differences across the region.

Beyond standardized languages, Kamus Serumpun also recognizes the diversity within individual languages by incorporating regional dialects and linguistic registers, offering a more nuanced perspective on the linguistic landscape of Nusantara.

**Live Demo:** https://roticanaieater.github.io/kamusserumpun/

**Repository:** https://github.com/roticanaieater/kamusserumpun

[![Status](https://img.shields.io/badge/Status-In%20Development-fde401?style=flat-square&labelColor=1b242d)](https://github.com)
[![Framework](https://img.shields.io/badge/Framework-Laravel-F05340?style=flat-square)](https://laravel.com)
[![Focus](https://img.shields.io/badge/Focus-Nusantara%20Language%20Comparator-323a42?style=flat-square)](#overview)

---

## ✨ Features

### 1. Interactive Language Map
An interactive geographical interface that allows users to explore and select languages based on their distribution across the Nusantara region.

- Select languages directly through the map.
- Explore geographical language distribution.
- Zoom in to examine smaller regions and details.
- Alternative language selection through a searchable dropdown.

### 2. Multi-Language Comparison
Compare up to three selected languages simultaneously to discover similarities and differences in their vocabulary.

### 3. Dialect and Register Selection
Explore linguistic variations within individual languages rather than treating them as entirely uniform.

Examples include:
- Javanese: Ngoko and Krama.
- Sundanese: regional varieties and speech levels.
- Malay: regional dialects across different geographical areas.

### 4. Multiple Vocabulary Display Modes
Users can switch between two presentation styles:

- **Picture Dictionary:** A visual vocabulary experience that associates words with illustrations and images.
- **Comparison Table:** A structured table for examining vocabulary across selected languages.

### 5. Linguistic References and Bibliography
Vocabulary entries are accompanied by references to published linguistic literature and dictionaries. Bibliographical information is provided to support transparency and further exploration.

### 6. Community-Based Language Correction
A reporting interface allows native speakers and visitors to submit corrections, suggest alternative translations, and help improve vocabulary accuracy.

### 7. Multilingual Interface
The interface supports multiple display languages and writing systems, making the platform more accessible to a diverse audience.

### 8. Additional Interface Features
- Light and dark themes.
- Searchable language selection.
- Responsive interface.
- Interactive vocabulary categories.

---

## 💻 Technology Stack

<a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=vscode,html,css,js,svg,tailwind,laravel&theme=dark" />
  </a>

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Custom styling and layout |
| JavaScript | Interactive functionality and application logic |
| JSON | Structured vocabulary and language datasets |
| SVG | Scalable geographical and visual elements |
| Tailwind CSS | Utility-based styling |
| Lucide Icons | Interface iconography |

**Development Environment:** Visual Studio Code

---

## 🛠️ Development Highlights

Kamus Serumpun is developed as a client-side web application using vanilla JavaScript, without relying on a dedicated JavaScript framework.

Some of its technical implementations include:

- **Dynamic Data Management:** Language vocabulary is organized into individual JSON files and loaded according to the user's language selections.
- **Interactive State Management:** JavaScript handles selected languages, dialects, registers, display modes, and vocabulary rendering.
- **Reusable Language Configuration:** A centralized language mapping system manages language names, regional variations, flags, and vocabulary file references.
- **Dynamic Interface Localization:** Interface translations are managed separately from the main application logic.
- **Interactive Visualization:** SVG-based visual elements and JavaScript create an engaging geographical language exploration experience.

---

## 🚀 Installation Guide

To run Kamus Serumpun locally:

**1. Clone the repository**

```bash
git clone https://github.com/roticanaieater/kamusserumpun.git
```

**2. Navigate to the project directory**

```bash
cd kamusserumpun
```

**3. Open the project using Visual Studio Code**

**4. Run through a local development server**

For example, using Python:

```bash
python -m http.server 8000
```

**5. Open the website**

Visit:

```text
http://localhost:8000
```

A local development server is recommended because the application loads vocabulary and interface data from external JSON files.

---

## 📌 Development Status & Roadmap

Kamus Serumpun is an ongoing independent project.

Current development focuses on expanding its linguistic database, improving the comparison experience, and refining the overall interface.

Planned improvements include:

- Expanding vocabulary beyond the initial Swadesh-based collection.
- Increasing the coverage of regional languages and dialects.
- Improving the geographical language map.
- Enhancing the accuracy and documentation of vocabulary sources.
- Further developing community-based corrections and contributions.
- Improving accessibility and mobile responsiveness.

---

## 🌏 Project Vision

Languages are more than just communication tools; they preserve cultural identity, historical connections, and the shared heritage of communities.

Kamus Serumpun aims to make the linguistic diversity of Nusantara more accessible through an interactive platform where users can explore, compare, and appreciate the relationships between languages across the region.

**Discover the words. Explore the differences. Recognize the connections.**
