import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(
        "Hello 360 Business Consultants, I found your website and would like to discuss a project.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with 360 Business Consultants on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-13 items-center gap-2 rounded-full bg-[#1faa55] px-4 text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#178f47] sm:bottom-6 sm:right-6"
    >
      <MessageCircle size={22} strokeWidth={1.9} aria-hidden="true" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-[0.8rem] font-medium transition-all duration-300 group-hover:max-w-[10rem] sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
