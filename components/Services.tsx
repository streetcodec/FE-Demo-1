"use client";
import React, { useEffect, useRef } from "react";

export default function Services() {
  const paddings = ["p-2", "p-4", "p-6", "p-0"];

  const titleRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);
  const addCardRef = (el: HTMLDivElement | null) => {
    if (el && !cardRefs.current.includes(el)) cardRefs.current.push(el);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (titleRef.current) obs.observe(titleRef.current);
    cardRefs.current.forEach((c) => obs.observe(c));

    return () => obs.disconnect();
  }, []);

  const offsets = ["mt-0", "mt-10", "mt-4", "mt-16"]; // misaligned vertically

  return (
    <section className="w-full min-h-screen bg-[#E9FFFA] px-6 py-24 overflow-hidden">
      {/* TITLE */}
      <div
        ref={titleRef}
        className="opacity-0 translate-y-10 max-w-3xl mx-auto text-center mb-16"
      >
        <h2 className="text-4xl font-bold text-[#214F4A] mb-4">Our Services</h2>
        <p className="text-lg text-black/80">
          We provide a range of solutions crafted with precision and creativity.
        </p>
      </div>

      {/* MISALIGNED CARDS */}
     <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
  {[1, 2, 3, 4].map((num, i) => (
    <div
      key={num}
      ref={addCardRef}
      style={{ transitionDelay: `${i * 150}ms` }}
      className={`
        opacity-0 translate-y-10 transform-gpu 
        ${offsets[i]} 
        bg-white rounded-xl shadow-md border border-gray-200 
        min-h-[220px] flex flex-col justify-start p-4
       
      `}
    >
      <h3 className="text-xl font-semibold text-black mb-2">
        Service {num}
      </h3>
      <p className="text-black/80 text-sm">
        High-quality service description that explains what Service {num} does.
      </p>
    </div>
  ))}
</div>


      {/* ANIMATION CSS */}
      <style>{`
        .in-view {
          opacity: 1 !important;
          transform: translate3d(0px, 0px, 0px) scale3d(1,1,1) rotateX(0) rotateY(0) rotateZ(0) skew(0) !important;
          transform-style: preserve-3d;
          transition: transform 0.7s cubic-bezier(.16,.84,.44,1), opacity 0.6s ease-out;
        }
        .translate-y-10 {
          transform: translate3d(0px, 40px, 0px) scale3d(1,1,1);
        }
      `}</style>
    </section>
  );
}
