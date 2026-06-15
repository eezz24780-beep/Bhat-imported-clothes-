import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, X, Check, Award, Compass, Sparkles, Send } from "lucide-react";
import { SIZE_RECOMMENDER_CHART, FAQ_HELP_GUIDE } from "../data/mockData";

export default function FloatingBubbles() {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"converter" | "concierge" | "guarantee">("converter");

  // Concierge Chat State
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "concierge"; text: string }[]>([
    {
      sender: "concierge",
      text: "Welcome to Bhat Imports Atelier. I am your high-fashion concierge. Please tell me your height, weight, and the look you prefer (architectural drape vs. tailored fit) so I can prescribe your perfect global size."
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // International Convert state
  const [selectedSizeKey, setSelectedSizeKey] = useState<"S" | "M" | "L" | "XL">("M");

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMsg = inputText;
    setChatMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setInputText("");
    setIsTyping(true);

    // Simulate high-tier personal stylist answering
    setTimeout(() => {
      let replyText = "Based on our curated standards, our Italian and French garments generally run smaller and more structural. For an optimal flow, we recommend ordering one size larger than your typical US standard.";
      
      const textLower = userMsg.toLowerCase();
      if (textLower.includes("trench") || textLower.includes("coat") || textLower.includes("p1")) {
        replyText = "For the Verona Cashmere Trench, Italian artisans tailored it for an elegant drape. If you enjoy a comfortable under-layer like our Loopback loop hoodies, select your standard size. Our silk lining guarantees frictionless movement.";
      } else if (textLower.includes("knit") || textLower.includes("silk") || textLower.includes("p2")) {
        replyText = "The Kyoto Deconstructed Silk Knit is crafted with slightly elongated sleeves. An Asian Medium maps beautifully to a Western Small. I recommend size M if your chest measures 38-40 inches.";
      } else if (textLower.includes("blazer") || textLower.includes("suit") || textLower.includes("tailoring")) {
        replyText = "The Atelier Wool suits and evening blazers use French padding structures which lock the shoulders. If you are between sizes, please size UP to maintain pristine visual posture.";
      } else if (textLower.includes("height") || textLower.includes("weight") || textLower.includes("lbs") || textLower.includes("kg")) {
        replyText = "Sublime proportions. Taking your physical outline into profile, we strongly prescribe size Medium for sweaters/shirts and size Large for heavy wool tailoring to preserve a clean, floating shoulder line.";
      }

      setChatMessages((prev) => [...prev, { sender: "concierge", text: replyText }]);
      setIsTyping(false);
    }, 1100);
  };

  return (
    <>
      {/* Floating Action Bubble */}
      <div className="fixed bottom-8 right-8 z-40 hidden md:block">
        <motion.div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setIsOpen(true)}
          className="animate-float-water relative flex items-center bg-luxury-black text-white p-4 rounded-full shadow-2xl cursor-pointer border border-black/30"
          animate={{
            width: isHovered ? "270px" : "56px",
          }}
          transition={{
            type: "spring",
            damping: 20,
            stiffness: 160,
          }}
          style={{ height: "56px" }}
        >
          {/* Inner core icon */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white">
            <motion.div
              animate={{ rotate: isHovered ? 15 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Compass className="w-6 h-6" />
            </motion.div>
          </div>

          {/* Expanded microtext text */}
          <span className="ml-8 overflow-hidden whitespace-nowrap text-xs font-medium tracking-widest uppercase transition-opacity duration-300">
            {isHovered ? "Concierge & Sizes" : ""}
          </span>
          {isHovered && (
            <span className="absolute right-4 text-[10px] text-white/80 italic font-serif">
              Assist
            </span>
          )}
        </motion.div>
      </div>

      {/* Sizing Concierge Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white max-w-2xl w-full rounded-none overflow-hidden shadow-2xl relative border border-gray-200 flex flex-col max-h-[85vh]"
            >
              {/* Luxury header */}
              <div className="bg-luxury-black text-white p-6 flex justify-between items-center border-b border-gray-800">
                <div>
                  <h3 className="font-serif text-xl tracking-wider text-white">Atelier Concierge</h3>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">
                    Bhat Imported Sizing standards & Premium support
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:text-gray-300 transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation tabs */}
              <div className="flex border-b border-gray-100 text-xs uppercase tracking-wider font-semibold">
                <button
                  onClick={() => setActiveTab("converter")}
                  className={`flex-1 py-4 text-center border-b-2 transition-all duration-300 ${
                    activeTab === "converter"
                      ? "border-luxury-black text-luxury-black"
                      : "border-transparent text-gray-400 hover:text-luxury-black"
                  }`}
                >
                  International Size Matrix
                </button>
                <button
                  onClick={() => setActiveTab("concierge")}
                  className={`flex-1 py-4 text-center border-b-2 transition-all duration-300 ${
                    activeTab === "concierge"
                      ? "border-luxury-black text-luxury-black"
                      : "border-transparent text-gray-400 hover:text-luxury-black"
                  }`}
                >
                  Digital Stylist
                </button>
                <button
                  onClick={() => setActiveTab("guarantee")}
                  className={`flex-1 py-4 text-center border-b-2 transition-all duration-300 ${
                    activeTab === "guarantee"
                      ? "border-luxury-black text-luxury-black"
                      : "border-transparent text-gray-400 hover:text-luxury-black"
                  }`}
                >
                  Duties & Authenticity
                </button>
              </div>

              {/* Tab Contents */}
              <div className="p-6 overflow-y-auto flex-1">
                {activeTab === "converter" && (
                  <div className="space-y-6">
                    <p className="text-xs text-gray-600 leading-relaxed font-light">
                      Because Bhat garments are imported from discrete ateliers across Italy, France and Japan, sizes fluctuate. Review converter values below mapped perfectly to standardized physical dimensions.
                    </p>

                    {/* Sizing converter controller */}
                    <div className="flex justify-center gap-2">
                      {(["S", "M", "L", "XL"] as const).map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSizeKey(sz)}
                          className={`px-4 py-2 text-xs font-mono border transition-all duration-200 ${
                            selectedSizeKey === sz
                              ? "bg-luxury-black text-white border-luxury-black"
                              : "border-gray-200 text-gray-500 hover:border-luxury-black"
                          }`}
                        >
                          Atelier {sz}
                        </button>
                      ))}
                    </div>

                    {/* Converter Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                      <div className="bg-luxury-offwhite p-4 border border-gray-100 text-center">
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">
                          US Standard
                        </span>
                        <span className="font-mono text-base font-semibold text-luxury-black">
                          {SIZE_RECOMMENDER_CHART[selectedSizeKey].us}
                        </span>
                      </div>
                      <div className="bg-luxury-offwhite p-4 border border-gray-100 text-center">
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">
                          UK / EU Suit
                        </span>
                        <span className="font-mono text-base font-semibold text-luxury-black">
                          {SIZE_RECOMMENDER_CHART[selectedSizeKey].eu}
                        </span>
                      </div>
                      <div className="bg-luxury-offwhite p-4 border border-gray-100 text-center">
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">
                          Japan Atelier
                        </span>
                        <span className="font-mono text-base font-semibold text-luxury-black">
                          {SIZE_RECOMMENDER_CHART[selectedSizeKey].japan}
                        </span>
                      </div>
                      <div className="bg-luxury-offwhite p-4 border border-gray-100 text-center font-serif text-black">
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">
                          Atelier Fit
                        </span>
                        <span className="font-mono text-sm block">
                          {SIZE_RECOMMENDER_CHART[selectedSizeKey].chest}
                        </span>
                        <span className="text-[9px] text-gray-400">Chest Span</span>
                      </div>
                    </div>

                    {/* Metric disclaimer */}
                    <div className="bg-luxury-offwhite border-l-2 border-black p-4 text-xs text-gray-600 leading-relaxed italic font-light">
                      Note: Verona Cashmere Outerwear runs roughly 2.5% larger to allow comfortable layering. If you prefer a tight structural contour, choose one size down.
                    </div>
                  </div>
                )}

                {activeTab === "concierge" && (
                  <div className="flex flex-col h-[320px] bg-luxury-offwhite border border-gray-100 rounded-none p-4">
                    {/* Message Area */}
                    <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-1 text-xs">
                      {chatMessages.map((msg, index) => (
                        <div
                          key={index}
                          className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[80%] p-3 rounded-none ${
                              msg.sender === "user"
                                ? "bg-luxury-black text-white"
                                : "bg-white text-gray-800 border border-gray-100 shadow-sm font-light leading-relaxed"
                            }`}
                          >
                            {msg.sender === "concierge" && (
                              <div className="flex items-center gap-1 text-black text-[9px] uppercase tracking-widest font-mono mb-1">
                                <Sparkles className="w-3 h-3" />
                                <span>Personal Stylist</span>
                              </div>
                            )}
                            {msg.text}
                          </div>
                        </div>
                      ))}
                      {isTyping && (
                        <div className="flex justify-start">
                          <div className="bg-white p-3 rounded-none border border-gray-100 text-gray-400 text-xs italic tracking-wider flex items-center gap-2">
                            <span className="shimmer-screen w-3 h-3 rounded-full inline-block"></span>
                            Atelier Stylist is analyzing sizes...
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Input Controls */}
                    <div className="flex border-t border-gray-100 pt-3">
                      <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                        placeholder="E.g., I am 6'1, 180lbs. Suggest a Kyoto Silk size..."
                        className="flex-1 bg-white border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:border-black"
                      />
                      <button
                        onClick={handleSendMessage}
                        className="bg-luxury-black hover:bg-neutral-800 text-white px-4 py-2 transition-colors duration-300 text-xs font-mono uppercase tracking-widest flex items-center gap-1 cursor-pointer"
                      >
                        <Send className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === "guarantee" && (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-4 bg-luxury-offwhite border border-gray-100">
                      <Award className="w-5 h-5 text-black shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs uppercase tracking-wider font-semibold text-luxury-black">
                          100% Import Pre-Clearance Guarantee
                        </h4>
                        <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                          We handle all international shipping declarations, customs clearances, HS classification paperwork, and tax allocations. The single checkout price on your screen includes all luxury delivery duties.
                        </p>
                      </div>
                    </div>

                    {/* FAQ Items */}
                    <div className="space-y-4 pt-2">
                      <h4 className="text-xs uppercase tracking-widest font-bold text-luxury-black border-b border-gray-100 pb-1">
                        Frequently Sized Questions
                      </h4>
                      {FAQ_HELP_GUIDE.map((faq, idx) => (
                        <div key={idx} className="space-y-1">
                          <h5 className="text-[11px] font-semibold text-luxury-black">
                            Q: {faq.q}
                          </h5>
                          <p className="text-[11px] text-gray-500 font-light leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Luxury Modal footer */}
              <div className="bg-luxury-offwhite p-4 border-t border-gray-100 flex items-center justify-between text-[10px] uppercase tracking-widest text-gray-500">
                <div className="flex items-center gap-1">
                  <Check className="w-3 h-3 text-black" />
                  <span>Curated by Bhat Import Masters</span>
                </div>
                <span>Est. 2026</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
