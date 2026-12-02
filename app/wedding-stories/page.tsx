import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Calendar, MapPin, MessageCircle, Quote, Users } from 'lucide-react';
import { WEDDING_STORIES_DATA, STUDIO_INFO } from '@/data/studioData';

export const metadata = {
  title: `Wedding Stories | ${STUDIO_INFO.name}`,
  description: 'Real weddings photographed by Stories by TJ — the couples, the rituals and their favourite moments.',
};

export default function WeddingStoriesPage() {
  return (
    <div className="bg-[#FAF8F5] text-[#171717]">
      {/* ───────────── Hero (Portrait-Safe Split so couple faces/turbans are never clipped) ───────────── */}
      <section className="bg-[#141011] text-white pt-28 md:pt-32 pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 text-center lg:text-left">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#F2A7AA]">Real Weddings</span>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl leading-tight">Wedding Stories</h1>
            <p className="mt-4 text-sm sm:text-base text-white/80 font-light max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Every couple has their own story. Here are a few weddings we have photographed — the rituals, the people
              and the moments they love most.
            </p>
            <a href="#stories" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white">
              Read the stories <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] max-h-[540px] w-full max-w-md mx-auto lg:max-w-none overflow-hidden shadow-2xl border border-white/10">
              <Image
                src={WEDDING_STORIES_DATA[0].coverImage}
                alt={WEDDING_STORIES_DATA[0].couple}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Story index ───────────── */}
      <section id="stories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {WEDDING_STORIES_DATA.map((story, i) => (
            <a
              key={story.id}
              href={`#${story.slug}`}
              className="group flex items-center gap-4 p-3 bg-white rounded-2xl border border-[#EAE4DC] shadow-md hover:border-[#A5282C] transition-colors"
            >
              <div className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden">
                <Image src={story.coverImage} alt={story.couple} fill sizes="80px" className="object-cover object-top" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A5282C] font-semibold">Story 0{i + 1}</p>
                <p className="mt-1 font-serif text-lg leading-tight group-hover:text-[#A5282C] transition-colors">{story.couple}</p>
                <p className="mt-1 text-xs text-[#8A847E] truncate">{story.location}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ───────────── Stories ───────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 space-y-20 md:space-y-28">
        {WEDDING_STORIES_DATA.map((story, i) => {
          const reversed = i % 2 === 1;
          const details = story.ceremonyDetails.split('•').map((d) => d.trim()).filter(Boolean);
          const tags = story.vibe.split(',').map((t) => t.trim()).filter(Boolean);
          return (
            <article key={story.id} id={story.slug} className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">
              {/* Photos */}
              <div className={reversed ? 'lg:order-2' : ''}>
                <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
                  <Image
                    src={story.coverImage}
                    alt={`${story.couple} — ${story.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/95 text-[11px] font-semibold text-[#A5282C]">
                    Story 0{i + 1}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
                  {story.gallery.map((img, idx) => (
                    <div key={img + idx} className="relative aspect-square rounded-xl overflow-hidden bg-[#F0EBE3]">
                      <Image
                        src={img}
                        alt={`${story.couple} photo ${idx + 1}`}
                        fill
                        sizes="(max-width: 1024px) 25vw, 12vw"
                        className="object-cover object-top origin-top hover:scale-[1.04] transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Story text */}
              <div className={`lg:pt-6 text-center lg:text-left ${reversed ? 'lg:order-1' : ''}`}>
                <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#A5282C]">{story.title}</p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl leading-tight">{story.couple}</h2>

                <div className="mt-5 flex flex-wrap gap-2 justify-center lg:justify-start text-xs text-[#5A5652]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#EAE4DC]">
                    <MapPin className="w-3.5 h-3.5 text-[#A5282C]" /> {story.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#EAE4DC]">
                    <Calendar className="w-3.5 h-3.5 text-[#A5282C]" /> {story.date}
                  </span>
                </div>

                <p className="mt-6 text-sm sm:text-base text-[#3A3836] font-light leading-relaxed text-left">{story.synopsis}</p>

                {/* Ceremony details */}
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                  {details.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#EAE4DC] text-sm">
                      <Users className="w-4 h-4 text-[#A5282C] shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>

                {/* Couple's quote */}
                <figure className="mt-6 relative p-6 rounded-2xl bg-[#A5282C]/[0.06] text-left">
                  <Quote className="w-7 h-7 text-[#A5282C]/40" />
                  <blockquote className="mt-2 font-serif italic text-lg leading-relaxed text-[#171717]">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#A5282C]">— {story.couple}</figcaption>
                </figure>

                <div className="mt-5 flex flex-wrap gap-2 justify-center lg:justify-start">
                  {tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-[#171717]/5 text-[11px] text-[#5A5652]">#{t}</span>
                  ))}
                </div>

                <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                  <Link
                    href={`/booking?notes=${encodeURIComponent(`Inspired by ${story.couple}'s wedding`)}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#171717] hover:bg-[#A5282C] text-white text-sm font-medium transition-colors"
                  >
                    Plan a Wedding Like This <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/portfolio?category=wedding"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#D5CFC7] hover:border-[#171717] bg-white text-sm font-medium transition-colors"
                  >
                    More Wedding Photos
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* ───────────── CTA ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
        <div className="rounded-3xl bg-[#171717] text-white px-6 py-12 sm:px-12 sm:py-14 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl">Your story could be next.</h2>
            <p className="mt-2 text-sm text-white/70 font-light max-w-xl">
              Tell us about your wedding and we will check our availability for your date.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#A5282C] hover:bg-[#851D20] text-sm font-semibold transition-colors"
            >
              Check Your Date <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${STUDIO_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/30 hover:border-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
