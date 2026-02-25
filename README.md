# CORE Assignment

This project is a React-based frontend application built as part of the CORE selection process. It accurately replicates the given Figma design with pixel-perfect precision and fluid responsiveness.

## 🚀 Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   ```

2. **Navigate into the project directory:**
   ```bash
   cd core-assignment
   ```

3. **Install dependencies:**
   Ensure you have Node.js installed, then run:
   ```bash
   npm install
   ```
   *(Note: This project also uses `lucide-react` for icons).*

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

## 🛠 Tech Stack Used

* **Framework:** React (Vite)
* **Styling:** Vanilla CSS (pure CSS variables, flexbox, and CSS grid) to adhere to "clean code practices" without over-relying on heavy external component libraries.
* **Icons:** `lucide-react` for clean, scalable vector icons mimicking the Figma symbols.
* **Fonts:** `Inter` (Google Fonts) for exact typographic match.

## 💡 Assumptions Made

1. **Dummy Data:** Since there was no API endpoint provided in the assignment description, I created a robust `data.js` array to hold the dummy employee information (names, roles, avatar images via Pravatar, conditional badges, and color-coded status dots).
2. **Icons:** In cases where specific custom SVG paths were shown in Figma (e.g., the complex "admin" arrow tooltip), I manually injected SVG XML or closely matched it with the rich `lucide-react` library.
3. **Responsiveness:** Since the design provided only standard desktop screens, I used responsive best practices to handle screen shrinkage. E.g., The grid smoothly drops from 4 columns to 3, 2, and 1 columns to guarantee a great experience on smaller screens. The sidebar converts to an off-canvas slide-out menu (overlay model) on mobile width.
4. **Views toggles functionality:** Even though only visually shown, buttons for List View and Grid View actually function to swap the layout, while the Org Chart view acts as a placeholder.
5. **Data Limits:** The pagination controls the visual structure but acts statically for the sake of layout simulation rather than executing true data splitting.

## ✅ Implementation Checklist

- [x] Develop the two screens (Grid & List integrated as view toggles on one route).
- [x] Match layout, spacing, fonts, and colors exactly (Pixel-perfect approach).
- [x] Follow clean code practices (Separation of concerns using components: `Sidebar`, `Header`, `MainContent`).
- [x] Ensure desktop and mobile responsiveness.
