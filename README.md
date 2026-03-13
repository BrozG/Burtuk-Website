# Sikkim Government College Burtuk (SGC Burtuk) Website

Welcome to the official repository for the Sikkim Government College Burtuk website. This project aims to provide a modern, responsive, and user-friendly platform for students, faculty, and visitors to explore college information, departments, courses, and campus life.

## 🚀 Built With

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## ✨ Features

- **Dynamic Hero Section**: Interactive background and key stats.
- **Academic Programs**: Detailed breakdown of BA, B.Com, and MA courses.
- **Department Overviews**: Information about various college departments.
- **Principal's Message**: A dedicated section for leadership communication.
- **News & Notices**: Stay updated with the latest college announcements.
- **Campus Life**: Glimpses into sports, hostels, NSS/NCC, and cultural events.
- **Photo Gallery**: A visual journey through the college campus.
- **Responsive Design**: Optimized for all devices from mobile to desktop.

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/BrozG/Burtuk-Website.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🖼️ Image Management

All stock images have been removed and replaced with local path placeholders. To update the website with your own images, place them in the `public/images/` directory with the following exact filenames:

| Section | Filename |
| :--- | :--- |
| **Hero** | `hero-bg.jpg` |
| **Principal** | `principal.jpg` |
| **Gallery** | `gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg`, `gallery-4.jpg` |
| **Courses** | `course-ba.jpg`, `course-bcom.jpg`, `course-ma.jpg` |
| **Campus Life** | `life-sports.jpg`, `life-hostel.jpg`, `life-nss.jpg`, `life-cultural.jpg` |

## 📁 Project Structure

- `src/app/`: Next.js App Router pages and global styles.
- `src/components/`: Reusable React components (Navbar, Hero, Gallery, etc.).
- `src/components/ui/`: UI primitives from shadcn/ui.
- `src/data/`: Static data for navigation and content.
- `public/`: Static assets like images and icons.

---
*Empowering minds, shaping futures — Sikkim Government College Burtuk.*
