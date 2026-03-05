import React from 'react';
import { motion } from 'motion/react';
import { Shield, TrendingDown, Landmark, ArrowRight, CheckCircle2, Lock, FileText } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* Placeholder for Hero Image */}
            <img 
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=2000" 
              alt="Professional Financial Planning"
              className="w-full h-full object-cover opacity-20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-rwa-blue via-rwa-blue/90 to-transparent"></div>
          </div>
          
          <div className="section-container relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl text-white"
            >
              <div className="inline-block px-3 py-1 bg-rwa-red text-xs font-bold uppercase tracking-widest mb-6">
                New Service Offering
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Strategic Tax Planning for the <span className="text-rwa-red">Conservative Investor</span>
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Don't let Uncle Sam be the biggest beneficiary of your hard work. We help pre-retirees and business owners keep more of what they earn through proactive, year-round tax strategy.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="btn-red text-lg py-4 px-8 cursor-pointer">
                  Schedule Your Tax Review
                </button>
                <button className="border-2 border-white/30 hover:border-white text-white px-8 py-4 font-bold uppercase tracking-wider transition-all cursor-pointer">
                  Learn Our Process
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-rwa-red font-bold uppercase tracking-widest text-sm mb-4">Proactive vs. Reactive</h2>
              <h3 className="text-4xl font-bold text-rwa-blue mb-6">Tax Planning is Not Just Tax Preparation</h3>
              <p className="text-lg text-slate-600 mb-6">
                Most people think about taxes once a year—when it's already too late to change the outcome. At Rubin Wealth Advisors, we believe that <strong>Tax Preparation</strong> is looking in the rearview mirror, while <strong>Tax Planning</strong> is looking through the windshield.
              </p>
              <p className="text-lg text-slate-600 mb-8">
                For high-income earners and those approaching retirement, the difference between a reactive approach and a proactive strategy can represent hundreds of thousands of dollars over a lifetime.
              </p>
              <div className="space-y-4">
                <FeatureItem text="Identify tax-efficient withdrawal strategies for retirement" />
                <FeatureItem text="Optimize business structures for maximum deductions" />
                <FeatureItem text="Leverage Roth conversions and strategic gifting" />
                <FeatureItem text="Minimize the impact of Required Minimum Distributions (RMDs)" />
              </div>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 relative">
              {/* Placeholder for Image */}
              <div className="aspect-video bg-slate-200 rounded-lg mb-8 flex items-center justify-center text-slate-400 italic">
                [Image Placeholder]
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-rwa-red/10 rounded-full -z-10"></div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-rwa-blue/5 rounded-full -z-10"></div>
              
              <div className="bg-white p-6 rounded-xl shadow-xl border-l-4 border-rwa-red">
                <h4 className="font-bold text-rwa-blue mb-2">Our Mission</h4>
                <p className="text-slate-600 italic">
                  "We guide conservatives to financial success by ensuring their wealth is protected from unnecessary taxation and market volatility."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TaxStatus Integration Section */}
        <section className="bg-rwa-blue py-20 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-rwa-red/5 skew-x-12 transform translate-x-20"></div>
          <div className="section-container relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-rwa-red font-bold uppercase tracking-widest text-sm mb-4">The RWA Advantage</h2>
              <h3 className="text-4xl font-bold mb-6">Powered by TaxStatus: IRS-Verified Intelligence</h3>
              <p className="text-xl text-slate-300">
                Rubin Wealth Advisors utilizes the cutting-edge <strong>TaxStatus</strong> platform to provide a level of precision and security that traditional firms simply cannot match.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
                <Shield className="text-rwa-red mb-6" size={40} />
                <h4 className="text-xl font-bold mb-4">Direct IRS Integration</h4>
                <p className="text-slate-300">
                  TaxStatus is a verified partner of the IRS, allowing us to gather real-time, accurate financial data directly from the source. No more hunting for old returns.
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
                <Lock className="text-rwa-red mb-6" size={40} />
                <h4 className="text-xl font-bold mb-4">Bank-Level Security</h4>
                <p className="text-slate-300">
                  Your sensitive tax records are protected by multi-factor authentication and high-level encryption, ensuring your data remains private and secure.
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
                <TrendingDown className="text-rwa-red mb-6" size={40} />
                <h4 className="text-xl font-bold mb-4">Proactive Monitoring</h4>
                <p className="text-slate-300">
                  We monitor your tax status throughout the year, identifying opportunities for savings as they arise, rather than waiting until April.
                </p>
              </div>
            </div>

            <div className="mt-16 bg-white/10 p-8 rounded-2xl border border-white/20 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="bg-white p-4 rounded-lg">
                  <img 
                    src="https://www.taxstatus.com/wp-content/uploads/2022/09/TaxStatus-Logo-Horizontal-Color.svg" 
                    alt="TaxStatus Logo" 
                    className="h-8"
                    onError={(e) => {
                      e.currentTarget.src = 'https://placehold.co/200x50?text=TaxStatus';
                    }}
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Verified Security & Accuracy</h4>
                  <p className="text-slate-400 text-sm">Official Partner of the IRS</p>
                </div>
              </div>
              <a 
                href="https://www.taxstatus.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-rwa-red font-bold hover:text-white transition-colors"
              >
                Learn more about TaxStatus <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* Target Audience Section */}
        <section className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-rwa-red font-bold uppercase tracking-widest text-sm mb-4">Who We Serve</h2>
            <h3 className="text-4xl font-bold text-rwa-blue">Tailored Strategies for Complex Lives</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AudienceCard 
              title="Pre-Retirees (50-65)" 
              description="Optimizing your final working years to build a tax-efficient retirement nest egg."
              icon={<TrendingDown size={24} />}
            />
            <AudienceCard 
              title="Retirees" 
              description="Managing RMDs and withdrawal sequences to preserve your legacy and income."
              icon={<Landmark size={24} />}
            />
            <AudienceCard 
              title="Business Owners" 
              description="Advanced entity structuring and deduction strategies to keep more profit."
              icon={<FileText size={24} />}
            />
            <AudienceCard 
              title="High-Income Earners" 
              description="Strategic planning to mitigate the impact of high tax brackets and surtaxes."
              icon={<CheckCircle2 size={24} />}
            />
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="bg-rwa-dark-blue py-12 border-t border-white/10">
          <div className="section-container py-0 flex flex-col md:flex-row items-center justify-between gap-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white text-center md:text-left">
              SCHEDULE A CALL WITH <span className="text-white">BOB</span>
            </h3>
            <button className="btn-red text-lg py-4 px-12 whitespace-nowrap cursor-pointer">
              CLICK HERE
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const FeatureItem = ({ text }: { text: string }) => (
  <div className="flex items-start gap-3">
    <CheckCircle2 className="text-rwa-red mt-1 shrink-0" size={20} />
    <span className="text-slate-700 font-medium">{text}</span>
  </div>
);

const AudienceCard = ({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) => (
  <div className="p-8 bg-white border border-slate-200 rounded-xl hover:shadow-xl hover:border-rwa-red/30 transition-all group">
    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-rwa-blue mb-6 group-hover:bg-rwa-red group-hover:text-white transition-colors">
      {icon}
    </div>
    <h4 className="text-xl font-bold text-rwa-blue mb-4">{title}</h4>
    <p className="text-slate-600 leading-relaxed">
      {description}
    </p>
  </div>
);
