import { motion } from 'motion/react';

export default function About({ key }: { key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[140px] px-6 md:px-margin-desktop max-w-[1440px] mx-auto min-h-screen pb-section"
    >
      <header className="mb-section">
        <h1 className="font-display text-4xl md:text-6xl font-bold uppercase mb-8">STUDIO PROFILE</h1>
        <div className="h-px w-24 bg-brand-primary" />
      </header>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-section">
        <div className="md:col-span-7">
          <div className="aspect-video overflow-hidden bg-brand-surface mb-12 shadow-inner">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCA54GoSrhSTJsKfExMy1xbof-sAXNLG5YWlkOy6OQaODVgrGG7zKRqpNhwrUoSaQg1ARvq7e9E-mL8NqFMBA9BdaGH6OhUlyIx3ujY5WoHG6CWFxsREq2_QFyctxvlMUpiKfAFnX1E9Ws_4y1QHHod50Ymq7Bt0eYLW6xnc_6jHC995Mp8coLlAcDW4M0cEWe38yABrCx37jbIzxHWgDjXVnZ-A0ajFDF75FunzFMnXZ9f-6n1kUeJIuaVpyIIMGXPpleJeoJSLBE" 
              alt="Studio Environment" 
              className="w-full h-full object-cover grayscale transition-transform duration-1000 hover:scale-105" 
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <p className="font-sans text-xl leading-relaxed text-brand-on-surface">
                twntynine is a premier multidisciplinary studio operating at the intersection of high-fashion cinematography and architectural precision.
              </p>
              <p className="font-sans text-brand-on-surface-variant leading-relaxed">
                We are a collective of visionaries, technical experts, and narrative architects. Our work transcends mere documentation, aiming instead to define the visual standards of the contemporary luxury landscape through meticulous craftsmanship.
              </p>
            </div>
            <div className="md:border-l md:border-brand-outline md:pl-8">
              <span className="font-sans text-xs font-bold text-brand-secondary uppercase tracking-widest block mb-4">CAPABILITIES</span>
              <ul className="font-sans text-xs font-bold space-y-2 uppercase tracking-widest text-brand-on-surface">
                <li>CREATIVE DIRECTION</li>
                <li>CINEMATOGRAPHY</li>
                <li>ARCHITECTURAL PHOTOGRAPHY</li>
                <li>BRAND IDENTITY</li>
                <li>SPATIAL DESIGN</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="md:col-span-4 md:col-start-9 flex flex-col justify-end">
          <div className="aspect-[3/4] overflow-hidden mb-8 bg-brand-surface shadow-inner">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDG0FiJy9-pFHf3nl_PnhwkXJttRoGqjT2wQn4GhaplfaFSboT8Y0fn5ruQTN2btxDRYHsZKEJMwdYnk65t9Bl7NpDCBAO3QhbQHo1bc1uJsEFwOPIJUiIi7keGSteQd2okDS_EGL4JO-bSzI24Rj_VoYRywUd6Ae0XzvadHmGcb76nW_ctDaGi1ps02NMCB2P_A40lD-do_jeySZKBh8BTbbvsQod7mP2P_s4Os-tfA-oxpmBWKz_JUonTxSt1IqCSh4Efr0T5VX8" 
              alt="The Collective" 
              className="w-full h-full object-cover grayscale" 
            />
          </div>
          <h3 className="font-display text-2xl font-bold uppercase mb-4">THE COLLECTIVE</h3>
          <p className="font-sans text-brand-on-surface-variant leading-relaxed">
            Rather than a singular voice, twntynine represents a unified frequency. We leverage global perspectives to deliver surgical execution for partners who demand distinction.
          </p>
        </div>
      </section>

      <section className="bg-white py-section mb-section border-y border-brand-outline/20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-3">
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase sticky top-32">OUR<br />WORKFLOW</h2>
          </div>
          <div className="md:col-span-8 md:col-start-5 space-y-24">
            {[
              { id: '01', title: 'DISCOVERY & STRATEGY', desc: 'We begin with intense immersion into the brand’s DNA. Every project starts with a rigorous conceptual framework designed to align visual output with commercial objectives.' },
              { id: '02', title: 'EXECUTION & CRAFT', desc: 'Our production phase is marked by surgical precision. We utilize state-of-the-art technology to capture the nuances of light, texture, and movement in their purest form.' },
              { id: '03', title: 'REFINEMENT & DELIVERY', desc: 'Perfection is found in the final percentage. Our post-production suite ensures every frame meets the twntynine standard of excellence before it enters the global stage.' }
            ].map(step => (
              <div key={step.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-brand-outline pt-8">
                <span className="md:col-span-2 font-display text-2xl font-bold opacity-20">{step.id}</span>
                <div className="md:col-span-10">
                  <h4 className="font-display text-xl font-bold uppercase mb-4">{step.title}</h4>
                  <p className="font-sans text-lg text-brand-on-surface-variant max-w-xl leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-gutter mb-section">
        <div className="aspect-square bg-brand-surface relative group overflow-hidden">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQgVgqpWBEllOC-h8d2LtkWBr6WiGoKJd2-e2l_cX-fgR3XvAnpjFAmGcKG7lDsQ7wWn21I_GpK2qoV2hvkvq0H9HGbvgA4Z9NMiFdlfXltOhAcd-4veSWQ6c1BaSxgIYEoAnb-lB8dzN4cB2NJ6OPeRtm12AUvv66h0NctjDWyMmdByrdGHV9k5S5iB2atq6SF3_mg-dXzCz2YjyiQWpzLiR1S_dCYP0G3_v5Rzif-tocjHfX1qw18lQVC-DqfUPfsjOAePAB-Qo" alt="Berlin Studio" className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 transition-opacity" />
          <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
            <span className="text-white font-sans text-xs font-bold uppercase tracking-widest">Berlin Studio</span>
          </div>
        </div>
        <div className="aspect-square bg-brand-surface p-8 flex flex-col justify-center border border-brand-outline/30">
          <span className="font-sans text-[10px] font-bold text-brand-secondary uppercase mb-2">HONORS</span>
          <h5 className="font-sans text-xs font-bold uppercase">Vogue Visionary 2023</h5>
        </div>
        <div className="aspect-square bg-brand-surface relative group overflow-hidden">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-SgL54e2bPKIVayHE2MXh_dM7MFgb0eS-FlGIp3J59OlDHGAiNaxP-qIxgbwA2nQysdw0cM3MQwjGWeGN988UgEzT6Dw4LTF_5GRouHbsoET874FU8JQzgjKB-GgBOE1jzYKdBKvEXLyrjZLXQ8BDibMJTxM61RfRrrTLpk4atv7KgOlV8fpGJVeNnuhsDUY0heCHe88di2GK8S4W0hQ3WLVNvjP3EpL3xVbj5Es4lw5dAlsnyKqG9DZBVn0Y2Ez_56rDDl5x2Bo" alt="NYC Annex" className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 transition-opacity" />
          <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
            <span className="text-white font-sans text-xs font-bold uppercase tracking-widest">NYC Annex</span>
          </div>
        </div>
        <div className="aspect-square bg-brand-surface p-8 flex flex-col justify-center border border-brand-outline/30">
          <span className="font-sans text-[10px] font-bold text-brand-secondary uppercase mb-2">HONORS</span>
          <h5 className="font-sans text-xs font-bold uppercase">Cannes Gold Lens 2022</h5>
        </div>
      </section>
    </motion.div>
  );
}
