import { motion } from "motion/react";

export function PolkaDot({ item }: { item: string }) {
  return (
    <motion.div layout className="polka-dot text-2xl cursor-pointer">
      {/* {item} */}
    </motion.div>
  );
  return <div className="polka-dot text-2xl cursor-pointer">{item}</div>;
}
