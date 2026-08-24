# Real-Time Collaborative Code Editor

A real-time, collaborative web-based code editor that allows multiple users to write HTML, CSS, and JavaScript simultaneously, with a live preview of the output. 

**Created by:** Swastik Infotech  
**Project Duration:** 3 Months

## Project Structure

The project is divided into two main parts: a `client` built with React and Vite, and a `server` built with Node.js and Hocuspocus for real-time WebSocket synchronization.

### `/client` (Frontend)
The frontend is a React application that provides the user interface for coding and previewing.

* **`src/App.jsx`**: The main entry point of the application. It establishes the WebSocket connection to the server using Yjs and Hocuspocus, manages the shared state (`html`, `css`, `js`), and renders the editor panels and live preview.
* **`src/App.css`**: Contains the styling for the application layout. It implements a clean, light theme with a flexbox layout that ensures the editor panels stay organized and scroll properly.
* **`src/index.css`**: Contains global CSS resets and font imports.
* **`src/components/Editor.jsx`**: A reusable component that wraps `@uiw/react-codemirror`. It handles real-time collaboration by connecting CodeMirror to the shared Yjs document via `y-codemirror.next`.
* **`src/components/Preview.jsx`**: A component that takes the HTML, CSS, and JS strings and renders them inside an isolated `<iframe>`. It uses a 250ms debounce to ensure smooth typing performance.

### `/server` (Backend)
The backend is a lightweight Node.js server that handles WebSocket connections and document synchronization.

* **`index.js`**: Initializes a `@hocuspocus/server` instance listening on port `5005`. It serves as the central hub for syncing Yjs document changes between all connected clients in a specific room.
* **`package.json`**: Defines the server dependencies, primarily `@hocuspocus/server`, `yjs`, and `ws`.

## Technologies Used
* **Frontend:** React, Vite, CodeMirror 6, Lucide React (Icons)
* **Collaboration Engine:** Yjs, y-codemirror.next
* **Backend:** Node.js, Hocuspocus Server
* **Styling:** Vanilla CSS

## How to Run

1. **Start the Server:**
   ```bash
   cd server
   npm install
   npm start
   ```
   *The WebSocket server will start on port 5005.*

2. **Start the Client:**
   ```bash
   cd client
   npm install
   npm run dev
   ```
   *The React app will open in your browser, connecting automatically to the local server.*
