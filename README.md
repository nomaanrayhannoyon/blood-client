# VitalDrop — Blood Donation Platform

VitalDrop is a blood donation platform designed to connect blood donors with people who need blood. It provides a user-friendly environment where donors can manage their profiles, discover donation opportunities, and participate in the donation process.

**Live Website:** https://blood-donation-client-blue.vercel.app/

**Backend API:** https://vitaldrop-api.onrender.com/api

**Repository:** https://github.com/nomaanrayhannoyon/blood-client

## Features

- **User Authentication:** Secure registration and login using email and password.
- **Role-Based Access:** Separate access and dashboards for Admin, Volunteer, and Donor.
- **Donor Registration:** Register with personal information, blood group, district, and upazila.
- **Donor Search:** Find donors using blood group and location.
- **Donation Requests:** Create, view, and manage blood donation requests.
- **Donation Management:** Track donation request statuses.
- **User Profile:** View and update profile information and avatar.
- **Avatar Upload:** Upload profile images through the backend upload service.
- **Admin Dashboard:** Manage users, donation requests, and platform activities.
- **Volunteer Dashboard:** Manage donation requests according to assigned permissions.
- **Payment Integration:** Support payment functionality through Stripe.
- **AI Chatbot:** Provide blood-donation-related assistance.
- **Responsive Interface:** Designed for desktop, tablet, and mobile devices.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- Stripe integration
- REST API integration

## Installation

Clone the repository:

```bash
git clone https://github.com/nomaanrayhannoyon/blood-client.git
```

Navigate to the project directory:

```bash
cd blood-client
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

Replace the URL with your deployed backend API URL when needed.

**Important:** Never expose secret keys or private credentials through frontend environment variables. Only use `NEXT_PUBLIC_` variables for values that are safe to expose publicly.

## Run Locally

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Deployment

The frontend is deployed on Vercel.

**Live Website:** https://blood-donation-client-blue.vercel.app/

---

Developed as part of the Blood Donation Application project.