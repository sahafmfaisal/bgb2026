import React, { useState } from 'react';
import { Camera, X, Image as ImageIcon } from 'lucide-react';
import { GALLERY_EDITIONS } from '../data/eventData';

export const GallerySection: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  const years = ['all', '2025', '2024', '2023', '2022', '2020'];

  const filteredEditions = selectedYear === 'all'
    ? GALLERY_EDITIONS
    : GALLERY_EDITIONS.filter(ed => ed.year === selectedYear);

  return (
    <section id="gallery" className="py-20 md:py-28 relative bg-[#0B091A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wide uppercase mb-3">
            <Camera className="w-3.5 h-3.5" />
            Legacy & Milestones
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Previous <span className="text-gradient-primary">Editions Gallery</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Explore moments from BGB editions in 2020, 2022, 2023, 2024, and 2025 celebrating our growing community impact.
          </p>
        </div>

        {/* Edition Year Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {years.map((yr) => (
            <button
              key={yr}
              onClick={() => setSelectedYear(yr)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                selectedYear === yr
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 scale-105'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {yr === 'all' ? 'All Editions (2020–2025)' : `BGB ${yr}`}
            </button>
          ))}
        </div>

        {/* Editions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEditions.map((edition) => (
            <div
              key={edition.year}
              className="rounded-2xl glass-card glass-card-hover border border-slate-800 overflow-hidden group flex flex-col justify-between"
            >
              <div
                className="relative h-60 overflow-hidden cursor-pointer"
                onClick={() => setLightboxImage({ src: edition.coverImage, caption: edition.title })}
              >
                <img
                  src={edition.coverImage}
                  alt={edition.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B091A] via-transparent to-transparent opacity-80" />
                
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-800 text-xs font-bold text-rose-300">
                  Edition {edition.year}
                </div>

                <div className="absolute bottom-3 right-3 p-2 rounded-lg bg-slate-950/80 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ImageIcon className="w-4 h-4 text-rose-400" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold font-heading text-white mb-2 group-hover:text-rose-300 transition-colors">
                  {edition.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {edition.description}
                </p>

                {/* Sub-gallery thumbnail previews */}
                <div className="grid grid-cols-4 gap-1.5 pt-3 border-t border-slate-800/80">
                  {edition.images.slice(0, 4).map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setLightboxImage({ src: img, caption: `${edition.title} — Photo ${idx + 1}` })}
                      className="h-12 rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity border border-slate-800"
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-in fade-in">
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition-colors z-50 border border-slate-700"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full flex flex-col items-center">
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="max-h-[75vh] w-auto object-contain rounded-2xl border border-slate-800 shadow-2xl"
            />
            <p className="mt-4 text-sm font-semibold text-rose-200 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800">
              {lightboxImage.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
