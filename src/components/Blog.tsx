import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Clock, 
  User, 
  ArrowRight, 
  Tag, 
  TrendingUp, 
  Code,
  Flame
} from 'lucide-react';

export default function Blog() {
  
  const [selectedTag, setSelectedTag] = useState('All');

  const posts = [
    {
      title: "Optimizing Microservices Container Telemetry v4.2",
      excerpt: "Unpack latency drops down to 4ms using adaptive database pooling algorithms and parallel websocket triggers.",
      author: "Ankur Singh",
      readTime: "4 min read",
      date: "May 25, 2026",
      tag: "Cloud",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=60"
    },
    {
      title: "Designing Spatial Midi Envelopes for Ambient Soundscapes",
      excerpt: "Deep envelopement metrics and wave-shaping algorithms support custom virtual instrument spatialisation scales.",
      author: "Nisha Rao",
      readTime: "7 min read",
      date: "May 21, 2026",
      tag: "Audio",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60"
    },
    {
      title: "The Ultimate Guide to Custom Double-shot PBT Keycaps",
      excerpt: "Explore physical key layouts, premium legend printing, and custom neon translucent legends configurations.",
      author: "Rahul Roy",
      readTime: "5 min read",
      date: "May 18, 2026",
      tag: "Hardware",
      image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=400&auto=format&fit=crop&q=60"
    }
  ];

  const tags = ['All', 'Cloud', 'Audio', 'Hardware'];

  const filteredPosts = posts.filter(
    p => selectedTag === 'All' || p.tag === selectedTag
  );

  return (
    <div id="blog-viewport" className="space-y-8 font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-gray-900 to-gray-950 border border-white/5 shadow-xl">
        <div className="absolute top-0 right-10 w-32 h-32 bg-[#7b2ff7]/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BookOpen className="h-4 w-4 text-purple-400" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#7b2ff7]">Ankur Intel Logs</span>
            </div>
            <h1 className="text-3xl font-extrabold font-montserrat tracking-tight text-white leading-tight">
              Aether Core Chronicles
            </h1>
            <p className="text-xs text-gray-400 mt-2 font-medium max-w-sm">
              Discover engineering journals about server telemetry optimizers, ambient synthesizers, and hardware customizations.
            </p>
          </div>

          <div className="flex gap-1.5 flex-wrap">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1.5 rounded-xl font-mono text-[10.5px] font-bold border transition-all cursor-pointer ${
                  selectedTag === tag 
                    ? 'bg-purple-600 border-transparent text-white shadow-md' 
                    : 'bg-[#0f0f12] border-white/5 text-gray-400 hover:text-white'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Blog Cards list */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredPosts.map((post, idx) => (
          <div 
            key={idx}
            className="group rounded-2xl overflow-hidden bg-gradient-to-b from-[#15151a] to-[#0d0d0f] border border-white/5 hover:border-[#7b2ff7]/40 transition-all duration-300 shadow-md flex flex-col justify-between"
          >
            <div className="aspect-video relative overflow-hidden bg-black/40">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-108"
              />
              <span className="absolute top-3 left-3 px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-black/60 text-[#ff8800] uppercase">
                {post.tag}
              </span>
            </div>

            <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5 text-[10px] text-gray-500 font-semibold font-mono">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{post.author}</span>
                  </div>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-[#ff8800] transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-[11px] text-gray-400 leading-relaxed font-sans font-medium line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="text-[9.5px] font-mono text-gray-500 flex items-center gap-1 shrink-0">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
                <button
                  onClick={() => alert(`Opening complete article: "${post.title}"`)}
                  className="text-purple-400 hover:text-purple-300 font-bold flex items-center gap-1 cursor-pointer text-[10px] uppercase font-mono tracking-tight"
                >
                  Read Journal
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
