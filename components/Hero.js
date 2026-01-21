export function Hero() {
  return `
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <!-- Background Image -->
      <div class="absolute inset-0 z-0">
        <img src="/images/hero.png" alt="Luxury Penthouse in Dubai" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80"></div>
      </div>
      
      <!-- Content -->
      <div class="relative z-10 container text-center pt-20">
        <h1 class="text-5xl md:text-7xl lg:text-8xl font-heading text-white mb-6 tracking-wide animate-fade-in-up">
          Global Real Estate<br />
          <span class="text-gold italic">Private Office.</span>
        </h1>
        
        <p class="text-gray-300 uppercase tracking-[0.3em] text-sm md:text-base mb-12 max-w-2xl mx-auto animate-fade-in-up delay-200">
          Curating the world’s most prestigious real estate portfolio for the global elite.
        </p>
        
        <div class="flex flex-col md:flex-row gap-6 justify-center animate-fade-in-up delay-400">
          <a href="#collection" class="btn btn-primary">View Private Collection</a>
          <a href="#advisory" class="btn border-white text-white hover:bg-white hover:text-black">Our Investment Strategy</a>
        </div>
      </div>
      
      <!-- Scroll Indicator -->
      <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </section>
  `;
}
