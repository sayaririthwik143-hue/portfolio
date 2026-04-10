import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_NUMBER = "918790806359";

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const WA_MESSAGES = {
  website: "Hello Sayari, I want to order a website. Please share details.",
  aiAgent: "Hello Sayari, I want an AI agent for my business.",
  app: "Hello Sayari, I want to build an app.",
  automation: "Hello Sayari, I want AI automation.",
  general: "Hello Sayari, I want to discuss a project.",
};
