import type { IconType } from "react-icons";
import {
  FaWhatsapp,
  FaRobot,
  FaBullhorn,
  FaMicrophone,
  FaCode,
  FaChartLine,
  FaPlug,
} from "react-icons/fa6";

export type Service = {
  icon: IconType;
  title: string;
  outcome: string;
  accent: "cyan" | "violet";
};

export const services: Service[] = [
  {
    icon: FaWhatsapp,
    title: "WhatsApp Bots",
    outcome: "Automate customer conversations and lead capture 24/7.",
    accent: "cyan",
  },
  {
    icon: FaPlug,
    title: "CRM Workflow Automation",
    outcome: "Connect your tools so leads never fall through the cracks.",
    accent: "violet",
  },
  {
    icon: FaBullhorn,
    title: "Cold Outreach Automation",
    outcome: "Scale personalized outreach without the manual grind.",
    accent: "cyan",
  },
  {
    icon: FaMicrophone,
    title: "AI Voice Agents",
    outcome: "Automated cold calling & customer support. ₹20,000 setup.",
    accent: "violet",
  },
  {
    icon: FaCode,
    title: "Web Development",
    outcome: "Fast, modern websites and web apps that convert.",
    accent: "cyan",
  },
  {
    icon: FaChartLine,
    title: "Digital Marketing",
    outcome: "Growth-focused campaigns powered by automation.",
    accent: "violet",
  },
];

export type Project = {
  name: string;
  problem: string;
  stack: string[];
  accent: "cyan" | "violet";
  emoji: string;
};

export const projects: Project[] = [
  {
    name: "ReachIQ",
    problem: "WhatsApp outreach & lead-gen SaaS that books calls on autopilot.",
    stack: ["Next.js", "Express", "Supabase", "Meta WhatsApp Cloud API", "Gemini", "BullMQ"],
    accent: "cyan",
    emoji: "🎯",
  },
  {
    name: "AI Interview Platform",
    problem: "Resume-aware interview platform with an AI avatar and automated scoring.",
    stack: ["LiveKit", "Tavus", "FAISS", "Gemini", "Next.js"],
    accent: "violet",
    emoji: "🎙️",
  },
  {
    name: "Kerthika AI Agent",
    problem: "AI cold-calling agent that qualifies leads and books appointments.",
    stack: ["Retell AI", "n8n", "Gemini"],
    accent: "cyan",
    emoji: "📞",
  },
  {
    name: "CallPilot",
    problem: "White-label voice AI SaaS for agencies to resell under their own brand.",
    stack: ["Next.js", "Retell AI", "Supabase", "Stripe"],
    accent: "violet",
    emoji: "🛩️",
  },
  {
    name: "AI Video Clipping Platform",
    problem: "Auto-clips long videos into viral shorts in minutes.",
    stack: ["yt-dlp", "Groq Whisper", "Gemini", "ffmpeg"],
    accent: "cyan",
    emoji: "🎬",
  },
  {
    name: "Multilingual Edge AI Voice Agent",
    problem: "Raspberry Pi 5 voice assistant fluent in 6 Indian languages.",
    stack: ["Raspberry Pi 5", "Tamil", "Hindi", "Telugu", "Malayalam", "Kannada", "English"],
    accent: "violet",
    emoji: "🪐",
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  detail: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery Call",
    detail: "We map your bottlenecks and define the automation that matters most.",
  },
  {
    step: "02",
    title: "Build & Develop",
    detail: "I architect, build, and iterate fast — you see progress weekly.",
  },
  {
    step: "03",
    title: "Deploy",
    detail: "We ship to production with monitoring, logs, and handover docs.",
  },
  {
    step: "04",
    title: "Ongoing Support",
    detail: "Fixes, tweaks, and scaling as your operation grows.",
  },
];

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Proof", href: "#proof" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
] as const;
