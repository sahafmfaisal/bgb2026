import React, { useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_EDITIONS } from '../data/eventData';

export const GallerySection: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  const years = ['all', '2025', '2024', '2023', '2022', '2020'];

  const filteredEditions = selectedYear === 'all'
    ? GALLERY_EDITIONS
    : GALLERY_EDITIONS.filter(ed => ed.year === selectedYear);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-slate-50 dark:bg-[#0B091A] border-t border-slate-200 dark:border-white/[0.05] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-violet-600 dark:text-violet-400 mb-3">
              Legacy & Milestones
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
              Previous Editions
            </h2>
          </div>
          {/* Year Filter Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {years.map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  selectedYear === yr
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.07]'
                }`}
              >
                {yr === 'all' ? 'All' : yr}
              </button>
            ))}
          </div>
        </div>

        {/* Editions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEditions.map((edition) => (
            <div
              key={edition.year}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.07] hover:border-slate-300 dark:hover:border-white/[0.14] transition-all duration-300 shadow-sm dark:shadow-none flex flex-col justify-between"
            >
              {/* Cover Image */}
              <div
                className="relative h-52 overflow-hidden cursor-pointer bg-slate-900"
                onClick={() => setLightboxImage({ src: edition.coverImage, caption: edition.title })}
              >
                <img
                  src={edition.coverImage}
                  alt={edition.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold text-violet-300 border border-violet-500/20">
                  BGB {edition.year}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                    {edition.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {edition.description}
                  </p>
                </div>

                {/* Sub-gallery thumbnails */}
                <div className="grid grid-cols-4 gap-1.5 pt-3 border-t border-slate-100 dark:border-white/[0.05]">
                  {edition.images.slice(0, 4).map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setLightboxImage({ src: img, caption: `${edition.title} — ${idx + 1}` })}
                      className="h-10 rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity border border-slate-200 dark:border-white/[0.07]"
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
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full bg-white/[0.1] hover:bg-white/[0.2] text-white transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-4xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="max-h-[75vh] mx-auto object-contain rounded-2xl border border-white/[0.1] shadow-2xl"
            />
            <p className="mt-4 text-sm font-semibold text-slate-200">{lightboxImage.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};
