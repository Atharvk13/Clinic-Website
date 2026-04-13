import { motion } from 'framer-motion';
import { Star, Clock, ArrowRight } from 'lucide-react';

interface DoctorCardProps {
  key?: string | number;
  doctor: {
    id: string;
    name: string;
    specialization: string;
    experience: string;
    availability: string;
    image: string;
    [key: string]: any;
  };
  onClick: () => void;
}

export default function DoctorCard({ doctor, onClick }: DoctorCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-bold text-slate-900 dark:text-white">4.9</span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{doctor.name}</h3>
          <p className="text-teal-600 font-medium text-sm">{doctor.specialization}</p>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
            <Star className="w-4 h-4 text-teal-600" />
            <span>{doctor.experience} Experience</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
            <Clock className="w-4 h-4 text-teal-600" />
            <span>{doctor.availability}</span>
          </div>
        </div>

        <button
          onClick={onClick}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm hover:bg-teal-600 hover:text-white transition-all group/btn"
        >
          View Profile
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
