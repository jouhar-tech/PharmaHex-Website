const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");
const page = document.body.dataset.page || "";
const nav = [
  ["Home","index.html","home"],["Features","features.html","features"],["Pricing","pricing.html","pricing"],["FAQ","faq.html","faq"],["Contact","contact.html","contact"]
];
const brand = '<a class="brand" href="index.html" aria-label="PharmaHex home"><img class="brand-logo" src="assets/images/pharmahex-logo.webp?v=2" alt="" width="40" height="40"><span>Pharma<span>Hex</span><small>PHARMACY MANAGEMENT</small></span></a>';
header.innerHTML = '<div class="site-header"><div class="nav-shell">'+brand+'<button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button><nav class="main-nav" id="main-nav">'+nav.map(([label,url,key])=>'<a href="'+url+'"'+(page===key?' aria-current="page"':'')+'>'+label+'</a>').join("")+'<a class="nav-cta" href="pricing.html">Get started <span>↗</span></a></nav></div></div>';
footer.innerHTML = '<footer class="site-footer"><div class="section-shell footer-main"><div class="footer-brand">'+brand+'<p>Thoughtful tools for the everyday work of independent pharmacies.</p></div><div class="footer-col"><b>Explore</b><a href="features.html">Features</a><a href="pricing.html">Pricing</a><a href="faq.html">FAQs</a><a href="contact.html">Contact</a></div><div class="footer-col"><b>Legal</b><a href="terms.html">Terms & Conditions</a><a href="privacy.html">Privacy Policy</a></div><div class="footer-callout"><span class="footer-mark">✳</span><b>Bring your pharmacy<br>work into focus.</b><a href="pricing.html">Explore plans →</a></div></div><div class="section-shell footer-bottom"><span>© <span id="year"></span> PharmaHex. All rights reserved.</span><span>Made for the everyday work of pharmacies in India.</span></div></footer>';
document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.getElementById("menu-toggle");
const navEl = document.getElementById("main-nav");
toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(open));navEl.classList.toggle("nav-open",open);document.body.classList.toggle("menu-open",open);});
navEl.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{navEl.classList.remove("nav-open");document.body.classList.remove("menu-open");toggle.setAttribute("aria-expanded","false");}));
const form=document.getElementById("contact-form");
if(form){
  const params=new URLSearchParams(location.search);
  const plan=params.get("plan"); const topic=params.get("topic");
  if(plan) document.getElementById("contact-topic").value="Subscription plans";
  if(topic) document.getElementById("contact-topic").value=topic.replace("%20"," ");
  form.addEventListener("submit",event=>{
    event.preventDefault();
    if(!form.reportValidity()) return;
    const data=new FormData(form);
    const message=[
      "Hello PharmaHex, I would like to get in touch.",
      "Name: "+data.get("name"),
      "Pharmacy: "+(data.get("shop")||"Not provided"),
      "Phone: "+data.get("phone"),
      "Topic: "+data.get("topic"),
      "Message: "+data.get("message")
    ].join("\n");
    const url="https://wa.me/?text="+encodeURIComponent(message);
    window.open(url,"_blank","noopener");
    document.getElementById("form-feedback").textContent="Your WhatsApp message is ready. Send it in WhatsApp to contact the team.";
  });
}


// Subtle scroll reveals and header feedback.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const headerBar = document.querySelector(".site-header");
  const updateHeader = () => {
    if (headerBar) headerBar.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (reduceMotion) return;

  const revealTargets = [
    ".page-hero > *",
    ".section-heading",
    ".problem-card",
    ".split-feature > div",
    ".workflow-step",
    ".feature-detail .detail-copy",
    ".feature-detail .detail-visual",
    ".feature-mini-grid > div",
    ".price-card",
    ".faq-aside",
    ".faq-group",
    ".contact-info-card",
    ".contact-mini",
    ".contact-form",
    ".legal-toc",
    ".legal-notice",
    ".legal-content > h2",
    ".legal-content > p",
    ".legal-content > ul"
  ].join(",");

  const targets = document.querySelectorAll(revealTargets);
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("is-visible"));
    return;
  }

  targets.forEach((el, index) => {
    el.classList.add("motion-reveal");
    const siblingIndex = Array.prototype.indexOf.call(el.parentElement.children, el);
    el.style.setProperty("--reveal-delay", Math.min(siblingIndex * 55, 220) + "ms");
    if (el.matches(".feature-detail .detail-copy, .faq-aside, .legal-toc"))
      el.classList.add("reveal-from-left");
    if (el.matches(".feature-detail .detail-visual, .contact-form"))
      el.classList.add("reveal-from-right");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });

  targets.forEach(el => observer.observe(el));
})();
