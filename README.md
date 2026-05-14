# Adhyapak Ji (अध्यापक जी)

**A Modern, Multi-Platform School Management Ecosystem for Teachers and Parents.**

Adhyapak Ji is a production-grade educational communication platform designed to bridge the gap between classroom activities and parental involvement. Built with a focus on accessibility, speed, and reliability, it enables teachers to manage daily classroom administrative tasks while providing parents with real-time insights into their child's education.

## 🚀 Key Features

### For Teachers
- **Targeted Notifications**: Send class-wide announcements, specific homework assignments, or individual student alerts with ease.
- **Attendance Management**: Digital attendance tracking with offline support and automated reporting.
- **Multi-Media Communication**: Support for voice notes, image attachments (homework photos, event captures), and file sharing.
- **Holiday & Event Management**: Centralized calendar for managing school schedules and public holidays.
- **Fee Collection Tracking**: Real-time status updates on student fee records.

### For Parents
- **Unified Dashboard**: View multiple children across different classes in a single, intuitive interface.
- **Smart Announcements**: Personalized feed of notifications tailored to their child's class and activities.
- **Attendance History**: Transparent view of student attendance trends and historical data.
- **Interactive Homework**: Access to homework details, including photos of chalkboard assignments and voice instructions.
- **Multilingual Support**: Fully localized in **English**, **Hindi**, and **Punjabi** to ensure no parent is left behind.

## 🛠 Technical Architecture

Adhyapak Ji is architected for scalability and maintainability, moving away from "vibe coding" into a structured, production-ready codebase.

- **Frontend**: Built with **React Native (Expo)** for a cross-platform (iOS/Android/Web) experience.
- **State Management**: Utilizes **Zustand** for centralized, persistent application state, ensuring a predictable data flow across the app.
- **Backend**: **FastAPI** (Python) services for complex business logic, PDF/CSV report generation, and administrative tasks.
- **Database & Auth**: **Supabase** (PostgreSQL) for real-time data synchronization and secure authentication.
- **Localization**: Robust i18n implementation using `i18n-js` with persistent user preferences.

## 📱 Getting Started

### Prerequisites
- Node.js (v18+)
- Expo Go on your mobile device
- Python 3.10+ (for backend services)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/harjit8016/AdhyapakJi.git
   ```
2. Install dependencies:
   ```bash
   cd AdhyapakJi/app && npm install
   ```
3. Start the application:
   ```bash
   npx expo start
   ```

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---
*Developed with a commitment to educational equity and modern engineering standards.*