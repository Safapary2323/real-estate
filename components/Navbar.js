export function Navbar() {
  return `
    <nav class="container flex justify-between items-center py-6">
      <a href="#home" class="logo text-2xl tracking-widest font-heading font-bold text-white uppercase mix-blend-difference z-50">
        LUXURIA
      </a>
      
      <div class="hidden md:flex gap-8 items-center z-50">
        <a href="#about" class="nav-link text-sm uppercase tracking-widest text-white hover:text-gold transition-colors">Philosophy</a>
        <a href="#home" class="nav-link text-sm uppercase tracking-widest text-white hover:text-gold transition-colors">The Collection</a>
        <a href="#home" class="nav-link text-sm uppercase tracking-widest text-white hover:text-gold transition-colors">Advisory</a>
        <a href="#" class="btn btn-primary ml-4 border-white text-white hover:bg-white hover:text-black">Private Access</a>
      </div>
      
      <button class="md:hidden text-white z-50">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8">
          <path stroke-linecap="square" stroke-linejoin="miter" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>
    </nav>
  `;
}
