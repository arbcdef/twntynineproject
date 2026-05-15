import { motion } from 'motion/react';
import { useState } from 'react';

export default function Portfolio({ key }: { key?: string }) {
  const [filter, setFilter] = useState('ALL');
  
  const categories = ['ALL', 'COMMERCIAL', 'WEDDING', 'EVENT'];
  
  const items = [
    { id: 1, category: 'COMMERCIAL', title: 'The Monolith', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6nh0bOVMYiktu2sCDB4Cf5FiXr62FVA0YFWOjKJzwiYVWnXOwdCJJLq9Hjhz39ykDsIeT_6MFTDtAx7Lhbg6j55tevpxEShYuVokSkFd5fCGaOSAp0OxGf-52qFS11M6OcToafJKD58wlosS4loBNIANokZwdsYJqIgkdU4Bpr7FYOAr1yaFQvEzJXh3A873nWjUitmOA45aqqbe8Os0eIs73elcWYUjey7o4Xwq9p1XRBSWzh_pekhO7d8t2Zc80P-Nx55cl3JQ' },
    { id: 2, category: 'EVENT', title: 'Floral Study', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQgVgqpWBEllOC-h8d2LtkWBr6WiGoKJd2-e2l_cX-fgR3XvAnpjFAmGcKG7lDsQ7wWn21I_GpK2qoV2hvkvq0H9HGbvgA4Z9NMiFdlfXltOhAcd-4veSWQ6c1BaSxgIYEoAnb-lB8dzN4cB2NJ6OPeRtm12AUvv66h0NctjDWyMmdByrdGHV9k5S5iB2atq6SF3_mg-dXzCz2YjyiQWpzLiR1S_dCYP0G3_v5Rzif-tocjHfX1qw18lQVC-DqfUPfsjOAePAB-Qo' },
    { id: 3, category: 'WEDDING', title: 'Eternal Bond', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-SgL54e2bPKIVayHE2MXh_dM7MFgb0eS-FlGIp3J59OlDHGAiNaxP-qIxgbwA2nQysdw0cM3MQwjGWeGN988UgEzT6Dw4LTF_5GRouHbsoET874FU8JQzgjKB-GgBOE1jzYKdBKvEXLyrjZLXQ8BDibMJTxM61RfRrrTLpk4atv7KgOlV8fpGJVeNnuhsDUY0heCHe88di2GK8S4W0hQ3WLVNvjP3EpL3xVbj5Es4lw5dAlsnyKqG9DZBVn0Y2Ez_56rDDl5x2Bo' },
    { id: 4, category: 'COMMERCIAL', title: 'Urban Geometry', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaWfnRHt-bGtfweGZV7IpmV-tfVOBPykxv8km2LUYZyKl_Ql9UyWeq04buvUTBiRJBFc7tnONarQenCyLcc9Nk4rRUsD1npL8L480gOsOJdjeb1vCCXX27097ZjYua0IqR_-za-7oVEkzvVlkM9lAHT_i35zHeej9eYgWBYNHzhSHYE7K4GJ9O2vTAW71Zmi1ALd1vj-cmceBMR0rMdzpxmWv6rGpsr0VPQPWRyAiBPvQNTyx5ckz-EwDseOO_KU1qpv-OgNjrTpo' },
    { id: 5, category: 'ARCHITECTURE', title: 'Empty Hall', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZWyZtVh-VVIfpeDPjLullMivd4WqwLyF00gDKHZN6e6dVMgAHtMc4Uwuw0JSqvp7ps8EfwoYhgCIopT0uARiephpml5odSElY58yobCxGhCEy6S5y3tHq7DH1tCP6W4nwtRpbKwwh7vl5y6DaEVHd8-Ea33o_nDikG5BZ7DPF52R6-w0Ic0w3gNojtBSuB6g77wn25FsAzVBHEZpw7w60sU8LMPuqZPbh0rj_h0niWR97uzU5ihCEP9LJMK7mPvnWt9_mepGklfo' },
    { id: 6, category: 'COMMERCIAL', title: 'Craftsmanship', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAxyLYmKF4yyx37W_d0_BqCk0Mfs-WivKdW3y9ZMFn8eSfs4-XYr_MqjKC9tca83TOPbNYAFepLltOl8owF1sMr1cEXYd5BLVJFgExsKYCd7LcE0BEJKY24cUsrPYQV0nH-YDExkE7BtaS6X1iwW21PAZtsuFINGfE-iAqYQJk7AzlVYQKdyGSTbGIribcDPhwe2e2eNyDOSs3KfB3JaVpPfYEnpPVOuL7hMQNpl4iMSWb0JhkhpjO-t7OAEDZkALK7UBi0m0p_8g' },
  ];

  const filteredItems = filter === 'ALL' ? items : items.filter(item => item.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[140px] px-6 md:px-margin-desktop max-w-[1440px] mx-auto min-h-screen pb-section"
    >
      <header className="mb-16">
        <h1 className="font-display text-4xl md:text-6xl font-bold uppercase mb-8">
          CAPTURING MOMENTS<br />WITHIN THE FRAME.
        </h1>
        <div className="h-px w-24 bg-brand-primary mb-12" />
        
        <div className="flex flex-wrap gap-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-sans text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                filter === cat ? 'text-brand-primary border-b border-brand-primary pb-1' : 'text-brand-on-surface-variant hover:text-brand-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="aspect-square bg-brand-surface overflow-hidden cursor-pointer group"
          >
            <img 
              src={item.image} 
              alt={item.title} 
              className="w-full h-full object-cover grayscale group-hover:scale-110 group-hover:grayscale-0 transition-all duration-700" 
            />
          </motion.div>
        ))}
      </div>

      <div className="mt-section pt-section border-t border-brand-outline/30 text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold uppercase mb-8">HAVE A VISION?</h2>
        <p className="font-sans text-lg text-brand-on-surface-variant max-w-2xl mx-auto mb-12">
          We specialize in transforming conceptual ideas into high-precision visual narratives. Let's discuss your next project.
        </p>
        <button className="bg-brand-primary text-white px-12 py-5 font-sans text-xs font-bold uppercase tracking-widest hover:opacity-80 transition-opacity">
          START A PROJECT
        </button>
      </div>
    </motion.div>
  );
}
