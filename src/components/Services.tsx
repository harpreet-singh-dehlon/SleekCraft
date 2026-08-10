import React, { useState } from 'react';
import { Layers, Wrench, Shield, Smartphone, PenTool, Sparkles, ArrowRight, CheckCircle } from 'lucide-react';

interface ServicesProps {
  onBookConsultation: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onBookConsultation }) => {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      icon: Layers,
      title: 'Modular Kitchen Design & Layouts',
      subtitle: 'Custom Island, L-Shape, U-Shape, & Parallel Solutions',
      description: 'End-to-end custom kitchen architecture engineered around your room dimensions, plumbing, and electrical layouts. Includes handleless Gola profiles, acrylic finishes, and quartz countertops.',
      details: [
        '3D photorealistic CAD & VR walkthroughs',
        'Boiling water resistant (BWR) marine grade plywood',
        'Ergonomic golden triangle workflow planning',
        'Over 50+ matte, gloss, & wood veneer finish choices'
      ]
    },
    {
      id: 2,
      icon: Wrench,
      title: 'Smart Storage & Tall Pantry Systems',
      subtitle: 'Pull-out pantries, corner carousels & cutlery organizers',
      description: 'Turn unused vertical niches and awkward corner spaces into high-capacity organized storage. Featuring heavy-duty tandem drawers and soft-closing pullout baskets.',
      details: [
        '12-tray hydraulic tall pantry towers (120kg capacity)',
        'S-Shape corner swing-out carousels',
        'Under-sink moisture-proof aluminum trays & trash sorters',
        'Modular wooden cutlery & spice bottle inserts'
      ]
    },
    {
      id: 3,
      icon: Smartphone,
      title: 'Built-in Smart Appliance Integration',
      subtitle: 'Seamless housing for hobs, chimneys, ovens & wine chillers',
      description: 'Flush-mounted appliance cutouts engineered into your kitchen cabinetry for a sleek, unbroken aesthetic. Compatible with all major international appliance brands.',
      details: [
        'Gesture & sensor controlled kitchen chimneys',
        'Induction cooktop & gas hob flush fitment',
        'Built-in microwave & convection oven tall towers',
        'Hidden dishwasher cabinet paneling'
      ]
    },
    {
      id: 4,
      icon: PenTool,
      title: 'Custom Wardrobes & Living Cabinetry',
      subtitle: 'Sliding glass wardrobes, TV units & bar counters',
      description: 'Extend SleekCraft luxury craftsmanship to your entire home. Floor-to-ceiling sliding wardrobes, lacquer TV backdrops, and accent living room bar cabinetry.',
      details: [
        'Anodized aluminum sliding door profiles with tinted glass',
        'Sensor LED interior wardrobe lighting strips',
        'Custom jewelry drawer organizers with velvet lining',
        'Modular home office & study unit integrations'
      ]
    },
    {
      id: 5,
      icon: Sparkles,
      title: '3D VR In-Home Consultation',
      subtitle: 'Experience your future kitchen in photorealistic 3D VR',
      description: 'Our design consultants bring VR headsets and physical material swatch cases directly to your home. See immediate layout changes and price updates live.',
      details: [
        'Onsite micrometer laser floor measurement',
        'Real-time material and color swatch comparison',
        'Instant itemized budget calculation',
        'No obligation 100% free consultation session'
      ]
    },
    {
      id: 6,
      icon: Shield,
      title: 'Kitchen Renovation & Upgrade Service',
      subtitle: 'Replace tired shutters, hinges & countertops without full civil work',
      description: 'Upgrade your existing kitchen structure with modern soft-close German drawers, anti-scratch acrylic door shutters, and durable quartz slabs in under 7 days.',
      details: [
        'Fast 7-day shutter & drawer replacement',
        'Upgrade standard hinges to German Blum soft-close',
        'Countertop resurfacing & sink replacement',
        'Includes 5-year warranty on upgraded hardware'
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest">End-to-End Solutions</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Our Specialized Modular Services</h2>
          <p className="text-slate-300 text-sm sm:text-base">
            From single pantry upgrades to complete luxury home interior handovers.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            const isExpanded = selectedService === service.id;

            return (
              <div
                key={service.id}
                className={`p-7 rounded-2xl transition-all duration-300 border flex flex-col justify-between ${
                  isExpanded
                    ? 'bg-slate-800 border-amber-500 shadow-2xl shadow-amber-500/10'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-800/80'
                }`}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-5">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{service.title}</h3>
                  <p className="text-xs text-amber-400 font-medium mb-3">{service.subtitle}</p>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">{service.description}</p>

                  {/* Bullet points */}
                  <div className="space-y-2 pt-3 border-t border-slate-800/80">
                    {service.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedService(isExpanded ? null : service.id)}
                    className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Hide Details' : 'View Spec Summary'}</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </button>

                  <button
                    onClick={onBookConsultation}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors"
                  >
                    Book Service
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
