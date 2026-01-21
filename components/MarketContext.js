export function MarketContext() {
    const stats = [
        { label: "Tax Efficiency", value: "0%", desc: "Income & Capital Gains Tax" },
        { label: "Global Liquidity", value: "High", desc: "East-West Gateway" },
        { label: "Stability", value: "AAA", desc: "Sovereign-Backed Economy" },
        { label: "Lifestyle", value: "#1", desc: "Conc. of 5-Star Amenities" }
    ];

    return `
    <section id="market" class="bg-secondary py-24">
      <div class="container">
        <div class="flex flex-col md:flex-row gap-16 items-center">
          <div class="md:w-1/2">
            <h2 class="text-4xl md:text-5xl text-white font-heading mb-6">Dubai: A Global Wealth Hub</h2>
            <p class="text-gray-400 mb-8 leading-relaxed">
              Strategic benefits meet unparalleled opportunity. Dubai stands as a beacon of stability and luxury in the global market.
            </p>
            <a href="#" class="btn btn-primary">Download Market Report</a>
          </div>
          
          <div class="md:w-1/2 grid grid-cols-2 gap-8">
            ${stats.map(stat => `
              <div class="bg-dark p-8 border border-white/5 hover:border-gold/30 transition-colors duration-300">
                <div class="text-3xl md:text-4xl text-gold font-heading mb-2">${stat.value}</div>
                <div class="text-white font-medium mb-1">${stat.label}</div>
                <div class="text-sm text-gray-500">${stat.desc}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}
