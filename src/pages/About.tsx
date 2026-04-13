import { motion } from 'framer-motion';
import { Target, Eye, Heart, ShieldCheck, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Intro */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-8">
              Redefining <br />
              <span className="text-teal-600">Healthcare Excellence.</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              Vitalis Clinic was founded with a single mission: to provide premium, accessible, and compassionate healthcare to our community. We believe that everyone deserves the highest standard of medical care, combined with a modern and patient-centered experience.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Our state-of-the-art facility is equipped with the latest medical technology, and our team consists of some of the most respected specialists in their fields.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
              alt="Medical Team"
              className="rounded-[3rem] shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-xl border border-slate-100 dark:border-slate-700 hidden md:block">
              <p className="text-4xl font-bold text-teal-600 mb-1">25+</p>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Years of Excellence</p>
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-32">
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-teal-600 p-12 rounded-[3rem] text-white"
          >
            <Target className="w-12 h-12 mb-8" />
            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
            <p className="text-teal-100 text-lg leading-relaxed">
              To deliver exceptional healthcare services through innovation, compassion, and a commitment to patient well-being. We strive to be the most trusted healthcare provider in the region.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-slate-900 p-12 rounded-[3rem] text-white"
          >
            <Eye className="w-12 h-12 mb-8 text-teal-500" />
            <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              To transform the healthcare experience by integrating cutting-edge technology with personalized care, setting a new global standard for medical excellence and patient satisfaction.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Our Core Values</h2>
          <p className="text-slate-500">The principles that guide everything we do at Vitalis Clinic.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Heart, title: 'Compassion', desc: 'We treat every patient with kindness, empathy, and respect.' },
            { icon: ShieldCheck, title: 'Integrity', desc: 'We uphold the highest ethical standards in all our medical practices.' },
            { icon: Award, title: 'Excellence', desc: 'We are committed to continuous improvement and clinical mastery.' },
            { icon: Users, title: 'Collaboration', desc: 'We work together as a team to provide comprehensive patient care.' }
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm text-center"
            >
              <div className="w-16 h-16 bg-teal-50 dark:bg-teal-900/30 rounded-2xl flex items-center justify-center text-teal-600 mx-auto mb-6">
                <value.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{value.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
