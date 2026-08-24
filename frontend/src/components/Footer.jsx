import { Feather } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white mt-12 text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-cyan-500 flex items-center justify-center shadow-sm">
              <Feather className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-800 text-base">Chronicle</span>
          </div>

          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Chronicle. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
