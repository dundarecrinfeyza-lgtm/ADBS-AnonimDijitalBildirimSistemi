(function () {
  const azalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const kap = document.getElementById("kabarciklar");
  if (kap && !azalt) {
    for (let i = 0; i < 18; i++) {
      const b = document.createElement("i");
      const boy = 14 + Math.random() * 64;
      b.style.width = b.style.height = boy + "px";
      b.style.left = Math.random() * 100 + "%";
      b.style.animationDuration = (15 + Math.random() * 22) + "s";
      b.style.animationDelay = (-Math.random() * 30) + "s";
      kap.appendChild(b);
    }
  }

  const baslik = document.querySelector(".hero h2");
  if (baslik && !azalt) {
    const kelimeler = baslik.textContent.trim().split(/\s+/);
    baslik.textContent = "";
    kelimeler.forEach((k, i) => {
      const s = document.createElement("span");
      s.className = "kelime";
      s.textContent = k;
      s.style.animationDelay = (120 + i * 85) + "ms";
      baslik.appendChild(s);
      if (i < kelimeler.length - 1) baslik.appendChild(document.createTextNode(" "));
    });
  }

  const hero = document.querySelector(".hero");
  const bebekler = document.querySelectorAll(".maskot .bebek");

  if (!azalt) {
    document.addEventListener("pointermove", olay => {

      if (hero && hero.offsetParent !== null) {
        const k = hero.getBoundingClientRect();
        if (k.width && k.height) {
          const sinirla = d => Math.max(0, Math.min(100, d));
          hero.style.setProperty("--mx", sinirla(((olay.clientX - k.left) / k.width) * 100) + "%");
          hero.style.setProperty("--my", sinirla(((olay.clientY - k.top) / k.height) * 100) + "%");
        }
      }

      bebekler.forEach(b => {
        const k = b.getBoundingClientRect();
        const mx = k.left + k.width / 2;
        const my = k.top + k.height / 2;
        const aci = Math.atan2(olay.clientY - my, olay.clientX - mx);
        const uzaklik = Math.min(2.5, Math.hypot(olay.clientX - mx, olay.clientY - my) / 60);
        b.setAttribute("transform",
          "translate(" + (Math.cos(aci) * uzaklik).toFixed(2) + "," +
                         (Math.sin(aci) * uzaklik).toFixed(2) + ")");
      });
    });
  }

  const hedefler = document.querySelectorAll(
    "main > .kart, main .oyun-kutu, main .oyun-secim, .adim[data-adim='0'] .kart");
  if (!azalt && "IntersectionObserver" in window) {
    const gorunurYap = el => {
      el.classList.remove("belir");
      el.classList.add("gorun");
    };

    const gozlemci = new IntersectionObserver(girisler => {
      girisler.forEach(g => {
        if (!g.isIntersecting) return;
        gorunurYap(g.target);
        gozlemci.unobserve(g.target);
      });
    }, { threshold: 0.02, rootMargin: "0px 0px -30px 0px" });

    hedefler.forEach(h => {

      if (h.getBoundingClientRect().top < window.innerHeight) return;
      h.classList.add("belir");
      gozlemci.observe(h);
    });

    setTimeout(() => {
      document.querySelectorAll(".belir").forEach(gorunurYap);
    }, 3000);

    window.addEventListener("beforeunload", () => gozlemci.disconnect());
  }

})();
