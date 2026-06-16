import { motion } from "motion/react";
import { MapPin, Phone, Clock, ArrowLeft, MessageCircle } from "lucide-react";

export default function ContactPage({ onBack }: { onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto px-6 py-12 space-y-16"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 hover:text-luxury-black transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Boutique
      </button>

      <div className="space-y-4">
        <h2 className="font-serif text-4xl tracking-tight text-luxury-black">Connect with the Atelier</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">Reach out for inquiries or visit our physical location.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-12">
          <div className="flex gap-6">
            <div className="w-12 h-12 shrink-0 rounded-full bg-neutral-50 flex items-center justify-center border border-neutral-100">
              <MapPin className="w-5 h-5 text-luxury-black" />
            </div>
            <div className="space-y-2">
              <h4 className="text-[11px] uppercase tracking-widest font-bold">Physical Registry</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Singhpora Pattan<br />
                Near J&K Bank<br />
                Jammu & Kashmir
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-12 h-12 shrink-0 rounded-full bg-neutral-50 flex items-center justify-center border border-neutral-100">
              <Phone className="w-5 h-5 text-luxury-black" />
            </div>
            <div className="space-y-2">
              <h4 className="text-[11px] uppercase tracking-widest font-bold">Direct Line</h4>
              <p className="text-sm text-gray-600 font-mono">
                +91 9103174217<br />
                +91 8899507736
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-12 h-12 shrink-0 rounded-full bg-neutral-50 flex items-center justify-center border border-neutral-100">
              <Clock className="w-5 h-5 text-luxury-black" />
            </div>
            <div className="space-y-2">
              <h4 className="text-[11px] uppercase tracking-widest font-bold">Operational Hours</h4>
              <p className="text-sm text-gray-600 uppercase tracking-widest text-[10px]">
                Open Daily: 9:00 AM — 10:00 PM
              </p>
            </div>
          </div>
        </div>

        <div className="bg-neutral-50 p-8 space-y-8 border border-neutral-100">
          <div className="space-y-2">
            <h3 className="text-[11px] uppercase tracking-widest font-bold flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              WhatsApp Concierge
            </h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">Instant support for order tracking and availability.</p>
          </div>
          
          <div className="space-y-4">
            <a 
              href="https://wa.me/919103174217" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full bg-luxury-black text-white text-center py-4 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-neutral-800 transition-colors"
            >
              Start Chat with Atelier
            </a>
            <p className="text-[9px] text-center text-gray-400 uppercase tracking-widest">Typically responds within 15 minutes</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
