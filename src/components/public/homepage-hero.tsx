"use client";

import { FormEvent, useState } from "react";

const travellerTypes = [
  { id: "couple", label: "Couple", detail: "Two of us", people: 2 },
  { id: "family", label: "Family", detail: "With kids", people: 3 },
  { id: "friends", label: "Friends", detail: "My gang", people: 3 },
  { id: "solo", label: "Solo", detail: "Just me", people: 1 },
] as const;

const benefits = ["NO HIDDEN FEES", "100% CUSTOMISABLE", "24×7 TRIP SUPPORT", "NO FLIGHT BOOKING", "PAY YOUR WAY"];

function TravellerArt({ people }: { people: number }) {
  return <span className={`home-traveller-art people-${people}`} aria-hidden="true">
    {Array.from({ length: people }, (_, index) => <span className="home-person" key={index}><i /><b /></span>)}
  </span>;
}

export function HomepageHero() {
  const [traveller, setTraveller] = useState("couple");
  const [destination, setDestination] = useState("");

  function startPlanning(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = destination.trim();
    window.location.href = query ? `/trip-builder?destination=${encodeURIComponent(query)}` : "/trip-builder";
  }

  return <>
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-shade" />
      <div className="home-hero-copy">
        <p className="home-eyebrow">YOUR HOLIDAY, YOUR WAY</p>
        <h1 id="home-hero-title">CREATE YOUR KIND<br />OF HOLIDAY</h1>
        <p className="home-hero-subtitle">Tell us where your heart wants to go. We&apos;ll make the rest beautifully simple.</p>
        <form className="home-destination-search" onSubmit={startPlanning}>
          <span className="home-location-dot" aria-hidden="true" />
          <label htmlFor="home-destination" className="sr-only">Holiday destination</label>
          <input id="home-destination" value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="Where do you want to go?" autoComplete="off" />
          <button type="submit" aria-label="Start planning"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
        </form>
      </div>
      <aside className="home-traveller-picker" aria-labelledby="home-traveller-title">
        <p id="home-traveller-title">Who&apos;s coming along?</p>
        <div className="home-traveller-options">
          {travellerTypes.map((item) => <button className={traveller === item.id ? "home-traveller-option selected" : "home-traveller-option"} type="button" key={item.id} onClick={() => setTraveller(item.id)} aria-pressed={traveller === item.id}>
            <span className="home-selection-indicator" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m4 8 2.4 2.4L12 5" /></svg></span>
            <span className="home-traveller-visual"><span className="home-traveller-glow" /><TravellerArt people={item.people} /></span>
            <span className="home-traveller-copy"><strong>{item.label}</strong><small>{item.detail}</small></span>
          </button>)}
        </div>
      </aside>
    </section>
    <div className="home-benefits-ticker" aria-label="EasyTrip365 booking benefits">
      <div className="home-benefits-track">{[0, 1].map((set) => <div className="home-benefits-set" key={set} aria-hidden={set === 1}>{benefits.map((benefit) => <span key={benefit}><b>{benefit}</b><i /></span>)}</div>)}</div>
    </div>
  </>;
}
