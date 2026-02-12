import React from 'react';
import { ViewType } from '../App';

interface BlogPreviewProps {
  onNavigate: (view: ViewType) => void;
}

const BlogPreview: React.FC<BlogPreviewProps> = ({ onNavigate }) => {
  const posts = [
    {
      title: "Maximizing ROI: Interior Design Trends for 2024",
      excerpt: "From smart-home integrations to sustainable materials, find out which upgrades drive the most rent growth.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000",
      date: "May 12, 2024"
    },
    {
      title: "Understanding Residential Compliance in Modern Markets",
      excerpt: "Stay ahead of legal shifts. We break down the most recent changes in tenancy laws and what they mean for you.",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000",
      date: "May 08, 2024"
    },
    {
      title: "Local Market Spotlight: The Rise of Suburban Luxury",
      excerpt: "Discover why high-end investors are shifting focus toward emerging suburban hubs this year.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000",
      date: "May 03, 2024"
    }
  ];

  return (
    <section id="blog" className="py-10 bg-white">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-slate-900 tracking-tight">Noventra Insights</h2>
            <p className="text-xl md:text-2xl text-slate-600 font-medium">Your weekly digest of property management excellence and market updates.</p>
          </div>
          <button 
            onClick={() => onNavigate('resources')}
            className="text-blue-600 font-bold text-lg flex items-center hover:underline group pb-2"
          >
            View All Resources
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 7l5 5m0 0l-5 5m5-5H6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <article key={i} className="group cursor-pointer" onClick={() => onNavigate('blog')}>
              <div className="aspect-[3/2] rounded-[2.5rem] overflow-hidden mb-6 shadow-xl border border-slate-50">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="space-y-4">
                <p className="text-xs font-black text-blue-600 uppercase tracking-widest">{post.date}</p>
                <h3 className="text-2xl font-bold font-heading text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-lg text-slate-500 line-clamp-2 leading-relaxed font-medium">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;