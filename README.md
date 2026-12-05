

Online Code Judge Platform

🚀 A LeetCode-inspired full-stack online coding judge platform built with Spring Boot, React.js, and MySQL. The platform provides secure JWT-based authentication, coding problem management, code submission functionality, and support for multiple programming languages through an intuitive dark-themed user interface.

🔗 Repository

GitHub: https://github.com/SiddhantGodse9096/Online-Code-Judge-Platform

📌 Features
Authentication & Security
JWT-based Authentication
Secure User Registration & Login
Spring Security Integration
Stateless Session Management
Protected API Routes
Role-Based Access Control (USER / ADMIN)
Coding Platform
100 Curated Coding Problems
Easy, Medium, and Hard Difficulty Levels
Search and Filter Functionality
Problem Details & Description View
Code Submission Interface
Real-Time Coding Experience
Multi-Language Support

Supports 20 Programming Languages, including:

Java
Python
C++
C
JavaScript
TypeScript
Go
Rust
Kotlin
Swift
PHP
Ruby
Scala
Dart
C#
R
Perl
Lua
Haskell
Bash
User Interface
Modern Dark Theme
Responsive Design
Split-Panel Code Editor
Gradient Animations
Mobile-Friendly Layout
🛠 Tech Stack
Backend
Java
Spring Boot
Spring Security
JWT Authentication
Hibernate / JPA
REST APIs
Frontend
React.js
Axios
CSS3
Responsive UI Design
Database
MySQL
📊 Project Statistics
Metric	ValueCoding Problems	100
Languages Supported	20
REST API Endpoints	8+
Database Tables	3
Authentication	JWT
User Roles	USER / ADMIN
🗄 Database Schema
Users

Stores user account information.

Problems

Stores coding problem details and difficulty levels.

Submissions

Stores user code submissions and submission history.

Relationships
One User → Many Submissions
One Problem → Many Submissions
Foreign Key Constraints Implemented
🔧 REST APIs
Authentication APIs
POST /api/auth/register
POST /api/auth/login
Problem APIs
GET /api/problems
GET /api/problems/{id}
POST /api/problems
PUT /api/problems/{id}
DELETE /api/problems/{id}
Submission APIs
POST /api/submissions
GET /api/submissions/user
📁 Project Structure
Online-Code-Judge-Platform/
│
├── backend/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── model/
│   ├── security/
│   └── config/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│
├── database/
│
└── README.md

🚀 Getting Started
Prerequisites
Java 17+
Node.js 18+
MySQL 8+
Maven
Backend Setup
git clone https://github.com/SiddhantGodse9096/Online-Code-Judge-Platform.git

cd Online-Code-Judge-Platform/backend


Configure MySQL database in:

application.properties


Run the backend:

mvn spring-boot:run


Backend runs on:

http://localhost:8080

Frontend Setup
cd frontend

npm install

npm start


Frontend runs on:

http://localhost:3000

🔐 Security Implementation
JWT Token Authentication
Password Encryption
Protected Endpoints
Spring Security Filters
Role-Based Authorization
Stateless Authentication Architecture
📷 Screenshots

<img width="1797" height="885" alt="image" src="https://github.com/user-attachments/assets/91f2240f-13e1-49cb-a982-cdf1a38211f5" />

🎯 Learning Outcomes

Through this project, I gained hands-on experience in:

Full-Stack Development
REST API Design
Spring Security
JWT Authentication
Database Modeling
React State Management
Secure Client-Server Communication
Role-Based Access Control
Production-Level Application Structure
👨‍💻 Author

Siddhant Godse

GitHub: https://github.com/SiddhantGodse9096
LinkedIn: Add your LinkedIn profile link here
⭐ Future Enhancements
Online Code Execution Engine
Test Case Evaluation System
Contest Module
Leaderboards
User Rankings
Discussion Forum
AI Code Review Suggestions
Docker Deployment
Kubernetes Support
📄 License

This project is developed for educational and portfolio purposes.

⭐ If you found this project useful, consider giving it a star on GitHub!

Built with Spring Boot, React.js, MySQL, and a passion for coding. 🚀
