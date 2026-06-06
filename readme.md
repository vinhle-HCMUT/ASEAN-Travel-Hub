# 🌏 ASEAN Travel Hub

ASEAN Travel Hub is a full-stack web and mobile application designed to streamline regional travel planning, itinerary management, and travel logistics across ASEAN destinations. The platform bridges interactive front-end user workflows with a robust relational database and comprehensive automated testing.

## 🚀 Features

- **Dynamic Itinerary Planning:** Allows users to explore and create customized travel paths across ASEAN countries.
- **Responsive User Interfaces:** Fully optimized layout web views for seamless exploration.
- **Secure Backend API & Storage:** Efficient data handling for user records, trip states, and media metadata.
- **Automated Test Coverage:** Embedded unit testing pipelines ensuring structural integrity across functional modules.

## 🛠️ Tech Stack

- **Frontend:** ReactJS, Tailwind CSS
- **Mobile Application:** Flutter
- **Backend / API Layer:** PHP (MVC Architecture)
- **Database:** MySQL
- **Testing Framework:** Vitest

## 📂 Project Structure

```text
lessonProject/
├── src/                  # Core application source code
│   ├── api.js            # API transaction and endpoint logic
│   └── utils.js          # Core helper utilities
├── test/                 # Automated test suites
│   ├── api.test.js       # Unit tests for API routing and responses
│   └── utils.test.js     # Unit tests for data structures and utilities
├── package.json          # Package dependencies and project scripts
└── .gitignore            # Git exclusion manifest
```
## ⚙️ Getting Started

Follow these instructions to set up the project development environment on your local machine.

### 📋 Prerequisites

Before installing the project, ensure you have the following software configured:

* **Node.js:** Version 16.x or higher installed. Check your version using:
```bash
  node -v
```
XAMPP Stack: Installed locally to manage the Apache server and MySQL database workflows.

Git: Installed for version control operations.
### 🚀 Installation & Local Setup

#### 1. Clone the Repository
For a standard full-stack setup integration with XAMPP, clone this repository directly into your local machine's deployment directory (e.g., `xampp/htdocs/`):
```bash
git clone [https://github.com/vinhle-HCMUT/ASEAN-Travel-Hub.git](https://github.com/vinhle-HCMUT/ASEAN-Travel-Hub.git)
cd ASEAN-Travel-Hub
```
#### 2. Install Package Dependencies
Navigate to the project root and install the required Node.js packages for the frontend UI layer:
```
npm install
```
#### 3. Database Initialization
1. Launch the XAMPP Control Panel and start both Apache and MySQL services.

2. Open your web browser and navigate to http://localhost/phpmyadmin/.

3. Create a new relational database named asean_travel_hub.

4. Locate the project's database schema file (usually an .sql file in your repository) and use the Import tab in phpMyAdmin to load the structural database tables.

5. Ensure your backend PHP configuration files accurately point to your local MySQL connection credentials.

#### 4. Spin Up the Development Server
Execute the following script to run the local front-end application instance:
```
npm run dev
```
Once initialized, open the local URL provided in your terminal (typically http://localhost:5173/) to interact with the web interface.

#### 5.Running Tests
The platform features automated unit test suites configured via Vitest to monitor core utility modules and backend API transaction logic.

To trigger the test execution runner and verify code reliability, run:
```
npm run test
```
