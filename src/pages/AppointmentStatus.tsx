import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, Clock, User, Activity, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AppointmentStatus() {
  const [searchParams] = useSearchParams();
  const [appointmentId, setAppointmentId] = useState(searchParams.get('id') || '');
  const [appointment, setAppointment] = useState<any>(null);
  const [error, setError] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (id: string) => {
    if (!id) return;
    setIsSearching(true);
    setError('');
    
    // Simulate search
    setTimeout(() => {
      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      const found = appointments.find((a: any) => a.id.toLowerCase() === id.toLowerCase());
      
      if (found) {
        setAppointment(found);
      } else {
        setError('Appointment not found. Please check your ID and try again.');
        setAppointment(null);
      }
      setIsSearching(false);
    }, 1000);
  };

  useEffect(() => {
    if (searchParams.get('id')) {
      handleSearch(searchParams.get('id')!);
    }
  }, [searchParams]);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Track Appointment</h1>
          <p className="text-slate-500">Enter your unique Appointment ID to check your current status.</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white dark:bg-slate-800 p-4 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-slate-700 flex gap-4 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
            <input
              type="text"
              placeholder="Enter Appointment ID (e.g., APT12345)"
              value={appointmentId}
              onChange={(e) => setAppointmentId(e.target.value)}
              className="w-full pl-16 pr-6 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-3xl outline-none dark:text-white text-lg"
            />
          </div>
          <button
            onClick={() => handleSearch(appointmentId)}
            disabled={isSearching || !appointmentId}
            className="px-8 py-4 bg-teal-600 text-white rounded-3xl font-bold hover:bg-teal-700 transition-all disabled:opacity-70"
          >
            {isSearching ? 'Searching...' : 'Track'}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 p-6 rounded-3xl flex items-center gap-4 text-red-600 dark:text-red-400"
            >
              <AlertCircle className="w-6 h-6 shrink-0" />
              <p className="font-medium">{error}</p>
            </motion.div>
          )}

          {appointment && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-800 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden"
            >
              <div className="bg-teal-600 p-8 text-white flex justify-between items-center">
                <div>
                  <p className="text-teal-100 text-sm font-bold uppercase tracking-widest mb-1">Appointment Status</p>
                  <h3 className="text-3xl font-bold">{appointment.status}</h3>
                </div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
              </div>

              <div className="p-8 md:p-12 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-50 dark:bg-slate-900 rounded-2xl flex items-center justify-center text-teal-600">
                        <User className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Patient Name</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{appointment.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-50 dark:bg-slate-900 rounded-2xl flex items-center justify-center text-teal-600">
                        <Activity className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Service</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{appointment.service}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-50 dark:bg-slate-900 rounded-2xl flex items-center justify-center text-teal-600">
                        <Calendar className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Date</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{appointment.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-50 dark:bg-slate-900 rounded-2xl flex items-center justify-center text-teal-600">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Time Slot</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{appointment.time}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-4 p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl">
                    <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center text-teal-600 shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">Assigned Doctor</p>
                      <p className="text-slate-500">{appointment.doctor}</p>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-slate-400 text-sm mb-6">Need to reschedule or cancel? Contact us at +1 (555) 000-1234</p>
                  <button
                    onClick={() => window.print()}
                    className="text-teal-600 font-bold hover:underline"
                  >
                    Download Receipt (PDF)
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
