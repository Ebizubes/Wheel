# PROMPT: Multi-Wheel Probability Picker App

You are an expert Frontend Developer tasked with building a "Multi-Wheel Picker" application. This app allows users to create custom spinner wheels with weighted probabilities and run them individually or simultaneously.

## 1. Project Setup & Tech Stack
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion (crucial for smooth spinning physics)
- **Icons**: Lucide React
- **Language**: TypeScript

## 2. Core Features & Requirements

### A. Wheel Management
- **Multiple Wheels**: Users can add an arbitrary number of independent wheels to the dashboard.
- **Wheel CRUD**: Create, Read (view), Update (edit settings), Delete wheels.
- **Responsive Layout**: Wheels should be arranged in a responsive grid (1 col mobile, 2-3 cols desktop).

### B. Wheel Configuration (Per Wheel)
- **Entries/Segments**:
  - Add multiple entries.
  - **Text**: Label for the segment.
  - **Weight**: A numeric value determining the probability size (e.g., an item with weight 10 is 10x more likely to hit than weight 1).
  - **Color**: Automatically assigned distinct colors, but editable if possible.
- **Visuals**: The wheel segments must visually represent their weight percentages (larger arc = higher weight).

### C. Execution & Interactions
- **Spin Individual**: Each wheel has its own "Spin" button.
- **Spin All**: A global "Spin All" button triggers all wheels simultaneously.
- **Animation**:
  - Smooth ease-out rotation.
  - Random duration/rotations to ensure fairness.
  - Confetti or visual highlight when a wheel stops on a winner.
- **Result Display**: Clearly show the winning entry text after the spin completes.

## 3. Data Structure Proposal
Use a robust state management approach (e.g., React State or Zustand).

```typescript
type Segment = {
  id: string;
  label: string;
  weight: number;
  color: string;
};

type Wheel = {
  id: string;
  title: string;
  segments: Segment[];
  isSpinning: boolean;
  winner: Segment | null; // The result of the last spin
};
```

## 4. Implementation Plan
1.  **Scaffold**: Setup Vite + Tailwind.
2.  **Wheel Component**: Create a component that draws the wheel (using SVG for crisp rendering of arcs based on weights).
    - Calculate arc angles: `(weight / totalWeight) * 360`.
3.  **Animation Logic**: detailed implementation of the spin mechanics (calculating end rotation based on a random winner).
4.  **Dashboard**: Grid layout managing the list of configurations.
5.  **Controls**:
    - Input fields for "Label" and "Weight".
    - "Add Wheel" button.
    - Global "Spin All" button in a sticky header or prominent location.

## 5. Design Guidelines
- **Modern & Clean**: Use a clean aesthetic with vibrant colors for the wheels.
- **Interactivity**: Hover effects on buttons, smooth transitions for adding/removing items.
- **Accessibility**: Ensure buttons have aria-labels and contrast is sufficient.

**Objective**: Please implement the full application in the current directory. Start by initializing the project if not present, then build the components and logic.
