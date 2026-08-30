
const WA_NUMBER = "971506455302";

document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".menu");
  const links = document.querySelector(".links");
  if(menu) menu.addEventListener("click", () => links.classList.toggle("open"));

  document.querySelectorAll(".links a").forEach(a => {
    a.addEventListener("click", () => links.classList.remove("open"));
  });

  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".links a").forEach(a => {
    if(a.getAttribute("href") === current) a.classList.add("active");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add("show");
    });
  }, {threshold:.12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  document.querySelectorAll(".wa-form").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get("name") || "";
      const phone = data.get("phone") || "";
      const from = data.get("from") || "";
      const to = data.get("to") || "";
      const service = data.get("service") || "";
      const message = data.get("message") || "";
      const text =
`Hello Shamsul Ayan Movers & Packers UAE 👋

I would like a moving service quote.

Name: ${name}
Phone: ${phone}
Moving From: ${from}
Moving To: ${to}
Service: ${service}
Message: ${message}

Please send me your best quotation. Thank you!`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
      form.reset();
      showToast("WhatsApp is opening with your message.");
    });
  });

  document.querySelectorAll("[data-wa]").forEach(btn => {
    btn.addEventListener("click", () => {
      const msg = btn.dataset.wa || "Hello Shamsul Ayan Movers & Packers UAE, I need a moving service quote.";
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    });
  });
});

function showToast(message){
  let t = document.querySelector(".toast");
  if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
  t.textContent=message;t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2800);
}
