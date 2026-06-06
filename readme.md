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