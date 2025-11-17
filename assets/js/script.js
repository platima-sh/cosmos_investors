// assets/js/script.js
gsap.registerPlugin();
window.onload = () => {
  gsap.from(".main-title", {y:-60, opacity:0, duration:1, ease:"power2"});
  gsap.from(".tagline", {y:-20, opacity:0, delay:.6, duration:1});
  gsap.from(".hero-text", {y:40, opacity:0, delay:1, duration:.8});
  gsap.from(".solution-section",{opacity:0, y:60, scrollTrigger:{trigger:".solution-section", start:"top 80%"}, duration:.7});
  gsap.from(".section-title",{opacity:0, y:30, scrollTrigger:{trigger:".section-title", start:"top 85%"}, duration:.7, stagger:.25});
  gsap.from(".solution-card,.solution-plus",{opacity:0, y:60, stagger:.2, scrollTrigger:{trigger:".solution-section", start:"top 85%"}});
  gsap.from(".col.left, .col.right",{opacity:0, y:40, stagger:.3, duration:.5, scrollTrigger:{trigger:".value-section",start:"top 80%"}});
  gsap.from(".persona-card",{opacity:0, scale:.9, stagger:.2, scrollTrigger:{trigger:".segments-section",start:"top 85%"}});
  gsap.from(".activity-icon",{opacity:0, scale:.8, duration:.7, stagger:.1, scrollTrigger:{trigger:".activities-section",start:"top 90%"}});
  gsap.from(".resource-card",{opacity:0, y:20, duration:.6, stagger:.1, scrollTrigger:{trigger:".resources-section",start:"top 85%"}});
  gsap.to(".logos-slider",{x:-100, repeat:-1, yoyo:true, duration:18, ease:"linear"});
  gsap.from(".rev-node",{opacity:0,y:30,stagger:.2,scrollTrigger:{trigger:".revenue-section",start:"top 88%"}});
  gsap.from(".cosmos-logo-anim",{opacity:0,y:20,duration:1.4,scrollTrigger:{trigger:".vision-section",start:"top 90%"}});
};
