import {asset,author} from '../data/portfolio.js';

export function menu(){
 return `
 <main class="landing">
  <header class="landing-nav">

   <a class="brand" href="#" data-action="menu">
    <span class="brandmark">◇</span> UZAIR QUEST
   </a>

   <a href="https://github.com/Muhammad-Uzair-888"
    target="_blank"
    rel="noopener noreferrer"
    class="subtle-link">
    GitHub ↗
   </a>
  </header>

  <section class="hero">
   <div class="hero-art"
    style="--hero:url('${asset('quest-hero-still.png')}')">
   </div>

   <div class="hero-content">
    <p class="eyebrow">
     <span class="status-dot"></span> THE LIVING REALM
    </p>

    <h1>UZAIR<span>QUEST</span></h1>

    <div class="hero-rule"></div>

    <h2>${author.name}</h2>

    <p>${author.title}</p>

    <p class="hero-desc">
     Explore a living developer realm, meet its guides, and discover my projects.
    </p>

    <div class="hero-actions">
     <button class="button primary big" data-action="explore">
      ▶ Explore World
     </button>

     <button class="button big" data-action="quick">
      Quick Portfolio ↗
     </button>
    </div>

    <p class="muted small">
     Explore with WASD, arrow keys or touch.
     No gameplay required to access my work.
    </p>
   </div>
  </section>

  <section class="landing-bottom">
   <div>
    <span class="eyebrow">CURRENT JOURNEY</span>
    <strong>BSCS · NED '28</strong>
    <small>Gaming & Animation</small>
   </div>

   <div>
    <span class="eyebrow">MISSIONS CLEARED</span>
    <strong>03 published games</strong>
    <small>Unity & Godot</small>
   </div>

   <div>
    <span class="eyebrow">NEXT QUEST</span>
    <strong>XR & Computer Vision</strong>
    <small>Research & spatial technology</small>
   </div>
  </section>

  <footer class="landing-footer">
   Muhammad Uzair · Karachi, Pakistan
   <a href="#contact" data-action="quick">Connect ↗</a>
  </footer>
 </main>`;
}