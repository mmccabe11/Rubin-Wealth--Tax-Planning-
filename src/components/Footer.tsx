import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-rwa-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-rwa-red rounded-full flex items-center justify-center text-white font-bold text-lg">
                RWA
              </div>
              <h2 className="text-xl font-bold">RUBIN WEALTH ADVISORS</h2>
            </div>
            <p className="text-slate-300 max-w-md">
              Guiding Conservatives to Financial Success for Over 35 Years. We specialize in helping pre-retirees and retirees protect their wealth and plan for a tax-efficient future.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold mb-4 uppercase tracking-wider text-rwa-red">Quick Links</h3>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tax Planning</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 uppercase tracking-wider text-rwa-red">Contact</h3>
            <p className="text-slate-300">
              123 Financial Way<br />
              Suite 100<br />
              Boca Raton, FL 33431<br />
              <span className="block mt-2 font-bold text-white">(561) 555-0123</span>
            </p>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Rubin Wealth Advisors. All Rights Reserved. Investment advisory services offered through Rubin Wealth Advisors, a Registered Investment Advisor.</p>
        </div>
      </div>
    </footer>
  );
};
