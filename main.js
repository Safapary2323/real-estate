import './style.css'
import { Navbar } from './components/Navbar.js'
import { Hero } from './components/Hero.js'
import { Collection } from './components/Collection.js'
import { Advisory } from './components/Advisory.js'
import { MarketContext } from './components/MarketContext.js'
import { Services, Footer } from './components/Footer.js'
import { About } from './components/About.js'

const app = document.querySelector('#app');

// Router Logic
function router() {
  const hash = window.location.hash || '#home';
  app.innerHTML = Navbar(); // Navbar is persistent

  if (hash === '#about') {
    app.innerHTML += `
      ${About()}
      ${Footer()}
    `;
  } else {
    // Default to Home
    app.innerHTML += `
      ${Hero()}
      ${Collection()}
      ${Advisory()}
      ${MarketContext()}
      ${Services()}
      ${Footer()}
    `;
  }

  // Re-scroll to top on route change
  window.scrollTo(0, 0);
}

// Initialize Router
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);




