# Product Management System

A full-stack product management application built with **Spring Boot** and **Angular**. The project demonstrates the development of a RESTful backend integrated with a modern Angular single-page application, following a clean client-server architecture and industry best practices.

## Overview

The application allows users to manage products through a responsive web interface while exposing a secure REST API for product operations. It was developed to showcase full-stack development skills, including backend API design, frontend development, security, and data persistence.

## Features

### Backend
- RESTful API for product management
- CRUD operations (Create, Read, Update, Delete)
- Spring Data JPA for data persistence
- Spring Security with Basic Authentication and role-based access control
- Bean Validation for request validation
- H2 database for development (compatible with MySQL or PostgreSQL)

### Frontend
- Angular standalone components
- Service-based architecture using RxJS
- Product listing, creation, update, and deletion
- Search and filtering functionality
- Responsive interface built with Bootstrap 5
- Reactive state management with Observables

## Technology Stack

| Layer | Technologies |
|--------|--------------|
| Frontend | Angular 21, TypeScript, RxJS, Bootstrap 5 |
| Backend | Java 17, Spring Boot 3, Spring Data JPA, Maven |
| Security | Spring Security |
| Database | H2 Database |

## Project Structure

```
.
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── ...
├── My-Angular-App/
│   ├── src/
│   ├── package.json
│   └── ...
└── README.md
```

## Getting Started

### Backend

```bash
cd backend
mvn spring-boot:run
```

The backend runs on:

```
http://localhost:8084
```

### Frontend

```bash
cd My-Angular-App
npm install
ng serve
```

The frontend runs on:

```
http://localhost:4200
```

## Architecture

The application follows a decoupled client-server architecture.

- Angular consumes the REST API exposed by Spring Boot.
- Spring Boot handles business logic, security, validation, and persistence.
- Spring Data JPA manages database interactions.
- Spring Security protects API endpoints through authentication and authorization.

## Learning Outcomes

This project demonstrates practical experience with:

- REST API development
- Full-stack application architecture
- Angular standalone components
- Spring Boot and Spring Security
- Data persistence using Spring Data JPA
- Client-server communication
- Authentication and authorization
- Clean separation between frontend and backend
