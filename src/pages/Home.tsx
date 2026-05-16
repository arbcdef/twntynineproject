import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type { Page } from '../types';

interface HomeProps {
  onPageChange: (page: Page) => void;
  key?: string;
}

export default function Home({ onPageChange }: HomeProps) {
  const projects = [
    {
      id: '1',
      number: '01',
      category: 'FASHION',
      title: 'THE MONOLITH SERIES',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6nh0bOVMYiktu2sCDB4Cf5FiXr62FVA0YFWOjKJzwiYVWnXOwdCJJLq9Hjhz39ykDsIeT_6MFTDtAx7Lhbg6j55tevpxEShYuVokSkFd5fCGaOSAp0OxGf-52qFS11M6OcToafJKD58wlosS4loBNIANokZwdsYJqIgkdU4Bpr7FYOAr1yaFQvEzJXh3A873nWjUitmOA45aqqbe8Os0eIs73elcWYUjey7o4Xwq9p1XRBSWzh_pekhO7d8t2Zc80P-Nx55cl3JQ'
    },
    {
      id: '2',
      number: '02',
      category: 'ARCHITECTURE',
      title: 'URBAN SILENCE',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaWfnRHt-bGtfweGZV7IpmV-tfVOBPykxv8km2LUYZyKl_Ql9UyWeq04buvUTBiRJBFc7tnONarQenCyLcc9Nk4rRUsD1npL8L480gOsOJdjeb1vCCXX27097ZjYua0IqR_-za-7oVEkzvVlkM9lAHT_i35zHeej9eYgWBYNHzhSHYE7K4GJ9O2vTAW71Zmi1ALd1vj-cmceBMR0rMdzpxmWv6rGpsr0VPQPWRyAiBPvQNTyx5ckz-EwDseOO_KU1qpv-OgNjrTpo'
    },
    {
      id: '3',
      number: '03',
      category: 'CINEMATOGRAPHY',
      title: 'MOTION ETCHINGS',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAxyLYmKF4yyx37W_d0_BqCk0Mfs-WivKdW3y9ZMFn8eSfs4-XYr_MqjKC9tca83TOPbNYAFepLltOl8owF1sMr1cEXYd5BLVJFgExsKYCd7LcE0BEJKY24cUsrPYQV0nH-YDExkE7BtaS6X1iwW21PAZtsuFINGfE-iAqYQJk7AzlVYQKdyGSTbGIribcDPhwe2e2eNyDOSs3KfB3JaVpPfYEnpPVOuL7hMQNpl4iMSWb0JhkhpjO-t7OAEDZkALK7UBi0m0p_8g'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full"
    >
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-black">
        <div className="absolute inset-0">
          <img 
            src="/hero-image.jpg"
            alt="Hero Background"
            className="w-full h-full object-cover brightness-[0.6]"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="relative h-full max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between pb-20 pt-32 px-6 md:px-margin-desktop">
          {/* Left Column */}
          <div className="flex flex-col justify-start gap-12 mt-12 md:mt-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="mix-blend-difference"
            >
              <p className="font-sans text-sm md:text-base text-white mb-1 font-light tracking-wide">Experience</p>
              <h2 className="font-display text-5xl md:text-[64px] text-white font-normal tracking-tight">6 YR.</h2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="mix-blend-difference"
            >
              <p className="font-sans text-sm md:text-base text-white mb-1 font-light tracking-wide">Location</p>
              <h2 className="font-display text-5xl md:text-[64px] text-white font-normal uppercase tracking-tight leading-tight">Ban<br/>dung</h2>
            </motion.div>
          </div>

          {/* Right Column / Bottom Right */}
          <div className="flex flex-col justify-end items-end text-right md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="font-display text-[40px] sm:text-[56px] md:text-[88px] leading-[1.05] text-white font-normal uppercase tracking-tighter mix-blend-difference"
            >
              <div className="mb-2">Visual</div>
              <div className="mb-2">Storyteller</div>
              <div></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Selected Works Section */}
      <section className="py-section px-6 md:px-margin-desktop max-w-[1440px] mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <p className="font-sans text-xs text-brand-on-surface-variant font-semibold uppercase tracking-widest mb-2">PORTFOLIO</p>
            <h2 className="font-display text-4xl font-bold uppercase">SELECTED WORKS</h2>
          </div>
          <button 
            onClick={() => onPageChange('portfolio')}
            className="font-sans text-xs font-bold uppercase tracking-widest border-b border-brand-primary pb-1 hidden md:block hover:opacity-70 transition-opacity"
          >
            VIEW ALL PROJECTS
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group cursor-pointer ${index === 1 ? 'md:mt-12' : ''}`}
            >
              <div className="aspect-[3/4] overflow-hidden mb-6 bg-brand-surface shadow-inner">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="font-sans text-xs text-brand-on-surface-variant font-semibold mb-1">{project.number} — {project.category}</p>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight">{project.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="bg-brand-surface py-section border-y border-brand-outline/30">
        <div className="px-6 md:px-margin-desktop max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-7">
            <p className="font-sans text-xs text-brand-on-surface-variant font-semibold uppercase tracking-widest mb-6">OUR VISION</p>
            <h2 className="font-display text-4xl md:text-[56px] leading-tight mb-8">
              WE TREAT THE LENS AS A HIGH-PRECISION TOOL FOR STORYTELLING.
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:border-l md:border-brand-outline md:pl-8">
            <p className="font-sans text-lg text-brand-on-surface-variant mb-8 leading-relaxed">
              The Frame is a multimedia environment where content remains the sole protagonist. We strip away the unnecessary to reveal the essential, creating digital experiences as curated as a physical monograph. Every pixel serves a functional purpose in the appreciation of the media.
            </p>
            <div className="h-px w-24 bg-brand-primary mb-8" />
            <p className="font-sans text-xs font-bold uppercase tracking-widest">EST. 2024 — GLOBAL REACH</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-section px-6 md:px-margin-desktop max-w-[1440px] mx-auto text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold uppercase mb-8">READY TO DEFINE YOUR FRAME?</h2>
          <p className="font-sans text-lg text-brand-on-surface-variant mb-12">
            Whether it's a commercial campaign or a cinematic narrative, our team is ready to bring your vision to life with precision and discipline.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6">
            <button className="w-full md:w-auto bg-brand-primary text-white px-12 py-5 font-sans text-xs font-bold uppercase tracking-widest hover:opacity-80 transition-opacity">
              BOOK A SESSION
            </button>
            <button className="w-full md:w-auto border border-brand-primary text-brand-primary px-12 py-5 font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-primary hover:text-white transition-all">
              DOWNLOAD MEDIA KIT
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
