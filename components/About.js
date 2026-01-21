export function About() {
    return `
    <div class="animate-fade-in-up">
      <!-- Minimalist Hero -->
      <section class="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0 z-0">
          <img src="/images/about_hero.png" alt="Architectural Detail" class="w-full h-full object-cover grayscale opacity-60" />
          <div class="absolute inset-0 bg-black/70"></div>
        </div>
        
        <div class="relative z-10 container text-center">
          <h1 class="text-5xl md:text-7xl font-heading text-white mb-6">Our Philosophy</h1>
          <div class="w-24 h-1 bg-gold mx-auto mb-8"></div>
        </div>
      </section>

      <!-- The Narrative -->
      <section class="bg-dark py-24">
        <div class="container max-w-4xl mx-auto text-center">
          <p class="text-xl md:text-2xl text-gray-300 font-heading leading-relaxed mb-12 italic">
            "True luxury is not just about ownership. It is about the stewardship of legacy."
          </p>
          <div class="space-y-8 text-gray-400 leading-relaxed text-justify">
            <p>
              At Luxuria Private Office, we view real estate through the lens of generational wealth. Our mandate is to identify, secure, and manage assets that do not simply appreciate in value, but define the skylines of tomorrow.
            </p>
            <p>
              Founded in Dubai, we bridge the gap between institutional rigor and personal advisory. We serve a closed circle of ultra-high-net-worth individuals, family offices, and sovereign entities who demand discretion, access, and excellence.
            </p>
          </div>
        </div>
      </section>

      <!-- Core Values -->
      <section class="bg-secondary py-24">
        <div class="container">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div class="p-8 border border-white/5 hover:border-gold/30 transition-colors duration-500">
              <h3 class="text-2xl text-gold font-heading mb-4">Authority</h3>
              <p class="text-gray-400 text-sm">Decades of combined experience in high-stakes negotiation and asset management.</p>
            </div>
            <div class="p-8 border border-white/5 hover:border-gold/30 transition-colors duration-500">
              <h3 class="text-2xl text-gold font-heading mb-4">Access</h3>
              <p class="text-gray-400 text-sm">Unparalleled reach into off-market opportunities and private collections.</p>
            </div>
            <div class="p-8 border border-white/5 hover:border-gold/30 transition-colors duration-500">
              <h3 class="text-2xl text-gold font-heading mb-4">Alignment</h3>
              <p class="text-gray-400 text-sm">We operate as fiduciaries, ensuring our interests are perfectly aligned with yours.</p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Call to Action -->
      <section class="bg-dark py-24 text-center">
        <h2 class="text-3xl font-heading text-white mb-8">Begin the Conversation</h2>
        <a href="mailto:private@luxuria.ae" class="btn btn-primary">Request Mandate</a>
      </section>
    </div>
  `;
}
