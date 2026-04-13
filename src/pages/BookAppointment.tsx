import { motion } from 'framer-motion';
import AppointmentForm from '@/components/AppointmentForm';
import { ShieldCheck, Clock, Calendar } from 'lucide-react';

export default function BookAppointment() {
  return (
    <div className="pt-32 pb-24 px-6 bg-slate-50 dark:bg-slate-900/50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-8 leading-tight">
              Book Your <br />
              <span className="text-teal-600">Appointment</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">
              Take control of your health today. Fill out the form to schedule a visit with our expert medical team. We ensure a seamless and comfortable experience for all our patients.
            </p>

            <div className="space-y-8">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Secure & Confidential',
                  desc: 'Your personal and medical information is protected with the highest security standards.'
                },
                {
                  icon: Clock,
                  title: 'Flexible Scheduling',
                  desc: 'Choose a time slot that fits your busy lifestyle. We offer morning and afternoon appointments.'
                },
                {
                  icon: Calendar,
                  title: 'Instant Confirmation',
                  desc: 'Get your appointment ID immediately after booking and track your status in real-time.'
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex items-center justify-center text-teal-600 shrink-0 border border-slate-100 dark:border-slate-700">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <AppointmentForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
