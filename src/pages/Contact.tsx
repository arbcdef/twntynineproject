import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Contact({ key }: { key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[140px] px-6 md:px-margin-desktop max-w-[1440px] mx-auto min-h-screen pb-section"
    >
      <header className="mb-section">
        <h1 className="font-display text-4xl md:text-6xl font-bold uppercase mb-8 tracking-tighter">INQUIRY</h1>
        <div className="h-px w-24 bg-brand-primary" />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
        <div className="md:col-span-4 space-y-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold uppercase leading-tight">INITIATE<br />COLLABORATION</h2>
          
          <div className="space-y-8">
            <div>
              <span className="font-sans text-xs font-bold uppercase text-brand-secondary block mb-2">GLOBAL HQ</span>
              <p className="font-sans text-brand-on-surface">Brunnenstraße 190<br />10119 Berlin, DE</p>
            </div>
            <div>
              <span className="font-sans text-xs font-bold uppercase text-brand-secondary block mb-2">INQUIRIES</span>
              <p className="font-sans text-brand-on-surface">hello@twntynine.studio<br />+49 30 12345678</p>
            </div>
          </div>

          <div className="pt-8 border-t border-brand-outline/30">
            <span className="font-sans text-xs font-bold uppercase text-brand-secondary block mb-4">SOCIAL</span>
            <div className="flex flex-col gap-3">
              {['INSTAGRAM', 'WHATSAPP', 'TIKTOK'].map(social => (
                <a key={social} href="#" className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] hover:text-brand-primary transition-colors">{social}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-8 bg-white p-8 md:p-12 border border-brand-outline/30 shadow-sm">
          <p className="font-sans text-brand-on-surface-variant mb-12 max-w-lg">
            Tell us about your project. Our studio responds to selected inquiries within 48 hours.
          </p>
          
          <form className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="relative group">
                <label className="block font-sans text-xs font-bold uppercase tracking-widest text-brand-secondary mb-1" htmlFor="name">FULL NAME</label>
                <input 
                  className="w-full bg-transparent border-0 border-b border-brand-outline focus:ring-0 focus:border-brand-primary px-0 py-3 transition-colors duration-300 font-sans placeholder:text-brand-outline/50" 
                  id="name" 
                  name="name" 
                  placeholder="Johnathan Doe" 
                  type="text" 
                />
              </div>
              <div className="relative group">
                <label className="block font-sans text-xs font-bold uppercase tracking-widest text-brand-secondary mb-1" htmlFor="email">EMAIL ADDRESS</label>
                <input 
                  className="w-full bg-transparent border-0 border-b border-brand-outline focus:ring-0 focus:border-brand-primary px-0 py-3 transition-colors duration-300 font-sans placeholder:text-brand-outline/50" 
                  id="email" 
                  name="email" 
                  placeholder="email@studio.com" 
                  type="email" 
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block font-sans text-xs font-bold uppercase tracking-widest text-brand-secondary">PROJECT TYPE</label>
              <div className="flex flex-wrap gap-4">
                {['EDITORIAL', 'COMMERCIAL', 'ARCHITECTURE', 'SHORT FILM'].map(type => (
                  <label key={type} className="cursor-pointer group">
                    <input className="hidden peer" name="project" type="radio" value={type} />
                    <span className="px-6 py-2 border border-brand-outline text-[10px] font-bold uppercase tracking-widest peer-checked:bg-brand-primary peer-checked:text-white peer-checked:border-brand-primary transition-all duration-200 block">
                      {type}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="relative group">
              <label className="block font-sans text-xs font-bold uppercase tracking-widest text-brand-secondary mb-1" htmlFor="message">PROJECT DETAILS</label>
              <textarea 
                className="w-full bg-transparent border-0 border-b border-brand-outline focus:ring-0 focus:border-brand-primary px-0 py-3 transition-colors duration-300 font-sans placeholder:text-brand-outline/50 resize-none" 
                id="message" 
                name="message" 
                placeholder="Briefly describe your vision and timeline..." 
                rows={2} 
              />
            </div>

            <button className="w-full md:w-auto px-16 bg-brand-primary text-white font-sans text-xs font-bold uppercase tracking-widest py-5 flex items-center justify-center gap-4 group active:scale-[0.98] transition-all" type="submit">
              SEND INQUIRY
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
