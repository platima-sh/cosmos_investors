// Hamburger menu
document.getElementById('hamburger-btn').onclick = function(){
  document.getElementById('nav-links').classList.toggle('active');
}
// Dark mode toggle
document.getElementById('darkmode-toggle').onclick = function(){
  document.body.classList.toggle('light-mode');
  localStorage.setItem('darkmode', document.body.classList.contains('light-mode') ? 'light' : 'dark');
}
if(localStorage.getItem('darkmode')==='light') document.body.classList.add('light-mode');
// Typewriter for tagline
const tagline = document.getElementById('hero-tagline');
if(tagline){
  let txt = tagline.textContent;
  tagline.textContent = '';
  [...txt].forEach((ch,i)=>setTimeout(()=>tagline.textContent+=ch, i*68));
}
// Newsletter
document.getElementById('newsletter-form').onsubmit = function(e){
  e.preventDefault();
  document.getElementById('newsletter-success').textContent = "Subscribed!";
  this.reset();
}
// Chatbot (very simple)
window.sendChat = function(){
  const inp = document.getElementById('chat-input');
  const msg = inp.value;
  if(msg.trim()){
    const chatBody = document.getElementById('chat-body');
    chatBody.innerHTML += `<div style="color:#C6A664;">➤ You: ${msg}</div>`;
    chatBody.innerHTML += `<div style="color:#ffe885;">➤ COSMOS: Thank you for asking!</div>`;
    inp.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
  }
}
