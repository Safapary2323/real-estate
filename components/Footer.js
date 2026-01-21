export function Services() {
    const services = [
        "Confidential Acquisitions",
        "Fiduciary Services",
        "Portfolio Restructuring",
        "Property Management",
        "Residency Advisory"
    ];

    return `
    <section id="services" class="bg-dark py-24 border-b border-white/5">
      <div class="container text-center">
        <h2 class="text-3xl md:text-4xl text-white font-heading mb-16">Private Client Services</h2>
        
        <div class="flex flex-wrap justify-center gap-4 md:gap-12">
          ${services.map(service => `
            <div class="flex items-center gap-2 group cursor-default">
              <span class="w-1.5 h-1.5 bg-gold rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></span>
              <span class="text-lg text-gray-400 group-hover:text-white transition-colors uppercase tracking-wide">${service}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function Footer() {
    return `
    <footer class="bg-dark pt-24 pb-12">
      <div class="container">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div class="md:col-span-2">
            <a href="#" class="text-3xl font-heading font-bold text-white uppercase tracking-widest mb-6 block">LUXURIA</a>
            <p class="text-gray-500 max-w-sm">
              Structuring the world's most prestigious real estate portfolios for the global elite.
            </p>
          </div>
          
          <div>
            <h4 class="text-white uppercase tracking-widest text-sm mb-6">Contact</h4>
            <p class="text-gray-500 mb-2">consult@luxuria.ae</p>
            <p class="text-gray-500">+971 4 000 0000</p>
          </div>
          
          <div>
            <h4 class="text-white uppercase tracking-widest text-sm mb-6">Legal</h4>
            <ul class="space-y-2 text-gray-500 text-sm">
              <li><a href="#" class="hover:text-gold">Privacy Policy</a></li>
              <li><a href="#" class="hover:text-gold">Terms of Service</a></li>
              <li><a href="#" class="hover:text-gold">Regulatory Information</a></li>
            </ul>
          </div>
        </div>
        
        <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-wider">
          <p>&copy; 2026 Luxuria Private Office. All rights reserved.</p>
          <p>Dubai • London • New York</p>
        </div>
      </div>
    </footer>
  `;
}
