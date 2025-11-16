import { motion, Variants } from "framer-motion";

const FloatingSparks = () => {
  const sparks = Array.from({ length: 25 });

  const sparkVariants: Variants = {
    initial: {
      opacity: 0,
      scale: 0,
    },
    animate: (i: number) => ({
      opacity: [0, 1, 0.5, 1, 0],
      scale: [0, 1.2, 0.8, 1.2, 0],
      x: `${Math.random() * 100}vw`,
      y: `${Math.random() * 100}vh`,
      transition: {
        duration: Math.random() * 5 + 5,
        repeat: Infinity,
        delay: Math.random() * 7,
        ease: "linear",
      },
    }),
  };

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {sparks.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-primary/70"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
          }}
          variants={sparkVariants}
          initial="initial"
          animate="animate"
          custom={i}
        />
      ))}
    </div>
  );
};

export default FloatingSparks;