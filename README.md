Markdown
# Full-Stack Product Management System
### Spring Boot & Angular 21 Synthesis Project

This project is a comprehensive full-stack application developed as a synthesis of the **Master II-BDCC** module. It demonstrates the integration of a **Spring Boot REST API** with a modern **Angular Single Page Application (SPA)**.

---

## 🛠️ Project Architecture

The application implements a decoupled architecture where the frontend and backend communicate via a RESTful contract:

* **Backend:** Spring Boot (Java), Spring Data JPA, Spring Security.
* **Frontend:** Angular (Standalone Components), TypeScript, RxJS, Bootstrap 5.



---

## 🚀 Key Features

### 🟢 Backend (Spring Boot)
* **RESTful API:** Provides endpoints for CRUD operations (Create, Read, Update, Delete) on product data.
* **Data Persistence:** Uses Spring Data JPA with an H2 in-memory database (easily switchable to MySQL/PostgreSQL).
* **Security:** Basic Authentication and Role-Based Access Control (RBAC) to protect sensitive actions.
* **Validation:** Implementation of JSR-303 Bean Validation for data integrity.

### 🔴 Frontend (Angular)
* **Standalone Architecture:** Leverages the latest Angular features to eliminate the need for `NgModules`.
* **Service-Oriented Design:** Centralized data logic in `ProductService` using **RxJS Observables**.
* **Dynamic UI:** * Search/Filter functionality.
    * Interactive data table with `*ngFor`.
    * Conditional styling using `[ngClass]`.
    * Reactive Event Handling for deletions and selections.

---

## 💻 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Angular 21, TypeScript, Bootstrap 5 |
| **Backend** | Java 17, Spring Boot 3, Maven |
| **Security** | Spring Security |
| **Database** | H2 Database (Dev) |

---

## ⚙️ Installation & Setup

### 1. Backend Setup
1. Open the backend project in your IDE (IntelliJ/Eclipse).
2. Ensure you have Maven installed.
3. Run the application using the `main` method in the Spring Boot Application class.
4. The server starts at `http://localhost:8084`.

### 2. Frontend Setup
1. Navigate to the `My-Angular-App` folder.
2. Install the necessary dependencies:
   ```bash
   npm install
Run the development server:

Bash
ng serve
Open your browser to http://localhost:4200.

📂 Project Structure
Plaintext
├── src/
│   ├── app/
│   │   ├── services/
│   │   │   └── product.service.ts   <-- Data Logic
│   │   ├── app.ts                   <-- Main Component Class
│   │   ├── app.html                 <-- View Template
│   │   └── app.css                  <-- Component Styles
│   ├── main.ts                      <-- App Entry Point
│   └── styles.css                   <-- Global Styles (Bootstrap)
