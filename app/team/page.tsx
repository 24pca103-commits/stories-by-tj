import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/SocialIcons';
import SectionHeading from '@/components/ui/SectionHeading';
import { TEAM_MEMBERS, STUDIO_INFO } from '@/data/studioData';

export const metadata = {
  title: `Our Ensemble & Photographers | ${STUDIO_INFO.name}`,
  description: 'Meet TJ and the visual storytellers, drone pilots, and colorists behind Stories by TJ.',
};

export default function TeamPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen pt-24 md:pt-28 pb-14 md:pb-16 text-[#171717]">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 pb-10 md:pb-12">
        <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
          The Storytellers Behind the Lens
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#171717] font-normal mt-3 uppercase tracking-wide">
          TJ & <span className="gold-gradient-text">Ensemble</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#5A5652] font-light max-w-2xl mx-auto leading-relaxed">
          A dedicated collective of passionate wedding photojournalists, aerial drone cinematographers, and color scientists devoted to your legacy.
        </p>
      </div>

      {/* Team Members Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="p-5 sm:p-8 bg-white border border-[#EAE4DC] shadow-sm hover:shadow-xl flex flex-col xl:flex-row gap-6 sm:gap-8 items-start group hover:border-[#A5282C] transition-all duration-300"
            >
              {/* Member Portrait */}
              <div className="relative aspect-[4/5] w-full sm:max-w-xs md:max-w-none xl:w-56 shrink-0 mx-auto xl:mx-0 border border-[#EAE4DC] overflow-hidden bg-neutral-100">
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  sizes="(max-width: 1280px) 50vw, 250px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                
                {member.instagram && (
                  <div className="absolute bottom-3 left-3 text-[11px] text-white flex items-center space-x-1 font-mono">
                    <InstagramIcon className="w-3 h-3 text-[#F3D4D5]" />
                    <span>{member.instagram}</span>
                  </div>
                )}
              </div>

              {/* Bio & Details */}
              <div className="space-y-3 flex-grow min-w-0 w-full text-center xl:text-left">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#7E1E22] font-mono font-medium block">
                  {member.experience}
                </span>

                <h3 className="font-serif text-2xl text-[#171717] font-semibold">
                  {member.name}
                </h3>

                <p className="text-xs text-[#A5282C] font-medium tracking-wide">
                  {member.role}
                </p>

                <p className="text-xs text-[#5A5652] font-light leading-relaxed pt-1">
                  {member.bio}
                </p>

                {/* Specialties */}
                <div className="pt-2">
                  <p className="text-[10px] uppercase tracking-widest text-[#7E1E22] font-mono font-medium mb-1.5">
                    Disciplines & Specialties:
                  </p>
                  <div className="flex flex-wrap justify-center xl:justify-start gap-1.5">
                    {member.specialty.map((sp) => (
                      <span
                        key={sp}
                        className="text-[10px] px-2.5 py-0.5 bg-[#FAF8F5] border border-[#EAE4DC] text-[#4A4744]"
                      >
                        {sp}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Favorite Gear */}
                <div className="pt-2 text-xs text-[#5A5652] flex items-center justify-center xl:justify-start space-x-2">
                  <Camera className="w-3.5 h-3.5 text-[#A5282C] shrink-0" />
                  <span className="text-[11px] font-mono text-[#171717]">
                    {member.favoriteGear}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Master Gear Bag Breakdown */}
        <div className="mt-14 md:mt-16 p-8 sm:p-12 bg-white border border-[#A5282C]/40 shadow-sm">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#A5282C] font-mono">
              Stories by TJ Arsenal
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#171717]">
              The Gear of Enduring Storytelling
            </h3>
            <p className="text-xs sm:text-sm text-[#5A5652] font-light leading-relaxed">
              We travel exclusively with dual high-speed full-frame cameras, prime 35mm and 85mm portrait lenses, cinema drones, and high-speed silent electronic shutters to ensure uninterrupted intimacy during vows.
            </p>
            <div className="pt-4">
              <Link
                href="/booking"
                className="inline-flex items-center space-x-2 px-7 py-3 bg-[#171717] hover:bg-[#A5282C] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors shadow-md"
              >
                <span>Commission TJ & Team</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
