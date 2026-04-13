import { Link } from 'react-router-dom';
import { HeartPulse, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-teal-600 p-2 rounded-xl">
              <HeartPulse className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Vitalis<span className="text-teal-600">.</span>
            </span>
          </Link>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Providing premium healthcare services with a focus on innovation, compassion, and patient-centered care. Your health is our priority.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-slate-900 dark:text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'Services', 'Doctors', 'About Us', 'Contact'].map((item) => (
              <li key={item}>
                <Link
                  to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`}
                  className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-500 transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-slate-900 dark:text-white font-bold mb-6">Services</h4>
          <ul className="space-y-4">
            {['Cardiology', 'Dermatology', 'Pediatrics', 'Neurology', 'Orthopedics'].map((item) => (
              <li key={item}>
                <Link
                  to="/services"
                  className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-500 transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-slate-900 dark:text-white font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
              <MapPin className="w-5 h-5 text-teal-600 shrink-0" />
              <span>123 Medical Plaza, Health City, HC 45678</span>
            </li>
            <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              <Phone className="w-5 h-5 text-teal-600 shrink-0" />
              <span>+1 (555) 000-1234</span>
            </li>
            <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              <Mail className="w-5 h-5 text-teal-600 shrink-0" />
              <span>contact@vitalisclinic.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 dark:text-slate-500 text-sm">
          © {currentYear} Vitalis Clinic. All rights reserved.
        </p>
        <div className="flex gap-8 text-sm text-slate-500 dark:text-slate-500">
          <a href="#" className="hover:text-teal-600">Privacy Policy</a>
          <a href="#" className="hover:text-teal-600">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
