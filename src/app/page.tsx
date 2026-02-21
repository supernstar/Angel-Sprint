import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Carousel from '@/components/Carousel';
import CommunityElements from '@/components/CommunityElements';
import NetworkGrid from '@/components/NetworkGrid';

const actorsChoiceShows = [
  {
    id: 'his-only-son',
    title: 'His Only Son',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2669&auto=format&fit=crop',
    tags: ['Drama', 'Historical']
  },
  {
    id: 'cabrini',
    title: 'Cabrini',
    image: 'https://images.unsplash.com/photo-1524850011238-e3d235c7d4c9?q=80&w=2670&auto=format&fit=crop',
    tags: ['Biography', 'Drama']
  },
  {
    id: 'homestead',
    title: 'Homestead',
    image: 'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?q=80&w=2680&auto=format&fit=crop',
    tags: ['Thriller', 'Action']
  },
  {
    id: 'truth-and-conviction',
    title: 'Truth & Conviction',
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2671&auto=format&fit=crop',
    tags: ['Documentary', 'History']
  }
];

const trendingShows = [
  {
    id: 'studio-c',
    title: 'Studio C',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2669&auto=format&fit=crop',
    tags: ['Comedy', 'Sketch', 'Family']
  },
  {
    id: 'the-chosen',
    title: 'The Chosen',
    image: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?q=80&w=2670&auto=format&fit=crop',
    tags: ['Drama', 'Historical']
  },
  {
    id: 'dry-bar',
    title: 'Dry Bar Comedy',
    image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=2670&auto=format&fit=crop',
    tags: ['Stand-Up', 'Clean Comedy']
  },
  {
    id: 'sound-of-freedom',
    title: 'Sound of Freedom',
    image: 'https://images.unsplash.com/photo-1440407876336-62333a6f010f?q=80&w=2674&auto=format&fit=crop',
    tags: ['Action', 'Thriller']
  }
];

const earlyAccessShows = [
  {
    id: 'demon-slayer',
    title: 'Demon Slayer',
    image: 'https://images.unsplash.com/photo-1614583224978-f05ce51ef5fa?q=80&w=2727&auto=format&fit=crop',
    tags: ['Anime', 'Action', 'Featured']
  },
  {
    id: 'the-shift',
    title: 'The Shift',
    image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop',
    tags: ['Sci-Fi', 'Feature Film']
  },
  {
    id: 'tuttle-twins',
    title: 'Tuttle Twins',
    image: 'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?q=80&w=2674&auto=format&fit=crop',
    tags: ['Kids', 'Educational']
  }
];

const animationShows = [
  {
    id: 'girl-leapt',
    title: 'The Girl Who Leapt Through Time',
    image: 'https://images.unsplash.com/photo-1578632749014-ca77efd052eb?q=80&w=2670&auto=format&fit=crop',
    tags: ['Anime', 'Sci-Fi', 'Romance']
  },
  {
    id: 'david',
    title: 'David',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop',
    tags: ['Animation', 'Epic']
  },
  {
    id: 'freelancers',
    title: 'Freelancers',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop',
    tags: ['Comedy', 'Sitcom']
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main className="pb-24">
        {/* Full width hero */}
        <Hero />

        {/* Carousels container */}
        <div className="max-w-7xl mx-auto -mt-10 relative z-30">
          <Carousel title="Actor's Choice" shows={actorsChoiceShows} />
          <Carousel title="Trending on Angel" shows={trendingShows} />
          <Carousel title="Early Access" shows={earlyAccessShows} />
          <Carousel title="Comedy & Animation" shows={animationShows} />
        </div>

        {/* Talent Network Grid */}
        <NetworkGrid />

        {/* Community Section */}
        <CommunityElements />
      </main>

      {/* Simple Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 text-center">
        <div className="flex justify-center items-center gap-2 mb-4">
          <div className="w-6 h-6 bg-brand-accent rounded-sm flex items-center justify-center">
            <span className="text-slate-900 font-bold text-xs leading-none">a</span>
          </div>
          <span className="font-bold text-lg tracking-wide text-white">ANGEL</span>
        </div>
        <p className="text-slate-500 text-sm">© 2026 Angel Studios clone mockup. For demonstration purposes only.</p>
      </footer>
    </div>
  );
}
