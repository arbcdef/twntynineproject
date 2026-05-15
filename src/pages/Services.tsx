import { motion } from 'motion/react';
import { Check, Plus, X } from 'lucide-react';

export default function Services({ key }: { key?: string }) {
  const plans = [
    {
      id: 1,
      category: 'CATEGORY 01',
      title: 'COMMERCIAL FILM',
      features: ['PRE-PRODUCTION & SCRIPTING', '4K CINEMA CAPTURE', 'PROFESSIONAL COLOR GRADE', 'LICENSING RIGHTS'],
      price: '$4,500',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZWyZtVh-VVIfpeDPjLullMivd4WqwLyF00gDKHZN6e6dVMgAHtMc4Uwuw0JSqvp7ps8EfwoYhgCIopT0uARiephpml5odSElY58yobCxGhCEy6S5y3tHq7DH1tCP6W4nwtRpbKwwh7vl5y6DaEVHd8-Ea33o_nDikG5BZ7DPF52R6-w0Ic0w3gNojtBSuB6g77wn25FsAzVBHEZpw7w60sU8LMPuqZPbh0rj_h0niWR97uzU5ihCEP9LJMK7mPvnWt9_mepGklfo'
    },
    {
      id: 2,
      category: 'CATEGORY 02',
      title: 'WEDDING STORY',
      features: ['10 HOURS COVERAGE', 'HIGH-RES DIGITAL GALLERY', 'FINE ART PRINT CREDIT', 'ENGAGEMENT SESSION'],
      price: '$3,200',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-SgL54e2bPKIVayHE2MXh_dM7MFgb0eS-FlGIp3J59OlDHGAiNaxP-qIxgbwA2nQysdw0cM3MQwjGWeGN988UgEzT6Dw4LTF_5GRouHbsoET874FU8JQzgjKB-GgBOE1jzYKdBKvEXLyrjZLXQ8BDibMJTxM61RfRrrTLpk4atv7KgOlV8fpGJVeNnuhsDUY0heCHe88di2GK8S4W0hQ3WLVNvjP3EpL3xVbj5Es4lw5dAlsnyKqG9DZBVn0Y2Ez_56rDDl5x2Bo'
    },
    {
      id: 3,
      category: 'CATEGORY 03',
      title: 'EVENT COVERAGE',
      features: ['HALF/FULL DAY RATES', 'NEXT-DAY SOCIAL EDITS', 'COMPLETE MEDIA LIBRARY', 'MULTI-CAMERA SETUP'],
      price: '$1,800',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQgVgqpWBEllOC-h8d2LtkWBr6WiGoKJd2-e2l_cX-fgR3XvAnpjFAmGcKG7lDsQ7wWn21I_GpK2qoV2hvkvq0H9HGbvgA4Z9NMiFdlfXltOhAcd-4veSWQ6c1BaSxgIYEoAnb-lB8dzN4cB2NJ6OPeRtm12AUvv66h0NctjDWyMmdByrdGHV9k5S5iB2atq6SF3_mg-dXzCz2YjyiQWpzLiR1S_dCYP0G3_v5Rzif-tocjHfX1qw18lQVC-DqfUPfsjOAePAB-Qo'
    }
  ];

  const features = [
    { name: '4K Cinema Resolution', comm: 'check', wedd: 'check', event: 'cross' },
    { name: 'Commercial Usage Rights', comm: 'check', wedd: 'cross', event: 'check' },
    { name: 'Professional Sound Mixing', comm: 'check', wedd: 'check', event: 'check' },
    { name: 'Aerial / Drone Footage', comm: 'plus', wedd: 'check', event: 'plus' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[140px] px-6 md:px-margin-desktop max-w-[1440px] mx-auto min-h-screen pb-section"
    >
      <header className="mb-20">
        <h1 className="font-display text-4xl md:text-6xl font-bold uppercase mb-8">
          SERVICES & PRICING
        </h1>
        <p className="font-sans text-lg text-brand-on-surface-variant max-w-2xl leading-relaxed">
          Transparent investments for high-precision multimedia storytelling. 
          From commercial narratives to intimate celebrations, every frame is 
          crafted with discipline and creative excellence.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-section">
        {plans.map((plan) => (
          <div key={plan.id} className="border border-brand-outline/30 bg-white">
            <div className="aspect-[16/9] overflow-hidden">
               <img src={plan.image} alt={plan.title} className="w-full h-full object-cover grayscale" />
            </div>
            <div className="p-8">
              <span className="font-sans text-xs font-semibold text-brand-on-surface-variant uppercase tracking-widest block mb-1">{plan.category}</span>
              <h3 className="font-display text-2xl font-bold uppercase mb-8 leading-tight">{plan.title}</h3>
              
              <ul className="space-y-4 mb-12">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex justify-between items-center text-[10px] font-bold tracking-widest text-brand-on-surface-variant">
                    {feature}
                    <Check size={14} className="text-brand-primary" />
                  </li>
                ))}
              </ul>
              
              <div className="pt-8 border-t border-brand-outline/30 mb-8">
                <span className="font-sans text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-widest block mb-1">STARTING AT</span>
                <span className="font-display text-2xl font-bold">{plan.price} USD</span>
              </div>
              
              <button className="w-full border border-brand-primary py-4 font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-primary hover:text-white transition-all">
                SELECT PLAN
              </button>
            </div>
          </div>
        ))}
      </div>

      <section className="mb-section">
        <h2 className="font-display text-2xl font-bold uppercase mb-12">DELIVERABLE FRAMEWORK</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-t border-brand-primary">
                <th className="py-6 text-left font-sans text-[10px] font-bold uppercase tracking-widest text-brand-on-surface-variant">SERVICE FEATURE</th>
                <th className="py-6 text-center font-sans text-[10px] font-bold uppercase tracking-widest text-brand-on-surface-variant">COMMERCIAL</th>
                <th className="py-6 text-center font-sans text-[10px] font-bold uppercase tracking-widest text-brand-on-surface-variant">WEDDING</th>
                <th className="py-6 text-center font-sans text-[10px] font-bold uppercase tracking-widest text-brand-on-surface-variant">EVENT</th>
              </tr>
            </thead>
            <tbody className="border-t border-brand-outline">
              {features.map((f) => (
                <tr key={f.name} className="border-b border-brand-outline/30">
                  <td className="py-6 font-sans text-sm">{f.name}</td>
                  <td className="py-6 text-center">
                    <div className="flex justify-center">
                      {f.comm === 'check' && <Check size={16} />}
                      {f.comm === 'plus' && <Plus size={16} />}
                      {f.comm === 'cross' && <X size={16} className="opacity-20" />}
                    </div>
                  </td>
                  <td className="py-6 text-center">
                    <div className="flex justify-center">
                      {f.wedd === 'check' && <Check size={16} />}
                      {f.wedd === 'plus' && <Plus size={16} />}
                      {f.wedd === 'cross' && <X size={16} className="opacity-20" />}
                    </div>
                  </td>
                  <td className="py-6 text-center">
                    <div className="flex justify-center">
                      {f.event === 'check' && <Check size={16} />}
                      {f.event === 'plus' && <Plus size={16} />}
                      {f.event === 'cross' && <X size={16} className="opacity-20" />}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-brand-primary text-white p-12 md:p-24 text-center">
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase mb-12">LET'S FRAME YOUR VISION.</h2>
        <button className="bg-white text-brand-primary px-12 py-5 font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-surface transition-colors">
          START A CONVERSATION
        </button>
      </section>
    </motion.div>
  );
}
