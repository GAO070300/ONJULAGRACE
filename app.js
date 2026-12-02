// Countdown to 18 Nov 2026
const target = new Date("2026-11-18T00:00:00").getTime();

function tick() {
  const diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById("cd-d").textContent = String(d).padStart(2, "0");
  document.getElementById("cd-h").textContent = String(h).padStart(2, "0");
  document.getElementById("cd-m").textContent = String(m).padStart(2, "0");
  document.getElementById("cd-s").textContent = String(s).padStart(2, "0");
}
tick();
setInterval(tick, 1000);

// Registration form
const form = document.getElementById("regForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("regMsg").textContent = "Thank you! Your registration has been received. We will contact you soon.";
    form.reset();
  });
}