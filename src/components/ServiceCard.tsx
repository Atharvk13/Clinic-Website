import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
  key?: string | number;
  service: {
    id: string;
    title: string;
    description: string;
    icon: string;
    price: string;
    [key: string]: any;
  };
  variant?: 'default' | 'compact';
}

export default function ServiceCard({ service, variant = 'default' }: ServiceCardProps) {
  // @ts-ignore
  const Icon = Icons[service.icon] || Icons.Activity;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={cn(
        "bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg transition-all",
        variant === 'default' ? 'p-8' : 'p-6'
      )}
    >
      <div className="w-14 h-14 bg-teal-50 dark:bg-teal-900/30 rounded-2xl flex items-center justify-center text-teal-600 mb-6">
        <Icon className="w-7 h-7" />
      </div>

      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{service.title}</h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
        {service.description}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Starting from <span className="text-teal-600 dark:text-teal-500">{service.price.split(' - ')[0]}</span>
        </div>
        <Link
          to={`/book?service=${service.id}`}
          className="text-teal-600 font-bold text-sm hover:underline"
        >
          Book Now
        </Link>
      </div>
    </motion.div>
  );
}
