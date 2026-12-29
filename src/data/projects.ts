import booking from "../assets/ABS.png"
import expenses from "../assets/HOS.png"
import jobs from "../assets/JAT.png"

export type Project = {
  title: string
  description: string
  technologies: string[]
  github?: string
  live: string
  image: string
}

export const projects: Project[] = [
  {
    title: "Appointment Booking System",
    description:
      "Schedule appointments, manage customers and staff, and check upcoming bookings. The system prevents overlapping time slots for both customers and staff, even when two requests arrive together.",
    technologies: ["React", "TypeScript", "Node.js", "GraphQL", "Sequelize", "TiDB Cloud"],
    github: "https://github.com/Salih-111/appointment-booking-system",
    live: "https://appointment-booking-system-vert.vercel.app/",
    image: booking,
  },
  {
    title: "HomeSpend – Household Expense Tracker",
    description:
      "A full-stack household expense tracker for managing daily expenses, reviewing transaction history, and monitoring monthly spending through a responsive interface.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MySQL"],
    github: "https://github.com/Salih-111/HomeSpend",
    live: "https://home-spend-sigma.vercel.app/",
    image: expenses,
  },
  {
    title: "Job Application Tracker",
    description:
      "Track job applications in one dashboard. Search, filter and sort entries, update their status and keep your progress saved in the browser.",
    technologies: ["React", "TypeScript", "React Router", "Tailwind CSS", "localStorage"],
    github: "https://github.com/Salih-111/Job-Application-Tracker",
    live: "https://salih-111.github.io/Job-Application-Tracker/",
    image: jobs,
  },
]
