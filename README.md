# Portfolio - Johan Priso

Welcome to my interactive portfolio, designed to mimic a macOS desktop experience directly in the browser.

![Portfolio Preview](./public/images/johan.jpg)

## 🚀 Technologies

This project is built with a modern stack focusing on performance and interactivity:

*   **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **Language**: JavaScript / TypeScript
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Custom CSS
*   **Animations**: [GSAP](https://gsap.com/) (GreenSock Animation Platform)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Internationalization**: [i18next](https://www.i18next.com/)

## ✨ Key Features

*   **MacOS-like Interface**:
    *   **Dock**: Animated dock with magnifying effect on hover.
    *   **Spotlight Search**: Quick search (`Cmd+K` / `Ctrl+K`) to navigate projects and apps.
    *   **Window Management**: Draggable, minimizing, and maximizing windows.
*   **Interactive Apps**:
    *   **Finder**: Navigate through project files and personal info.
    *   **Safari**: "Tech Watch" with curated resources.
    *   **Terminal**: Displaying tech stack with a CLI feel.
    *   **Photos**: Gallery with categorization.
    *   **Trash**: A "Fun Zone" with jokes and facts.
*   **Internationalization (i18n)**:
    *   Full English/French translation support.
    *   Language toggle in the top navigation bar.
    *   Dynamic content translation (titles, descriptions, search data, dock tooltips).
    *   Persistent language preference detection.

## 🌍 Internationalization (i18n) setup

Usage of `i18next` allows seamless switching between English (`en`) and French (`fr`).

-   **Locales**: Translation files are located in `src/locales/`.
-   **Dynamic Data**: Project descriptions and other data-driven texts use Translation Keys (`nameKey`, `descriptionKey`) in `src/constants/index.js` to support switching.
-   **Animation**: The `Welcome` component includes GSAP animations that reactively replay when the language changes.

## 🛠️ Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone https://github.com/johanPrise/my-portfolio.git
    cd my-portfolio
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run locally**
    ```bash
    npm run dev
    ```

4.  **Build for production**
    ```bash
    npm run build
    ```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
