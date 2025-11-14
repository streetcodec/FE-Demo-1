import { heroConfig } from "@/config/hero.config.ts";

export default function HeroSection() {
  const {
    title,
    subtitle,
    primaryButton,
    secondaryButton,
    logos,
    backgroundImage,
  } = heroConfig;

  return (
    <section className="relative text-white overflow-hidden min-h-screen">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:py-24 md:mt-24 py-28 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#214F4A] max-w-[900px] mx-auto">
          {title}
        </h1>

        <p className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto text-[#214F4A]">
          {subtitle}
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href={primaryButton.link}
            className="inline-block px-8 py-4 bg-[#214F4A] font-semibold rounded-lg shadow hover:shadow-lg transition"
          >
            {primaryButton.label}
          </a>

          {/* <a
            href={secondaryButton.link}
            className="inline-block px-8 py-4 border border-white text-white font-semibold rounded-lg hover:bg-white/10 transition"
          >
            {secondaryButton.label}
          </a> */}
        </div>
      </div>
    </section>
  );
}
