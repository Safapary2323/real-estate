export function Collection() {
    const properties = [
        {
            title: "The Sky Penthouse",
            location: "Dubai Marina | 14,000 sq.ft Duplex",
            image: "/images/penthouse.png"
        },
        {
            title: "Azure Ocean Estate",
            location: "Palm Jumeirah | Private Beachfront",
            image: "/images/azure_estate.png"
        },
        {
            title: "Modern Icon Villa",
            location: "Emirates Hills | Architectural Masterpiece",
            image: "/images/modern_villa.png"
        },
        {
            title: "The Horizon Suite",
            location: "Downtown | Burj Khalifa Views",
            image: "/images/horizon_suite.png"
        }
    ];

    return `
    <section id="collection" class="bg-secondary py-24">
      <div class="container">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl text-gold mb-4 font-heading">The Collection</h2>
          <p class="text-gray-400 uppercase tracking-widest text-sm">Peerless opportunities for discerning clientele.</p>
          <div class="mt-8 mx-auto w-24 border-t border-gold opacity-30"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          ${properties.map(prop => `
            <div class="group relative overflow-hidden h-[500px] cursor-pointer">
              <!-- Image with Scale Effect -->
              <div class="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <img src="${prop.image}" alt="${prop.title}" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
              </div>
              
              <!-- Content Overlay -->
              <div class="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 class="text-2xl md:text-3xl text-white font-heading mb-2">${prop.title}</h3>
                <p class="text-gold text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">${prop.location}</p>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="text-center mt-16">
          <a href="#" class="btn hover:bg-gold hover:text-black hover:border-gold transition-colors text-sm">View Full Portfolio</a>
        </div>
      </div>
    </section>
  `;
}
