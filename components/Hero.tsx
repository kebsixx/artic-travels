export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury alpine mountain landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="font-serif font-light text-5xl md:text-7xl text-white tracking-tight leading-tight mb-6 drop-shadow-lg">
          Plan the perfect winter trip
        </h1>
        <p className="font-sans font-light text-base text-white/90 leading-relaxed max-w-xl mx-auto mb-10 drop-shadow-md">
          Easily plan your ideal ski trip from home with the help of professionals.
        </p>
        <a
          href="#book"
          className="inline-block bg-[#1A4F95] hover:bg-[#12396E] text-white font-sans text-xs uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300"
        >
          BOOK HERE
        </a>
      </div>
    </section>
  );
}