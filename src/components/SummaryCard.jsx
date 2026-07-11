import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

function SummaryCard({ title, amount, icon: Icon, gradient, textColor }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 ${gradient}`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-white/80">{title}</span>
        <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
          <Icon size={20} className="text-white" />
        </div>
      </div>
      <p className={`text-3xl font-bold ${textColor}`}>
        <AnimatedCounter value={amount} prefix="₹" />
      </p>
      <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/10 blur-2xl" />
    </motion.div>
  );
}

export default SummaryCard;