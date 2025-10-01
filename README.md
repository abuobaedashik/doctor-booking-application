# MediCare - Medical Appointment Booking Application

A modern, responsive medical appointment booking system built with Next.js, Supabase, and Tailwind CSS.

## Features

### Homepage
- **Hero Banner**: Eye-catching gradient design with positioned medical professional images
- **Doctors Section**: Grid display of 6 doctors initially, expandable to show all 12
- **Success Statistics**: Animated counters showing achievements (patients, doctors, experience, rooms)

### Doctor Details Page
- Comprehensive doctor profile with image, credentials, and specialization
- Real-time availability display with day-based scheduling
- Consultation fee and registration information
- Smart booking system that prevents duplicate appointments
- Availability validation (shows if doctor is available today)

### Bookings Page
- Visual appointment management with doctor cards
- Interactive Recharts bar chart showing consultation fees
- One-click appointment cancellation
- Empty state with call-to-action to book first appointment
- Real-time chart updates on cancellation

### Blogs Page
- Educational content about React Hooks
- Covers useState, useEffect, custom hooks, controlled vs uncontrolled components, and useFormStatus
- Code examples with syntax highlighting
- Clean, readable format with question-answer structure

### Additional Features
- Custom 404 error page with navigation back to home
- Responsive navbar with active route highlighting
- Footer with social media links (hidden on error pages)
- Toast notifications for user actions
- Loading states and skeletons for better UX
- Smooth scroll behavior
- Custom scrollbar styling

## Tech Stack

- **Framework**: Next.js 13 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Animations**: react-countup
- **Icons**: Lucide React
- **Toast Notifications**: Sonner

## Database Schema

### Doctors Table
- Complete professional information
- Availability scheduling (JSONB array)
- Row Level Security enabled

### Appointments Table
- Links patients to doctors
- Status tracking (confirmed/cancelled)
- Cascading deletes
- Row Level Security policies

## Key Implementation Details

- Database operations use Supabase client with proper RLS policies
- Appointment validation prevents duplicate bookings
- Day-based availability checking
- Real-time data updates across components
- Responsive design from mobile to desktop
- Type-safe with TypeScript

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables in `.env`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

- `/app` - Next.js app router pages
- `/components` - Reusable React components
- `/lib` - Utility functions and Supabase client
- `/public` - Static assets

## Features Highlights

- Clean, modular code architecture
- Comprehensive error handling
- Optimized performance
- Accessible UI components
- Production-ready build
