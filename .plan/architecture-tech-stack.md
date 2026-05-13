# Architecture & Tech Stack
*   **Framework**: React (initialized via Vite for speed).
*   **Styling**: Tailwind CSS (perfect for rapidly switching styles and handling dark/light mode natively).
*   **Animations**: Framer Motion (for smooth layout transitions and scroll reveals).
*   **Icons**: Lucide React.

# Implementation Steps

1.  **Project Initialization & Configuration**
    *   Initialize Vite + React project in the current directory.
    *   Install dependencies (Tailwind, Framer Motion, Lucide React).
    *   Configure Tailwind for dark mode toggling via class name.

2.  **Shared Data Layer**
    *   Create a central `data.ts` file containing all your portfolio content (Name, Bio, Skills array, Projects array, Contact links). This ensures all themes render the same data.

3.  **State Management & Controls**
    *   Create a floating control panel component fixed to the bottom or top of the screen.
    *   Implement state for `layout` ('bento', 'minimal', 'terminal') and `colorMode` ('light', 'dark').

4.  **Develop the Three Distinct Layouts**
    *   **Theme 1: Modern Bento Box**
        *   CSS Grid layout.
        *   Cards with subtle borders, rounded corners, and soft hover effects.
    *   **Theme 2: Minimalist & Fluid**
        *   Vertical, spacious flow.
        *   Large, expressive typography.
        *   Framer Motion scroll-linked fade-ins and parallax effects.
    *   **Theme 3: Terminal / IDE**
        *   Monospace font across the board.
        *   "Typing" effects for the intro.
        *   Window-like borders mimicking a code editor or command prompt.

5.  **Refinement & Polish**
    *   Ensure smooth Framer Motion transitions when switching between the three layouts.
    *   Verify responsive design on mobile for all three layouts.
    *   Ensure Light/Dark mode looks great across all three styles.
