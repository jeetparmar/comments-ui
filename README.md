# 💎 Premium Comments UI

A modern, high-density, and fully responsive comments interface built with **React**, **Redux Toolkit Query (RTK Query)**, **Framer Motion**, and **Lucide Icons**.

## ✨ Key Features

-   **🎨 Glassmorphism Design**: Elegant, semi-transparent UI with blurred backgrounds and vibrant gradients.
-   **🌗 Dark Mode**: Full system-aware dark mode with a manual toggle for a customized viewing experience.
-   **📏 Ultra-Density Layout**: Optimized for professional dashboards with minimal vertical whitespace and compact elements.
-   **📱 Fully Responsive**: Adaptive design that scales perfectly from large desktops to small smartphone screens.
-   **🔍 Advanced Search**:
    -   **Global Search**: Filter the entire activity feed by keyword.
    -   **Nested Search**: Search within specific comment threads using both `parentId` and `text` filters.
    -   **Instant Clear**: Convenient "X" buttons to reset search filters instantly.
-   **🪄 Magic Text Generation**: Intelligent comment templates to help users post engaging content faster.
-   **⚡ Real-time Updates**: Powered by RTK Query for efficient data fetching, caching, and optimistic UI updates.
-   **🎭 Smooth Animations**: Built with Framer Motion for graceful layout transitions and micro-interactions.

## 🛠 Tech Stack

-   **Frontend**: React (Vite)
-   **State Management**: Redux Toolkit Query
-   **Icons**: Lucide React
-   **Animations**: Framer Motion
-   **Styling**: Vanilla CSS (CSS Variables, Flexbox, Grid)

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn

### Backend Setup

This UI requires the [Comments API](https://github.com/jeetparmar/comments-api) to be running.
1. Clone the backend repository.
2. Follow its instructions to start the server (typically on `http://localhost:8080`).

### Frontend Installation

1. Clone this repository:
    ```bash
    git clone [repository-url]
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Start the development server:
    ```bash
    npm run dev
    ```

### Building for Production

To create a production-ready bundle:
```bash
npm run build
```

## 📐 Project Structure

-   `src/api/`: RTK Query API slices and endpoint definitions.
-   `src/App.tsx`: Main application logic and component structure.
-   `src/App.css`: Custom design system, variables, and responsive styles.
-   `brain/`: Documentation artifacts and implementation walk-throughs.

---
Built with ❤️ by Antigravity.
