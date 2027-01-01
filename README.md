#  PhysiCore

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:FF4B4B,25:FFB000,50:FFE600,75:36C978,100:397BFF&height=190&section=header&text=PhysiCore&fontSize=65&fontColor=171717&fontAlignY=45&desc=Physics%20problems.%20Mathematical%20precision.%20Visual%20understanding.&descSize=15&descAlignY=68" width="100%" alt="PhysiCore colourful banner"/>

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Tesseract.js](https://img.shields.io/badge/OCR-Tesseract.js-green?style=for-the-badge)](https://tesseract.projectnaptha.com/)

**An open-source computational physics problem-solving platform.**

[Features](#-features) · [Architecture](#-system-architecture) · [Installation](#-getting-started) · [Roadmap](#-roadmap) · [Contributing](#-contributing)

</div>

---

## 🔬 About PhysiCore

PhysiCore is an open-source physics problem-solving platform that combines mathematical algorithms, computational methods, OCR-based text extraction, and interactive visualizations to help students understand physics.

Unlike conventional AI-powered solvers, PhysiCore is designed to perform its core physics calculations using **deterministic mathematical algorithms rather than Large Language Models (LLMs).**

Our objective is simple:

> Make complicated physics problems easier to solve, understand, and visualize.

---

## ✨ Features

<table>
<tr>
<td width="50%" align="center">

### ✍️ Typed Questions

Enter physics problems directly and get computationally generated results.

</td>
<td width="50%" align="center">

### 📷 Image-Based Input

Upload a photograph of a physics question and extract its text using OCR.

</td>
</tr>
<tr>
<td width="50%" align="center">

### 🧮 Mathematical Solver

Use mathematical equations and computational algorithms to solve supported problems.

</td>
<td width="50%" align="center">

### 📊 Graphical Visualization

Represent calculated physics data using graphs and trajectory plots.

</td>
</tr>
<tr>
<td width="50%" align="center">

### 🚀 Interactive Simulation

Explore physical motion through simulation and visual representations.

</td>
<td width="50%" align="center">

### 🧩 Modular Architecture

Separate frontend, OCR, physics computation, and visualization modules.

</td>
</tr>
</table>

> **Current scope:** The initial prototype focuses on projectile motion. Additional topics and advanced recognition capabilities are part of the development roadmap.

---

## ⚡ How PhysiCore Works

```mermaid
flowchart TD
    A[Physics Question] --> B[Input Selection]
    B --> C[Typed Input]
    B --> D[Image Upload]
    D --> E[OCR Processing]
    E --> F[OCR Review]
    C --> G[Problem Interpretation]
    F --> G
    G --> H[Physics Solver]
    H --> I[Mathematical Computation]
    I --> J[Structured Results]
    J --> K[Graphs and Simulation]
```

### The computational pipeline

| Stage | Responsibility |
|---|---|
| 01 · Input | Accept typed questions or uploaded images |
| 02 · OCR | Extract readable text from images |
| 03 · Interpretation | Identify supported topics and numerical parameters |
| 04 · Computation | Apply mathematical equations |
| 05 · Results | Generate structured numerical outputs |
| 06 · Visualization | Display graphs and simulation data |

---

## 🏗️ System Architecture

PhysiCore follows a modular architecture to keep the user interface, physics calculations, OCR processing, and visualization logic independent.

```mermaid
flowchart TB
    UI[User Interface - React and TypeScript] --> IN[Input Components]
    UI --> OCR[OCR Module]
    IN --> PI[Problem Interpretation]
    OCR --> REV[OCR Review]
    REV --> PI
    PI --> PE[Physics Engine]
    PE --> VAL[Input Validation]
    PE --> FM[Physics Formulas]
    PE --> CALC[Numerical Calculations]
    VAL --> CALC
    FM --> CALC
    CALC --> RES[Structured Results]
    RES --> SOL[Solution Display]
    RES --> GRAPH[Graph Generation]
    RES --> SIM[Simulation]
```

### Project structure

```text
physicore/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── GraphPanel.tsx
│   │   ├── ImageUploader.tsx
│   │   ├── InputPanel.tsx
│   │   ├── OCRReview.tsx
│   │   ├── SimulationPanel.tsx
│   │   └── SolutionPanel.tsx
│   │
│   ├── ocr/
│   │   ├── imagePreprocessing.ts
│   │   └── textRecognition.ts
│   │
│   ├── physics/
│   │   ├── formulas.ts
│   │   ├── projectileMotion.ts
│   │   ├── solver.ts
│   │   └── validation.ts
│   │
│   ├── types/
│   │   ├── physics.ts
│   │   └── question.ts
│   │
│   ├── visualization/
│   │   ├── graphGenerator.ts
│   │   └── projectileSimulation.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── package.json
├── vite.config.ts
└── README.md
```

---

## 🚀 Physics Showcase: Projectile Motion

The initial implementation focuses on projectile motion.

A projectile launched at an angle follows a parabolic trajectory under ideal conditions.

<div align="center">
  <img
    src="docs/images/projectile-motion.svg"
    width="85%"
    alt="Projectile motion showing launch velocity, angle, maximum height and horizontal range"
  />
</div>

### Example problem

A projectile is launched with an initial velocity of **20 m/s** at an angle of **45°** above the horizontal.

Calculate:

- Time of flight
- Horizontal range
- Maximum height
- Projectile trajectory

### Input parameters

| Parameter | Value |
|---|---:|
| Initial velocity | 20 m/s |
| Launch angle | 45° |
| Initial height | 0 m |
| Gravity | 9.81 m/s² |

### Mathematical model

**Horizontal displacement**

$$
x(t) = u\cos(\theta)t
$$

**Vertical displacement**

$$
y(t) = h + u\sin(\theta)t - \frac{1}{2}gt^2
$$

**Maximum height**

$$
H = h + \frac{u^2\sin^2(\theta)}{2g}
$$

**Time of flight for level-ground launch**

$$
T = \frac{2u\sin(\theta)}{g}
$$

**Horizontal range for level-ground launch**

$$
R = \frac{u^2\sin(2\theta)}{g}
$$

*Assumptions: constant gravitational acceleration, negligible air resistance, and level-ground launch for the final two equations.*

---

## 🛠️ Technology Stack

<div align="center">

| Technology | Application |
|---|---|
| <img src="https://cdn.simpleicons.org/react/61DAFB" width="24" alt="React"/> React | User interface |
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="24" alt="TypeScript"/> TypeScript | Type-safe development |
| <img src="https://cdn.simpleicons.org/vite/646CFF" width="24" alt="Vite"/> Vite | Development and build tooling |
| <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" width="24" alt="Tailwind"/> Tailwind CSS | Styling |
| Tesseract.js | Optical character recognition |
| Math.js | Mathematical computation |
| KaTeX | Equation rendering |
| uPlot | Graph visualization |
| Vitest | Testing |

</div>

---

## 💻 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ApoorvBytes/physicore.git
```

### 2. Navigate into the project

```bash
cd physicore
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Run tests

```bash
npm test
```

### 6. Build the application

```bash
npm run build
```

---

## 🗺️ Roadmap

```mermaid
flowchart LR
    A[1. Core Physics Engine] --> B[2. OCR and Input Processing]
    B --> C[3. Visualizations and Simulation]
    C --> D[4. Additional Physics Topics]
    D --> E[5. ML-Assisted Recognition]
```

| Development Area | Status |
|---|---|
| React + TypeScript foundation | 🟡 In progress |
| Projectile motion solver | 🟡 Initial implementation |
| Typed question input | 🟢 Implemented |
| Image upload | 🟢 Implemented |
| OCR text extraction | 🟡 Initial implementation |
| Editable OCR review | 🟢 Implemented |
| Step-by-step solution interface | 🟡 In development |
| Advanced interactive simulation | 🔵 Planned |
| Advanced graph visualization | 🔵 Planned |
| Additional physics topics | 🔵 Planned |
| Advanced equation recognition | 🔵 Planned |
| ML-assisted problem classification | 🔵 Future scope |

**Legend:** 🟢 Implemented · 🟡 In progress · 🔵 Planned

---

## 👥 Development Team

PhysiCore is being developed collaboratively by a four-member student development team.

<table>
<tr>
<th>Team Member</th>
<th>Responsibility</th>
</tr>
<tr>
<td>Gaurav Kaple</td>
<td>Physics Engine & Mathematical Algorithms</td>
</tr>
<tr>
<td>Apoorv Khobragade</td>
<td>Frontend, Shared Types & Integration</td>
</tr>
<tr>
<td>Sneha Magare</td>
<td>OCR & Image Processing</td>
</tr>
<tr>
<td>Kartikii Gandhkhe</td>
<td>Visualization, Graphs & Simulations</td>
</tr>
</table>

---

## 🤝 Contributing

We welcome contributions, suggestions, and improvements.

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Implement your changes.
4. Test your implementation.

```bash
npm test
npm run build
```

5. Commit your changes.

```bash
git add .
git commit -m "Add: your feature description"
```

6. Push your branch.

```bash
git push origin feature/your-feature-name
```

7. Open a Pull Request.

Please keep contributions modular, document important changes, and coordinate changes to shared interfaces with the relevant team members.

---

## 🎯 Our Vision

We want to make computational physics accessible through reliable mathematical algorithms, understandable solutions, and interactive scientific visualizations.

PhysiCore is being built around a simple principle:

**Don't just calculate the answer. Understand the physics behind it.**

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:FF4B4B,25:FFB000,50:FFE600,75:36C978,100:397BFF&height=120&section=footer" width="100%" alt="Colourful PhysiCore footer"/>

###  PhysiCore

**Understand the physics. See the mathematics. Explore the motion.**

Made with curiosity and mathematics.

</div>