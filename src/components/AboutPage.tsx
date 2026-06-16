import { motion } from "motion/react";
import { Award, Globe, ShieldCheck, ArrowLeft } from "lucide-react";

export default function AboutPage({ onBack }: { onBack: () => void }) {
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

      <div className="space-y-8 text-center">
        <div className="flex flex-col items-center">
          <span className="font-serif text-4xl tracking-[0.3em] text-luxury-black">BHAT ARCHIVAL</span>
          <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500 font-light mt-2">Imported Clothes Atelier</span>
        </div>
        
        <div className="h-[1px] w-24 bg-luxury-black mx-auto" />
        
        <p className="text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto font-light">
          Founded on the principles of <span className="font-semibold text-luxury-black">Best Quality</span> and <span className="font-semibold text-luxury-black">Affordable Price</span>, 
          Bhat Imported Clothes is a premier destination for curated international fashion. Based in <span className="font-semibold text-luxury-black">Singhpora Pattan</span>, 
          we specialize in sourcing exclusive silhouettes that define modern elegance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4 text-center">
          <div className="w-12 h-12 rounded-full bg-neutral-50 flex items-center justify-center mx-auto border border-neutral-100">
            <Award className="w-5 h-5 text-luxury-black" />
          </div>
          <h3 className="text-[11px] uppercase tracking-widest font-bold">Premium Selection</h3>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">Only the finest imported fabrics and contemporary designs enter our archive.</p>
        </div>
        <div className="space-y-4 text-center">
          <div className="w-12 h-12 rounded-full bg-neutral-50 flex items-center justify-center mx-auto border border-neutral-100">
            <Globe className="w-5 h-5 text-luxury-black" />
          </div>
          <h3 className="text-[11px] uppercase tracking-widest font-bold">Global Reach</h3>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">Directly sourced from international fashion hubs to ensure authenticity and style.</p>
        </div>
        <div className="space-y-4 text-center">
          <div className="w-12 h-12 rounded-full bg-neutral-50 flex items-center justify-center mx-auto border border-neutral-100">
            <ShieldCheck className="w-5 h-5 text-luxury-black" />
          </div>
          <h3 className="text-[11px] uppercase tracking-widest font-bold">Quality Mandate</h3>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">Every piece is inspected to meet our rigorous standards of craftsmanship.</p>
        </div>
      </div>

      <div className="bg-neutral-50 p-12 text-center space-y-6">
        <h3 className="font-serif text-2xl tracking-wider">Our Philosophy</h3>
        <p className="text-xs text-gray-500 uppercase tracking-[0.2em] leading-loose max-w-xl mx-auto">
          "Fashion is not just what you wear, it's the architectural integrity of the soul. We don't just sell clothes; we provide the armor for your daily journey."
        </p>
      </div>
    </motion.div>
  );
}
