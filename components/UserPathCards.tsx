import React from 'react';
import { Home, TrendingUp, Search, Key, ArrowRight } from 'lucide-react';
import { UserType } from '../types';

interface UserPathCardsProps {
  onAction: () => void;
}

const UserPathCards: React.FC<UserPathCardsProps> = ({ onAction }) => {
  const paths = [
    {
      type: UserType.OWNER,
      title: "I'm an Owner",
      description: "Looking for expert property management services that maximize ROI and minimize stress.",
      icon: <Home className="w-8 h-8" />,
      color: "bg-blue-600",
      accent: "text-blue-600"
    },
    {
      type: UserType.INVESTOR,
      title: "I'm an Investor",
      description: "Searching for opportunities to grow and optimize my real estate portfolio with scale.",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "bg-teal-500",
      accent: "text-teal-500"
    },
    {
      type: UserType.PROSPECTIVE_TENANT,
      title: "I'm a Prospective Tenant",
      description: "Hunting for the perfect rental home in the best local neighborhoods with easy leasing.",
      icon: <Search className="w-8 h-8" />,
      color: "bg-orange-500",
      accent: "text-orange-500"
    },
    {
      type: UserType.CURRENT_TENANT,
      title: "I'm a Current Tenant",
      description: "Access my portal to pay rent, submit maintenance requests, or review documents.",
      icon: <Key className="w-8 h-8" />,
      color: "bg-green-600",
      accent: "text-green-600"
    }
  ];

  return (
    <section id="portals" className="py-12 max-w-[1800px] mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {paths.map((path, index) => (
          <div 
            key={index}
            onClick={onAction}
            className="group p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col h-full"
          >
            <div className={`${path.color} w-20 h-20 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg transform group-hover:scale-110 transition-transform`}>
              {path.icon}
            </div>
            <h3 className="text-2xl font-bold font-heading text-slate-900 mb-4">{path.title}</h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed flex-grow">
              {path.description}
            </p>
            <div className={`flex items-center text-lg font-bold ${path.accent} group-hover:translate-x-2 transition-transform mt-auto`}>
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UserPathCards;