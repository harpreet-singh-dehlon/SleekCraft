import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Compass, ExternalLink, Calendar } from 'lucide-react';
import { SHOWROOMS } from '../data/kitchenData';

interface GoogleMapsSectionProps {
  onBookConsultation: (locationName?: string) => void;
}

export const GoogleMapsSection: React.FC<GoogleMapsSectionProps> = ({ onBookConsultation }) => {
  const [activeShowroom, setActiveShowroom] = useState(SHOWROOMS[0]);

  return (
    <section id="showrooms" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest">Visit Experience Centers</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Interactive Showroom Locator & Google Maps</h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Touch real acrylic swatches, test German soft-close drawers, and step into our 3D VR simulation studios.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Showroom Selector List */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Select Experience Center:</p>
            
            {SHOWROOMS.map((room) => {
              const isSelected = activeShowroom.id === room.id;
              return (
                <div
                  key={room.id}
                  onClick={() => setActiveShowroom(room)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 border-amber-500 shadow-xl ring-1 ring-amber-500/30'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-base font-bold text-white flex items-center gap-2">
                        <MapPin className={`w-4 h-4 ${isSelected ? 'text-amber-400' : 'text-slate-500'}`} />
                        {room.name}
                      </h4>
                      <p className="text-xs text-amber-400 font-medium mt-0.5">{room.city}</p>
                    </div>
                    {isSelected && (
                      <span className="text-[10px] bg-amber-500 text-slate-950 font-extrabold px-2 py-0.5 rounded">
                        Active
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">{room.address}</p>

                  <div className="pt-3 mt-3 border-t border-slate-800/80 grid grid-cols-1 gap-1.5 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-amber-400" /> {room.phone}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-amber-400" /> {room.hours}</span>
                  </div>

                  <div className="pt-3 mt-2 flex items-center gap-3">
                    <button
                      onClick={(e) => { e.stopPropagation(); onBookConsultation(`Showroom Visit: ${room.name}`); }}
                      className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
                    >
                      Book Visit
                    </button>

                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(room.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-semibold text-slate-300 hover:text-amber-400 flex items-center gap-1"
                    >
                      <span>Directions</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Right Simulated Map Canvas / Embed */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl relative min-h-[420px]">
            
            {/* Embedded Google Maps iFrame view or styled interactive pin map */}
            <div className="relative w-full h-[360px] sm:h-[420px] bg-slate-900">
              <iframe
                title="Google Maps Showroom Location"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                loading="lazy"
                allowFullScreen
                src={`https://maps.google.com/maps?q=${activeShowroom.lat},${activeShowroom.lng}&z=14&output=embed`}
              />

              {/* Map Floating Card */}
              <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-xs p-4 rounded-xl bg-slate-900/95 border border-slate-800 backdrop-blur-md shadow-2xl space-y-2">
                <span className="text-[10px] uppercase font-mono text-amber-400 font-bold tracking-wider">Showroom Pin</span>
                <h4 className="text-sm font-bold text-white">{activeShowroom.name}</h4>
                <p className="text-xs text-slate-300">{activeShowroom.address}</p>
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] text-amber-400 font-medium">Open Today</span>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(activeShowroom.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-bold text-white bg-slate-800 px-2.5 py-1 rounded border border-slate-700 flex items-center gap-1"
                  >
                    <Navigation className="w-3 h-3 text-amber-400" />
                    <span>Navigate</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Showroom Photo Ribbon */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={activeShowroom.image}
                  alt={activeShowroom.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-12 rounded-lg object-cover border border-slate-800"
                />
                <div>
                  <p className="text-xs font-bold text-white">{activeShowroom.name}</p>
                  <p className="text-[10px] text-slate-400">VR Studio & Swatch Lounge Available</p>
                </div>
              </div>

              <button
                onClick={() => onBookConsultation(`VR Tour at ${activeShowroom.name}`)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs whitespace-nowrap shadow-md"
              >
                Schedule VR Visit
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
