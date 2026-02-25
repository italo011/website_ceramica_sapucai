import { motion } from "framer-motion";

const WHATSAPP_URL = "https://wa.me/5535999578635?text=Vim%20pelo%20site%20e%20tenho%20interesse%20em%20conhecer%20mais%20produtos.";

export function WhatsAppButton() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group flex items-center justify-center w-16 h-16 transition-all duration-300"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        y: [0, -10, 0]
      }}
      transition={{ 
        delay: 1, 
        type: "spring", 
        stiffness: 200,
        y: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
      aria-label="Fale conosco no WhatsApp"
    >
      <img 
        src="https://idoxeyh.sufydely.com/whatsapp.png" 
        alt="WhatsApp" 
        className="w-16 h-16 object-contain"
      />
      
      {/* Tooltip tooltip that appears on hover */}
      <span className="absolute right-20 bg-foreground text-background text-sm font-medium px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-xl">
        Solicite um orçamento!
        <span className="absolute top-1/2 -right-1 w-2 h-2 bg-foreground rotate-45 -translate-y-1/2"></span>
      </span>
    </motion.a>
  );
}
