# Developing Modern Interfaces with React.js
**Student:** Mohamed Rasem Hammami (2104/25)  
**Course:** Advanced Software Engineering  
**Institution:** University of Niš, Faculty of Electronic Engineering

---

## 1. Introduction
This project is a comprehensive tutorial on building dynamic web interfaces using React.js. It focuses on core concepts such as the Virtual DOM, component-based architecture, and state management.

## 2. Technical Concepts Covered
### A. The Virtual DOM
Traditional DOM manipulation is slow. React solves this by using a Virtual DOM, which is a lightweight copy of the real DOM. React compares the two (Diffing) and only updates the necessary parts.

### B. Component-Based Architecture
The application is divided into independent, reusable blocks:
* **Welcome Component:** Manages user greeting and branding.
* **TaskItem Component:** Handles the display and deletion logic for individual tasks.

### C. State and Props
* **State:** Used to store the "Task List" data locally within the component.
* **Props:** Used to pass information (like task details) from the parent component to child components.

## 3. Implementation Details
The project was initialized using `create-react-app`. It implements the following features:
* **Real-time Task Management:** Users can add and delete tasks dynamically.
* **Hooks:** Utilization of `useState` for managing the application's reactivity.

## 4. How to Run the Project
1. Clone the repository: `git clone https://github.com/mohamedRassem/mon-projet-react.git`
2. Install dependencies: `npm install`
3. Start the application: `npm start`

## 5. Conclusion
React.js provides a scalable and high-performance framework for modern web engineering. This tutorial demonstrates its power in managing complex UI states efficiently.