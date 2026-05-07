export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export const staggerContainer = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export const hoverScale = {
  hover: { scale: 1.02 },
  tap: { scale: 0.98 }
};
