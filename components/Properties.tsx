import React from 'react';
import { Bed, Bath, Move, MapPin, ExternalLink, Heart } from 'lucide-react';

const Properties: React.FC = () => {
  const listings = [
    {
      title: "The Azure Penthouse",
      price: "$4,500/mo",
      address: "123 Sky Lane, Dallas, TX",
      beds: 3,
      baths: 3.5,
      sqft: "2,850",
      image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800",
      tag: "Luxury"
    },
    {
      title: "Oakwood Family Estate",
      price: "$3,200/mo",
      address: "742 Evergreen Terrace, Plano, TX",
      beds: 4,
      baths: 3,
      sqft: "3,400",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
      tag: "Family Home"
    },
    {
      title: "The Industrial Loft",
      price: "$2,100/mo",
      address: "900 Factory Way, Fort Worth, TX",
      beds: 1,
      baths: 1,
      sqft: "1,200",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      tag: "Modern"
    }
  ];

  return (
    <section id="listings" className="py-16 bg-white">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-4xl md:text-6xl font-black font-heading text-slate-900 tracking-tight">Available Residences</h2>
            <p className="text-xl md:text-2xl text-slate-600 font-medium">Discover your next home within our curated portfolio of North Texas properties.</p>
          </div>
          <button className="bg-[#003366] text-white px-10 py-4 rounded-2xl font-bold flex items-center hover:bg-blue-900 transition-all shadow-xl">
            View All 42 Listings
            <ExternalLink className="w-5 h-5 ml-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {listings.map((item, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl border border-slate-100">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-[#003366]">{item.tag}</div>
                <button className="absolute top-6 right-6 p-3 bg-white/90 backdrop-blur-md rounded-full text-slate-400 hover:text-red-500 transition-colors shadow-lg">
                  <Heart className="w-5 h-5" />
                </button>
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#003366]/90 backdrop-blur-md rounded-2xl text-white shadow-2xl">
                   <p className="text-2xl font-black mb-1">{item.price}</p>
                   <div className="flex items-center text-xs font-bold text-white/70">
                      <MapPin className="w-3 h-3 mr-1" />
                      {item.address}
                   </div>
                </div>
              </div>
              <div className="space-y-4 px-4">
                 <h3 className="text-2xl font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                 <div className="flex items-center space-x-6 text-slate-500 font-bold text-sm">
                    <div className="flex items-center"><Bed className="w-4 h-4 mr-2" /> {item.beds} Beds</div>
                    <div className="flex items-center"><Bath className="w-4 h-4 mr-2" /> {item.baths} Baths</div>
                    <div className="flex items-center"><Move className="w-4 h-4 mr-2" /> {item.sqft} SqFt</div>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;