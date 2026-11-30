import React from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionHeading({
  kicker,
  title,
  subtitle,
  center = true,
}: SectionHeadingProps) {
  return (
    <div className={`space-y-3 mb-12 md:mb-16 ${center ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl'}`}>
      {kicker && (
        <div className={`inline-flex items-center space-x-2 ${center ? 'justify-center' : 'justify-start'}`}>
          <span className="h-[1px] w-6 bg-[#A5282C]" />
          <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
            {kicker}
          </span>
          <span className="h-[1px] w-6 bg-[#A5282C]" />
        </div>
      )}

      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#171717] tracking-tight font-normal leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="text-sm md:text-base text-[#5A5652] font-light leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}

      <div className={`pt-2 flex items-center space-x-2 ${center ? 'justify-center' : 'justify-start'}`}>
        <span className="w-8 h-[1px] bg-[#E2DBD1]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#A5282C]" />
        <span className="w-8 h-[1px] bg-[#E2DBD1]" />
      </div>
    </div>
  );
}
