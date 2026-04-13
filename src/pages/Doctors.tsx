import { useState } from 'react';
import { motion } from 'framer-motion';
import { doctors } from '@/data/doctors';
import DoctorCard from '@/components/DoctorCard';
import Modal from '@/components/Modal';
import { Search, Filter, Globe, GraduationCap, Calendar } from 'lucide-react';

export default function Doctors() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);

  const specializations = ['All', ...new Set(doctors.map(d => d.specialization))];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpec = selectedSpecialization === 'All' || doctor.specialization === selectedSpecialization;
    return matchesSearch && matchesSpec;
  });

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6"
          >
            Our Expert Doctors
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 max-w-2xl mx-auto text-lg"
          >
            Meet our team of world-class specialists dedicated to providing you with the highest quality of medical care.
          </motion.p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-6 mb-16">
          <div className="flex-1 relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
            <input
              type="text"
              placeholder="Search by name or specialization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-6 py-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-sm focus:ring-2 focus:ring-teal-600 outline-none transition-all dark:text-white text-lg"
            />
          </div>
          <div className="flex items-center gap-4 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {specializations.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialization(spec)}
                className={`px-6 py-4 rounded-2xl font-bold whitespace-nowrap transition-all ${
                  selectedSpecialization === spec
                    ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/20'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredDoctors.map((doctor, i) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <DoctorCard doctor={doctor} onClick={() => setSelectedDoctor(doctor)} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-slate-500 text-xl">No doctors found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Doctor Detail Modal */}
      <Modal
        isOpen={!!selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        title="Doctor Profile"
      >
        {selectedDoctor && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <img
                src={selectedDoctor.image}
                alt={selectedDoctor.name}
                className="w-full md:w-48 h-64 md:h-48 object-cover rounded-[2rem] shadow-lg"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{selectedDoctor.name}</h2>
                <p className="text-teal-600 font-bold text-lg mb-4">{selectedDoctor.specialization}</p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {selectedDoctor.description}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Experience</p>
                    <p className="font-bold text-slate-900 dark:text-white">{selectedDoctor.experience}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Availability</p>
                    <p className="font-bold text-slate-900 dark:text-white">{selectedDoctor.availability.split(',')[0]}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-teal-600" />
                  Education
                </h4>
                <p className="text-slate-600 dark:text-slate-400">{selectedDoctor.education}</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-teal-600" />
                  Languages
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDoctor.languages.map((lang: string) => (
                    <span key={lang} className="px-3 py-1 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 rounded-full text-sm font-medium">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-700">
              <button
                onClick={() => {
                  setSelectedDoctor(null);
                  window.location.href = `/book?doctor=${selectedDoctor.id}`;
                }}
                className="w-full bg-teal-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-teal-700 transition-all shadow-xl shadow-teal-600/20 active:scale-95"
              >
                Book Appointment with {selectedDoctor.name.split(' ')[1]}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
