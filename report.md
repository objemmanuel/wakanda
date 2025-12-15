# Project Title: Interactive Cinematic Web Experience (Sprite Zero Sugar® Hall of Zero Limits)

## Live Deployment

The project is currently hosted live at the following address.

**[INSERT YOUR LIVE DEPLOYMENT URL HERE]**

## Overview

This project is a highly advanced **Single-Page Application (SPA)** built on **React and Vite**, designed to deliver an immersive and cinematic digital experience. The core design philosophy centers on maximizing performance through custom, hardware-acceleraccelerated visual effects, including sophisticated parallax, scroll-to-zoom, and procedural particle systems, all without relying on heavy third-party 3D frameworks.

The application utilizes a custom, state-driven scene management system—centralized in `welcome.jsx`—for seamless, controlled transitions between full-screen scenes (`FirstScene`, `Origin`, `Sprite`, `Gift`). This approach grants pixel-perfect control over the flow and minimizes overhead typically associated with standard client-side routing.

## 🚀 Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Development Tooling** | **Vite** | Next-generation frontend tooling for a blazing fast development server and optimized production bundles. |
| **Frontend Framework** | **React** | The core library for building a modular, component-based user interface. |
| **Styling** | **Tailwind CSS** | A utility-first CSS framework for rapid, responsive, and highly maintainable styling. |
| **State Management** | **React Hooks** | Used extensively for local component logic, managing side effects, custom event handlers (mouse/scroll), and declarative UI updates. |
| **Visual Rendering** | **CSS3, SVG, & Keyframes** | Leveraged for high-performance visual effects, custom loading animations, geometric design elements, and complex, GPU-accelerated UI animations. |

## ✨ Key Features & Interactions

The user experience is defined by these core interactive and architectural components:

1.  **Custom Cinematic Flow:** The application progresses from a loading phase (`App.jsx`) to a controlled, interactive entry point (`EntrancePage.jsx`), which includes a **scale-out/zoom transition** controlled by the `handleZoomOutComplete` function.
2.  **State-Driven Scene Switching:** The `welcome.jsx` component acts as the definitive scene manager, controlling the **full-page, sequential navigation** between `FirstScene`, `Origin`, `Sprite`, and `Gift` components via a central `currentPage` state.
3.  **Dynamic Visual Depth (`origin.jsx`):**
    * **Mouse Parallax:** Background layers move subtly in response to mouse position, defined by `PARALLAX_STRENGTH_X` and `PARALLAX_STRENGTH_Y` constants, giving the scene depth.
    * **Scroll-to-Zoom:** The user can zoom into or out of the scene using the scroll wheel, governed by `SCROLL_ZOOM_MAX` and `SCROLL_ZOOM_MIN` constants.
4.  **Modular Overlays:** The core scene components (`origin.jsx`) feature dedicated overlay components:
    * **`HallOfZeroLimitsMenu`:** A full-screen menu overlay that allows users to navigate between main scenes (`onNavigate`).
    * **`VideoHexagonOverlay`:** A modal component used to display cinematic videos and associated personnel information (`title`, `tagline`, `name`).
5.  **Procedural Particle Systems:** Highly efficient ambient effects, such as the `particleFall` and `particleTwinkle` animations, are managed entirely with custom CSS `@keyframes` defined within the component files, ensuring smooth, non-blocking performance.

## 🛠️ Architectural Deep Dive

### 1. High-Performance Visuals

The smooth, high-frame-rate interaction is achieved by mapping user inputs (mouse position, scroll delta) directly to CSS **`transform`** properties (`translate` and `scale`). This leverages the GPU (hardware acceleration) for rendering, minimizing load on the main thread and preventing UI jank.

### 2. Custom Menu and Modal System

Instead of a monolithic layout, the menu and video pop-up are treated as high-Z-index overlays (e.g., `z-[1000]`) managed via simple boolean state (`isMenuOpen`, `isPopupOpen`) within their parent scene components. This simplifies state flow and ensures the overlays are properly stacked above all other interactive elements.

## 📂 Project File Structure (Core Components)

| File | Role | Description |
| :--- | :--- | :--- |
| `main.jsx` | Entry Point | Vite/React entry file. Renders the main `App` component. |
| `App.jsx` | Root & Pre-Loader | Manages the initial loading animation and application readiness. |
| `EntrancePage.jsx` | Cinematic Gateway | The first interactive page. Contains the `EnterButton` and manages the zoom-out transition that triggers the view switch to `welcome.jsx` via `handleZoomOutComplete`. |
| `welcome.jsx` | **Scene Manager** | The parent component for all core content. Manages the global `currentPage` state and conditionally renders the active sequential scene. |
| `FirstScene.jsx` | Scene 1 | The initial content screen after the entrance. |
| `origin.jsx` | Scene 2 | A complex interactive scene featuring parallax, scroll-zoom, and the `VideoHexagonOverlay` functionality. |
| `sprite.jsx` | Scene 3 | A distinct, full-screen interactive scene. |
| `gift.jsx` | Scene 4 | The final component in the sequential flow. |
| `src/assets/*` | Assets | Directory for images, fonts, and other static resources (e.g., `origin.png`, `menu.png`). |

## ⚙️ Installation and Setup

### Prerequisites

* Node.js (LTS recommended)
* npm or yarn

### Installation Steps

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/obox-systems/test_task_frontend_interactive_dev_emmanuel_obiajulu.git
    cd test_task_frontend_interactive_dev_emmanuel_obiajulu
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the application (Development Mode):**
    This command uses **Vite** to start the local development server.
    ```bash
    npm run dev
    # or
    yarn dev
    ```

4.  **Build for Production:**
    ```bash
    npm run build
    # or
    yarn build
    ```
The production-ready static files will be output to the `dist` directory.