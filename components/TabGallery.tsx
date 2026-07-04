'use client';

import { useState } from 'react';
import type { Region, Resort, Lodging, Pass } from '@/types';
import { mockRegions, mockResorts, mockLodgings, mockPasses } from '@/lib/mockData';

type TabType = 'regions' | 'lodging' | 'resorts' | 'passes';

interface TabGalleryProps {
  regions: Region[];
  resorts: Resort[];
  lodgings: Lodging[];
  passes: Pass[];
}

const tabLabels: Record<TabType, string> = {
  regions: 'Regions',
  lodging: 'Lodging',
  resorts: 'Resorts',
  passes: 'Passes',
};

export default function TabGallery({ regions, resorts, lodgings, passes }: TabGalleryProps) {
  const [activeTab, setActiveTab] = useState<TabType>('regions');

  const fallbackData = {
    regions: regions.length > 0 ? regions : mockRegions,
    lodging: lodgings.length > 0 ? lodgings : mockLodgings,
    resorts: resorts.length > 0 ? resorts : mockResorts,
    passes: passes.length > 0 ? passes : mockPasses,
  };

  const dataMap: Record<TabType, { data: unknown[]; type: string }> = {
    regions: { data: fallbackData.regions, type: 'region' },
    lodging: { data: fallbackData.lodging, type: 'lodging' },
    resorts: { data: fallbackData.resorts, type: 'resort' },
    passes: { data: fallbackData.passes, type: 'pass' },
  };

  const activeData = dataMap[activeTab].data;

  return (
    <section id="gallery" className="py-24 md:py-32 px-6 bg-[#F5F3EF]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="font-sans uppercase text-xs md:text-sm font-semibold tracking-[0.2em] text-[#111625]">
            Explore
          </span>
          <h2 className="font-serif font-light text-4xl md:text-5xl text-[#111625] mt-4 tracking-tight">
            Discover the Arctic
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-12 border-b border-[#E5E2DC] pb-4">
          {(Object.keys(tabLabels) as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-sans text-xs uppercase tracking-widest px-4 py-2 rounded-sm transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-[#111625] text-white'
                  : 'text-[#5A6275] hover:text-[#111625] hover:bg-[#E5E2DC]'
              }`}
            >
              {tabLabels[tab]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeData.length === 0 ? (
            <p className="font-sans font-light text-base text-[#5A6275]">No {activeTab} available.</p>
          ) : (
            activeData.map((item) => {
              const typedItem = item as Region & Resort & Lodging & Pass;
              return (
                <div
                  key={typedItem.id}
                  className="group cursor-pointer"
                >
                  <div className="overflow-hidden rounded-none">
                    <img
                      src={typedItem.image_url || 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=800&auto=format&fit=crop'}
                      alt={typedItem.name}
                      className="w-full h-64 md:h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 text-left">
                    <h3 className="font-serif text-xl text-[#111625] tracking-tight">{typedItem.name}</h3>
                    {typedItem.description && (
                      <p className="font-sans font-light text-sm text-[#5A6275] mt-2 line-clamp-2">
                        {typedItem.description}
                      </p>
                    )}
                    {'price' in typedItem && typedItem.price && (
                      <p className="font-sans text-sm text-[#111625] mt-2">
                        ${typedItem.price}
                        {'duration_days' in typedItem && typedItem.duration_days && ` / ${typedItem.duration_days} days`}
                      </p>
                    )}
                    {'price_per_night' in typedItem && typedItem.price_per_night && (
                      <p className="font-sans text-sm text-[#111625] mt-2">
                        ${typedItem.price_per_night} / night
                      </p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}