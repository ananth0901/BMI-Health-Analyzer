# BMI & Health Analyzer – Biology Web Project

A responsive web application that calculates Body Mass Index (BMI) based on user input and displays the corresponding health category with a visually appealing interface.

## Features

- **BMI Calculation** – Computes BMI using the standard formula: `BMI = weight (kg) / height (m)²`
- **Health Categories** – Classifies results into Underweight, Normal, Overweight, or Obese
- **Color-Coded Results** – Each category is visually distinguished with unique colors
- **Unit Toggle** – Switch between centimeters (cm) and meters (m) for height input
- **Input Validation** – Real-time validation with descriptive error messages
- **Visual BMI Scale** – Interactive scale bar with animated pointer indicator
- **Counting Animation** – Smooth animated counter for the BMI value display
- **Reset Functionality** – One-click reset to clear all inputs and results
- **Responsive Design** – Works seamlessly on desktop and mobile devices
- **Modern UI** – Dark glassmorphism theme with animated background elements

## Tech Stack

- **HTML5** – Semantic structure
- **CSS3** – Custom properties, animations, glassmorphism, responsive design
- **Vanilla JavaScript** – DOM manipulation, event handling, animations

## How to Use

1. Enter your **height** (in cm or meters – use the toggle to switch)
2. Enter your **weight** (in kg)
3. Click **Calculate BMI**
4. View your BMI value and health category

## BMI Categories

| Category    | BMI Range   | Color  |
|-------------|-------------|--------|
| Underweight | < 18.5      | Blue   |
| Normal      | 18.5 – 24.9 | Green  |
| Overweight  | 25 – 29.9   | Orange |
| Obese       | 30+         | Red    |

## Sample

**Input:** Height = 170 cm, Weight = 65 kg  
**Output:** BMI = 22.49, Category = Normal

## Project Structure

```
bmi-health-analyzer/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Live Preview

Open `index.html` directly in any modern web browser – no server or build step required.

## License

This project is for academic and educational purposes.
