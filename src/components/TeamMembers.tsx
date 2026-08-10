import React from 'react';
import { Linkedin, Mail, Award, Sparkles } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/kitchenData';

interface TeamMembersProps {
  onBookConsultation: (details?: string) => void;
}

export const TeamMembers: React.FC<TeamMembersProps> = ({ onBookConsultation }) => {
  return (
    <section className="py-20 bg-slate-950 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest">Master Artisans & Designers</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Meet Our Engineering & Design Leadership</h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Backed by international architects, ergonomic specialists, and German hardware veterans.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/30 transition-all flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-slate-950 border border-slate-800">
                  <img
                    src={member.image}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 bg-slate-950/90 text-amber-300 text-[10px] px-2 py-1 rounded font-bold border border-slate-800">
                    {member.experience} Exp.
                  </div>
                </div>

                <h3 className="text-base font-bold text-white">{member.name}</h3>
                <p className="text-xs text-amber-400 font-medium mt-0.5">{member.role}</p>
                <p className="text-[11px] text-slate-400 mt-2 line-clamp-3">{member.bio}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => onBookConsultation(`Consultation request with ${member.name} (${member.role})`)}
                  className="text-[11px] font-bold text-amber-400 hover:text-amber-300"
                >
                  Book Session →
                </button>

                <div className="flex items-center gap-2 text-slate-400">
                  <a href={`mailto:${member.socials.email}`} className="hover:text-amber-400 transition-colors">
                    <Mail className="w-4 h-4" />
                  </a>
                  <a href={member.socials.linkedin} className="hover:text-amber-400 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
