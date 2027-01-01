# PhysiCore

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:FF4B4B,25:FFB000,50:FFE600,75:36C978,100:397BFF&height=190&section=header&text=PhysiCore&fontSize=65&fontColor=171717&fontAlignY=45&desc=Physics%20problems.%20Mathematical%20precision.%20Visual%20understanding.&descSize=15&descAlignY=68" width="100%" alt="PhysiCore - Physics problems, mathematical precision, and visual understanding"/>

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Tesseract.js](https://img.shields.io/badge/OCR-Tesseract.js-5A5A5A?style=for-the-badge)](https://tesseract.projectnaptha.com/)

**A deterministic, modular application for solving and visualizing introductory physics problems.**

[Features](#key-features) · [Architecture](#system-architecture) · [Getting Started](#installation-and-setup) · [Roadmap](#development-roadmap) · [Contributing](#contributing)

</div>

---

## Introduction

PhysiCore is an open-source physics problem-solving application built with React, TypeScript, and Vite. It combines a typed question workspace with image upload and English OCR text extraction.

The project separates user input, OCR processing, physics interpretation, calculation, and presentation. Core calculations are deterministic; PhysiCore does not use a language model or generative AI API for its physics reasoning.

The current implementation is foundation code for projectile motion. It calculates flight time, horizontal range, maximum height, and trajectory points from structured numeric input.

## Key Features

| Feature | Current implementation |
|---|---|
| Typed physics input | A React text input sends text into the shared physics solver. |
| Image input | File upload accepts an image and sends it to the OCR module. |
| OCR extraction | Tesseract.js recognizes English text and reports progress. |
| Editable OCR | Recognized text can be reviewed or corrected before solving. |
| Projectile-motion solver | Calculates trajectory values for an initial speed, angle, height, and gravity. |
| Input validation | Checks numeric values, launch angles, initial velocity, and gravity. |
| Solution display | Displays the original problem and structured calculation output. |
| Trajectory preview | Displays prepared trajectory points and summary simulation values. |

Additional topics, complete step-by-step explanations, and advanced graph rendering remain future work.

## Projectile Illustration

The repository includes a local projectile-motion diagram:

<div align="center">
  <img src="docs/images/projectile-motion.svg" width="75%" alt="Projectile motion diagram showing the launch point, trajectory, initial velocity vector, launch angle, maximum height and horizontal range"/>
</div>

The illustration is an explanatory asset for the README. It is separate from the application's runtime rendering.

## How PhysiCore Works

```mermaid
flowchart TD
    A[Physics question] --> B[Input selection]
    B --> C[Typed question]
    B --> D[Image upload]
    D --> E[Image preprocessing placeholder]
    E --> F[English OCR extraction]
    F --> G[OCR review and editing]
    C --> H[Problem interpretation]
    G --> H
    H --> I[Physics solver]
    I --> J[Input validation]
    J --> K[Mathematical computation]
    K --> L[Structured results]
    L --> M[Solution display]
    L --> N[Trajectory summary]
    L --> O[Graph and simulation data]
```

| Stage | Responsibility |
|---|---|
| Input | Accept typed text or an uploaded image |
| OCR | Pass the image to Tesseract.js and return English text |
| Review | Allow OCR text to be edited before solving |
| Interpretation | Identify projectile-motion keywords and numeric parameters |
| Calculation | Validate input and calculate projectile-motion values |
| Results | Return typed structured data for the interface |

## System Architecture

```mermaid
flowchart TB
    UI[React and TypeScript interface] --> IC[Input components]
    UI --> OCR[OCR module]
    IC --> PI[Problem interpretation]
    OCR --> OCRR[OCR review]
    OCRR --> PI
    PI --> PE[Physics engine]
    PE --> VAL[Input validation]
    PE --> FM[Physics formulas]
    PE --> CALC[Numerical calculations]
    VAL --> CALC
    FM --> CALC
    CALC --> RES[Structured results]
    RES --> SOL[Solution display]
    RES --> GP[Graph panel]
    RES --> SP[Simulation panel]
```

The architecture follows the implemented source layout:

```text
physicore/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   │   ├── GraphPanel.tsx
│   │   ├── ImageUploader.tsx
│   │   ├── InputPanel.tsx
│   │   ├── OCRReview.tsx
│   │   ├── SimulationPanel.tsx
│   │   └── SolutionPanel.tsx
│   ├── ocr/
│   │   ├── imagePreprocessing.ts
│   │   └── textRecognition.ts
│   ├── physics/
│   │   ├── formulas.ts
│   │   ├── projectileMotion.ts
│   │   ├── solver.ts
│   │   └── validation.ts
│   ├── visualization/
│   │   ├── graphGenerator.ts
│   │   └── projectileSimulation.ts
│   ├── types/
│   │   ├── physics.ts
│   │   └── question.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tests/
│   ├── ocr.test.ts
│   ├── projectileMotion.test.ts
│   └── validation.test.ts
├── docs/
│   ├── architecture.md
│   ├── formulas.md
│   ├── project-overview.md
│   └── images/
│       └── projectile-motion.svg
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── LICENSE
└── README.md
```

## Technology Stack

| Technology | Role |
|---|---|
| React | Component-based user interface |
| TypeScript | Shared types and application logic |
| Vite | Development server and production builds |
| Tailwind CSS | Utility CSS setup |
| Tesseract.js | English OCR text extraction |
| Math.js | Mathematical utility dependency |
| KaTeX | Equation stylesheet integration |
| uPlot | Graph dependency reserved for visualization work |
| Vitest | Unit and service tests |

## Physics Engine Overview

Projectile motion is the only physics topic supported by the initial solver. The engine uses deterministic equations and returns:

- Flight time
- Horizontal range
- Maximum height
- A 51-point trajectory sample

The parser recognizes text containing projectile, trajectory, launched, thrown, or range. Initial velocity and launch angle must appear in a format the parser can read. An initial height can also be included.

The image preprocessing module is currently a transparent placeholder: it returns the supplied image unchanged until image enhancement is implemented.

## Projectile Motion

For initial speed \(u\), launch angle \(\theta\), initial height \(h\), and gravitational acceleration \(g\):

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

These formulas assume constant gravity and negligible air resistance. The time-of-flight and range equations apply to level-ground launch.

### Example input

```text
A projectile is launched at 20 m/s at an angle of 45 degrees.
```

At ground level and \(g = 9.81\,\text{m/s}^2\), the current solver produces approximately:

| Result | Approximate value |
|---|---:|
| Flight time | 2.88 s |
| Horizontal range | 40.77 m |
| Maximum height | 10.19 m |

These values are derived from the implementation and are suitable for validating the projectile-motion module.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- PowerShell on Windows

### Clone the repository

```powershell
git clone https://github.com/ApoorvBytes/physicore.git
cd physicore
```

### Install dependencies

```powershell
npm install
```

## How to Run the Application

```powershell
npm run dev
```

Vite prints the local development URL in the terminal. Stop the server with `Ctrl+C`.

## Usage

### Typed question

1. Enter a projectile problem in the typed-question panel.
2. Include an initial speed and launch angle.
3. Optionally include an initial height.
4. Submit the question to run the shared solver.

Example:

```text
A projectile is launched at 20 m/s at an angle of 45 degrees.
```

### Image question

1. Upload an image from the image panel.
2. Wait for Tesseract.js to extract English text.
3. Review and edit the OCR result.
4. Submit the reviewed text through the OCR review panel.

OCR and typed input reach the same physics interpretation stage.

## Testing

Run the configured Vitest suite:

```powershell
npm test
```

Run the Vite TypeScript production build:

```powershell
npm run build
```

The test suite currently covers projectile calculations, validation, and OCR service behavior.

## Development Roadmap

```mermaid
flowchart LR
    A[1. Core Physics Engine] --> B[2. OCR and Input Processing]
    B --> C[3. Visualizations and Simulation]
    C --> D[4. Additional Physics Topics]
    D --> E[5. ML-Assisted Recognition]
```

| Development area | Status |
|---|---|
| React and TypeScript foundation | In progress |
| Projectile-motion solver | Initial implementation |
| Typed question input | Implemented |
| Image upload | Implemented |
| English OCR text extraction | Initial implementation |
| Editable OCR review | Implemented |
| Image preprocessing | Planned |
| Solution display | Initial implementation |
| Trajectory point preview | Initial implementation |
| Advanced uPlot graph rendering | Planned |
| Advanced interactive simulation | Planned |
| Additional physics topics | Planned |
| Advanced equation recognition | Planned |
| ML-assisted problem classification | Future scope |

## Team Contributions

PhysiCore is developed by a four-member student team.

| Team member | Responsibility |
|---|---|
| Gaurav Kaple | Physics engine and mathematical algorithms |
| Apoorv Khobragade | Frontend, shared types, and integration |
| Sneha Magare | OCR and image processing |
| Kartikii Gandhkhe | Visualization, graphs, and simulations |

## Contributing

Contributions should keep the existing separation between UI, OCR, physics, types, and visualization modules.

1. Fork the repository.
2. Create a focused feature branch.

```powershell
git checkout -b feature/your-feature-name
```

3. Make the implementation change.
4. Run tests and the production build.

```powershell
npm test
npm run build
```

5. Commit and push the branch.
6. Open a pull request that documents the behavior and tests changed.

Please coordinate shared interface or type changes with the relevant team members.

## License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:FF4B4B,25:FFB000,50:FFE600,75:36C978,100:397BFF&height=120&section=footer&text=PhysiCore&fontSize=42&fontColor=171717&fontAlignY=48" width="100%" alt="PhysiCore footer"/>

**Understand the physics. See the mathematics. Explore the motion.**

Made with curiosity and mathematics.

</div>