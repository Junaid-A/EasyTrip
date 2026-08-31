import Image from "next/image";
import Link from "next/link";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";

export function HomepageDiscovery() {
  return (
    <div className="bg-[#f6faf8] pb-20 pt-24 sm:pb-28 sm:pt-32">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="recent-trips-title">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#08796e]">Recently booked</p>
            <h2 id="recent-trips-title" className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-[#102827] sm:text-4xl lg:text-5xl">
              Real holidays travellers are choosing now.
            </h2>
          </div>
          <Link href="/results" className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#075f58] transition hover:gap-3">
            View all itineraries <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {packages.map((item, index) => (
            <Link key={item.id} href={`/results?package=${item.id}`} className="group overflow-hidden rounded-[26px] bg-white shadow-[0_18px_55px_rgba(7,63,59,.08)] ring-1 ring-[#dce9e5] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(7,63,59,.14)]">
              <div className="relative h-56 overflow-hidden">
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 767px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052d2a]/65 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-[#075f58] backdrop-blur">{item.badge}</span>
                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-semibold text-white">
                  <span>{item.duration}</span><span className="h-1 w-1 rounded-full bg-[#adf8d8]" /><span>{index === 0 ? "Couples" : index === 1 ? "Families" : "Honeymoon"}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold tracking-[-0.02em] text-[#102827]">{item.title}</h3>
                <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#e5efec] pt-4">
                  <div><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7b8e89]">Starts from</p><p className="mt-1 text-xl font-black text-[#053e3a]">{item.price}</p></div>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e2fff2] text-lg text-[#075f58] transition group-hover:bg-[#053e3a] group-hover:text-white">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-4 sm:mt-28 sm:px-6 lg:px-8" aria-labelledby="destination-title">
        <div className="max-w-2xl">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#08796e]">Find your next escape</p>
          <h2 id="destination-title" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#102827] sm:text-4xl lg:text-5xl">Choose a place. We&apos;ll shape the journey.</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#60736e] sm:text-base">Start with the destination that feels right. Every stay, experience and transfer can be personalised later.</p>
        </div>

        <div className="mt-9 grid auto-rows-[230px] gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {destinations.map((item, index) => (
            <Link key={item.id} href={`/results?destination=${item.id}`} className={`group relative overflow-hidden rounded-[28px] ${index === 0 ? "sm:row-span-2 lg:col-span-2" : index === 1 ? "lg:col-span-2" : ""}`}>
              <Image src={item.image} alt={`${item.title}, ${item.country}`} fill sizes={index === 0 ? "(max-width: 1023px) 100vw, 50vw" : "(max-width: 1023px) 100vw, 25vw"} className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052d2a]/85 via-[#052d2a]/5 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-[#052d2a]/25 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">{item.tag}</span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                <div><p className="text-xs font-semibold text-white/70">{item.country}</p><h3 className="mt-1 text-2xl font-bold tracking-[-0.03em]">{item.title}</h3></div>
                <div className="text-right"><p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/65">From</p><p className="mt-1 text-sm font-black">{item.priceFrom}</p></div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
