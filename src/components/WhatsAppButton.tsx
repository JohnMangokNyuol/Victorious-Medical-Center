import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const handleClick = () => {
    window.open("https://wa.me/211928800008?text=Hello, I would like to book an appointment at Victorious Medical Centre.", "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      
      {/* Pulse animation */}
      <span className="absolute inset-0 rounded-full bg-green-600 animate-ping opacity-25" />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-foreground text-background text-sm font-medium px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
        Book via WhatsApp
      </span>
    </button>
  );
};

export default WhatsAppButton;
