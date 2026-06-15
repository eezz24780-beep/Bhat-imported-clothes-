import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface LiquidRipple {
  id: number;
  x: number;
  y: number;
}

interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string; // Optional custom styling
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
}

export default function LiquidButton({
  children,
  className = "",
  onClick,
  disabled = false,
  ...props
}: LiquidButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [ripples, setRipples] = useState<LiquidRipple[]>([]);
  const rippleIdCounter = useRef(0);

  // Magnetic Spring setup
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.6 };
  const dX = useSpring(x, springConfig);
  const dY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current || disabled) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Direct magnetic pull if cursor is near button threshold (e.g. 50px radius)
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    const pullRadius = 120; // Magnetic scope

    if (distance < pullRadius) {
      // Scale factor of magnetic pull is stronger closer to center
      const power = (pullRadius - distance) / pullRadius;
      x.set(distanceX * 0.35 * power); // Max 35% displacement
      y.set(distanceY * 0.35 * power);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleBtnClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      const newRipple: LiquidRipple = {
        id: rippleIdCounter.current++,
        x: clickX,
        y: clickY,
      };

      setRipples((prev) => [...prev, newRipple]);

      // Prune ripple after completion of animation
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 900);
    }

    if (onClick) {
      onClick(e);
    }
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleBtnClick}
      disabled={disabled}
      style={{ x: dX, y: dY }}
      className={`relative overflow-hidden cursor-pointer select-none active:scale-[0.98] transition-transform duration-100 ${className}`}
      {...props}
    >
      {/* Background default luxury layers */}
      <span className="relative z-10 block pointer-events-none">{children}</span>

      {/* Organic Liquid Ripples container */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {ripples.map((rip) => (
          <motion.span
            key={rip.id}
            initial={{
              x: rip.x,
              y: rip.y,
              scale: 0,
              opacity: 0.85,
            }}
            animate={{
              scale: 4,
              opacity: 0,
            }}
            transition={{
              duration: 0.85,
              ease: [0.1, 0.8, 0.3, 1], // Organic fluid curve
            }}
            style={{
              position: "absolute",
              width: "100px",
              height: "100px",
              marginLeft: "-50px",
              marginTop: "-50px",
              background: "rgba(214, 175, 55, 0.45)", // Shimmering luxury champagne gold liquid tone
              borderRadius: "45% 55% 42% 58% / 50% 41% 59% 50%", // Organic liquid bulb skew shape
            }}
          />
        ))}
      </div>
    </motion.button>
  );
}
