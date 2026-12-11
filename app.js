document.addEventListener("DOMContentLoaded", () => {
  const cfg = TARJETA_CONFIG;

  // Destellos dorados flotantes en el fondo
  const sparklesLayer = document.createElement("div");
  sparklesLayer.className = "sparkles-layer";
  document.body.appendChild(sparklesLayer);
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.textContent = i % 3 === 0 ? "✦" : "•";
    s.style.left = `${Math.random() * 100}%`;
    s.style.fontSize = `${8 + Math.random() * 10}px`;
    s.style.animationDuration = `${6 + Math.random() * 8}s`;
    s.style.animationDelay = `${Math.random() * 6}s`;
    sparklesLayer.appendChild(s);
  }

  function burstHearts(x, y, count = 14) {
    const icons = ["❤️", "✨", "💛", "💖"];
    for (let i = 0; i < count; i++) {
      const h = document.createElement("span");
      h.className = "burst-heart";
      h.textContent = icons[i % icons.length];
      h.style.left = `${x}px`;
      h.style.top = `${y}px`;
      h.style.setProperty("--tx", `${(Math.random() - 0.5) * 180}px`);
      h.style.setProperty("--ty", `${-60 - Math.random() * 140}px`);
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1400);
    }
  }

  // Aparición suave de cada sección al hacer scroll
  let storyMapInstance = null;
  let storyMapBounds = null;
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          if (e.target.classList.contains("map-section") && storyMapInstance) {
            setTimeout(() => {
              storyMapInstance.invalidateSize();
              if (storyMapBounds && storyMapBounds.length > 1) {
                storyMapInstance.fitBounds(storyMapBounds, { padding: [30, 30] });
              }
            }, 250);
          }
        }
      }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".card-section").forEach((sec) => observer.observe(sec));

  // 1. Pantalla de desbloqueo con corazón
  document.getElementById("brand-name").textContent = cfg.bienvenida.marca;
  document.getElementById("unlock-para").textContent = cfg.para;
  document.getElementById("unlock-de").textContent = `De ${cfg.de} ❤️`;
  document.getElementById("unlock-quote").textContent = `“${cfg.bienvenida.frase}”`;

  let taps = 0;
  const needed = cfg.bienvenida.toquesNecesarios;
  const heartBtn = document.getElementById("heart-btn");
  const fillRect = document.getElementById("heart-fill-rect");
  const unlockScreen = document.getElementById("unlock-screen");
  const giftMain = document.getElementById("gift-main");

  heartBtn.addEventListener("click", () => {
    taps++;
    heartBtn.classList.remove("pulse");
    void heartBtn.offsetWidth;
    heartBtn.classList.add("pulse");

    const pct = Math.min(taps / needed, 1);
    fillRect.setAttribute("y", String(90 - pct * 90));

    if (taps >= needed) {
      burstHearts(window.innerWidth / 2, window.innerHeight / 2, 22);
      setTimeout(() => {
        unlockScreen.classList.add("hidden");
        giftMain.classList.remove("hidden");
        initMap();
      }, 350);
    }
  });

  // 2. Hero y Cierre
  document.getElementById("hero-img").src = cfg.fotoPrincipal;
  document.getElementById("hero-para").textContent = cfg.para;
  document.getElementById("hero-couple").textContent = cfg.pareja;
  document.getElementById("hero-meta").textContent = `DE ${cfg.de.toUpperCase()} • ${cfg.fechaTexto}`;

  const closingImg = document.getElementById("closing-img");
  const closingVideo = document.getElementById("closing-video");
  if (cfg.videoCierre) {
    closingVideo.src = cfg.videoCierre;
    closingVideo.classList.remove("hidden");
  } else if (cfg.fotoCierre) {
    closingImg.src = cfg.fotoCierre;
    closingImg.classList.remove("hidden");
  }
  document.getElementById("closing-couple").textContent = cfg.pareja;
  document.getElementById("closing-sub").textContent = `Para ${cfg.para}, con todo mi cariño`;
  document.getElementById("closing-from").textContent = `— ${cfg.de.toUpperCase()}`;

  // 3. Nuestra Canción
  const songCover = document.getElementById("song-cover");
  const songAudio = document.getElementById("song-audio");
  const songPlayBtn = document.getElementById("song-play-btn");
  songCover.src = cfg.cancion.portada;
  document.getElementById("song-title").textContent = cfg.cancion.titulo;
  document.getElementById("song-artist").textContent = cfg.cancion.artista;
  if (cfg.cancion.audioUrl) songAudio.src = cfg.cancion.audioUrl;

  let songPlaying = false;
  songPlayBtn.addEventListener("click", () => {
    songPlaying = !songPlaying;
    songCover.classList.toggle("spinning", songPlaying);
    songPlayBtn.textContent = songPlaying ? "❚❚" : "▶";
    if (cfg.cancion.audioUrl) {
      songPlaying ? songAudio.play() : songAudio.pause();
    }
  });

  // 4. Galería Carrusel
  const track = document.getElementById("carousel-track");
  const dotsWrap = document.getElementById("carousel-dots");
  const counter = document.getElementById("carousel-counter");
  let currentSlide = 0;

  cfg.galeria.forEach((item, idx) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    slide.innerHTML = `<img src="${item.imagen}" alt="${item.pie}" loading="lazy" />`;
    track.appendChild(slide);

    const dot = document.createElement("span");
    dot.className = `dot ${idx === 0 ? "active" : ""}`;
    dot.addEventListener("click", () => goToSlide(idx));
    dotsWrap.appendChild(dot);
  });

  function goToSlide(index) {
    currentSlide = (index + cfg.galeria.length) % cfg.galeria.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    counter.textContent = `${currentSlide + 1} / ${cfg.galeria.length}`;
    document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  }
  goToSlide(0);
  document.getElementById("prev-slide").addEventListener("click", () => goToSlide(currentSlide - 1));
  document.getElementById("next-slide").addEventListener("click", () => goToSlide(currentSlide + 1));

  // 5. Carta
  const letterBody = document.getElementById("letter-body");
  cfg.carta.forEach((p) => {
    const el = document.createElement("p");
    el.textContent = p;
    letterBody.appendChild(el);
  });

  // 6. Línea del tiempo y contador de días
  const start = new Date(cfg.fechaInicio + "T00:00:00");
  const diffDays = Math.max(0, Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24)));
  document.getElementById("days-count").textContent = diffDays;
  document.getElementById("days-since").textContent = `Desde ${cfg.fechaTexto.toLowerCase()}`;
  document.getElementById("days-city").textContent = `📍 Todo empezó en ${cfg.ciudadInicio}`;

  const timelineList = document.getElementById("timeline-list");
  cfg.lineaTiempo.forEach((item) => {
    const div = document.createElement("div");
    div.className = "timeline-item";
    div.innerHTML = `
      <img src="${item.imagen}" alt="${item.titulo}" class="timeline-thumb" />
      <div>
        <p class="timeline-date">${item.fecha}</p>
        <h3 class="timeline-title">${item.titulo}</h3>
        <p class="timeline-desc">${item.descripcion}</p>
      </div>
    `;
    timelineList.appendChild(div);
  });

  // 7. Mensaje de voz (desactivado y comentado)
  /*
  if (cfg.mensajeVoz && document.getElementById("voice-play-btn")) {
    document.getElementById("voice-from").textContent = `De ${cfg.de}`;
    document.getElementById("voice-duration").textContent = cfg.mensajeVoz.duracionTexto;
    document.getElementById("voice-subtitle").textContent = `“${cfg.mensajeVoz.subtitulo}”`;
    const waveform = document.getElementById("voice-waveform");
    const heights = [30, 55, 80, 45, 90, 65, 40, 85, 70, 50, 95, 60, 35, 75, 50, 80, 45, 65, 40, 30];
    heights.forEach((h) => {
      const bar = document.createElement("div");
      bar.className = "wave-bar";
      bar.style.height = `${h}%`;
      waveform.appendChild(bar);
    });

    const voiceAudio = document.getElementById("voice-audio");
    const voicePlayBtn = document.getElementById("voice-play-btn");
    if (cfg.mensajeVoz.audioUrl) voiceAudio.src = cfg.mensajeVoz.audioUrl;

    let voicePlaying = false;
    voicePlayBtn.addEventListener("click", () => {
      voicePlaying = !voicePlaying;
      voicePlayBtn.textContent = voicePlaying ? "❚❚" : "▶";
      document.querySelectorAll(".wave-bar").forEach((b) => b.classList.toggle("active", voicePlaying));
      if (cfg.mensajeVoz.audioUrl) {
        voicePlaying ? voiceAudio.play() : voiceAudio.pause();
      }
    });
  }
  */

  // 8. Mapa interactivo (Leaflet local + CartoDB Voyager)
  let mapInitialized = false;
  function initMap() {
    if (mapInitialized) return;
    mapInitialized = true;

    const placesList = document.getElementById("places-list");
    placesList.innerHTML = "";
    const markers = [];

    if (typeof L !== "undefined" && cfg.lugares && cfg.lugares.length > 0) {
      storyMapInstance = L.map("story-map", {
        scrollWheelZoom: false,
      }).setView([cfg.lugares[0].lat, cfg.lugares[0].lng], 6);

      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri",
        maxZoom: 18,
      }).addTo(storyMapInstance);

      storyMapBounds = [];
      cfg.lugares.forEach((lugar) => {
        storyMapBounds.push([lugar.lat, lugar.lng]);
        const icon = L.divIcon({
          className: "custom-pin",
          html: `<div style="background:#9e1b32;color:#fff;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:12px;border:2px solid #d4a359;box-shadow:0 3px 8px rgba(0,0,0,.45)">${lugar.numero}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });
        const marker = L.marker([lugar.lat, lugar.lng], { icon }).addTo(storyMapInstance);
        marker.bindPopup(`<b>${lugar.titulo}</b><br>${lugar.fecha}`);
        markers.push(marker);
      });

      setTimeout(() => {
        storyMapInstance.invalidateSize();
        if (storyMapBounds.length > 1) {
          storyMapInstance.fitBounds(storyMapBounds, { padding: [30, 30] });
        }
      }, 300);
    }

    cfg.lugares.forEach((lugar, idx) => {
      const card = document.createElement("div");
      card.className = "place-card";
      card.innerHTML = `
        <div class="place-num">${lugar.numero}</div>
        <div>
          <span class="place-title">${lugar.titulo}</span>
          <span class="place-date">${lugar.fecha}</span>
          <p class="place-desc">${lugar.descripcion}</p>
        </div>
      `;
      card.addEventListener("click", () => {
        if (storyMapInstance && markers[idx]) {
          storyMapInstance.invalidateSize();
          storyMapInstance.flyTo([lugar.lat, lugar.lng], 12, { duration: 1.2 });
          markers[idx].openPopup();
          document.getElementById("story-map").scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
      placesList.appendChild(card);
    });
  }

  // 9. Quiz y Vale Final
  const quizModal = document.getElementById("quiz-modal");
  const quizStage = document.getElementById("quiz-stage");
  const voucherStage = document.getElementById("voucher-stage");
  let quizIdx = 0;

  document.getElementById("start-quiz-btn").addEventListener("click", () => {
    quizIdx = 0;
    quizStage.classList.remove("hidden");
    voucherStage.classList.add("hidden");
    quizModal.classList.remove("hidden");
    renderQuiz();
  });

  document.getElementById("close-quiz-btn").addEventListener("click", () => quizModal.classList.add("hidden"));
  document.getElementById("back-to-gift-btn").addEventListener("click", () => quizModal.classList.add("hidden"));

  function renderQuiz() {
    const q = cfg.quiz[quizIdx];
    document.getElementById("quiz-step-label").textContent = `PREGUNTA ${quizIdx + 1} DE ${cfg.quiz.length}`;
    document.getElementById("quiz-question").textContent = q.pregunta;
    document.getElementById("quiz-feedback").textContent = "";

    const prog = document.getElementById("quiz-progress");
    prog.innerHTML = "";
    cfg.quiz.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.className = `quiz-dot ${i <= quizIdx ? "active" : ""}`;
      prog.appendChild(dot);
    });

    const opts = document.getElementById("quiz-options");
    opts.innerHTML = "";
    q.opciones.forEach((op, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = op;
      btn.addEventListener("click", () => {
        if (i === q.correcta) {
          btn.classList.add("correct");
          document.getElementById("quiz-feedback").textContent = "¡Sí! ❤️";
          setTimeout(() => {
            quizIdx++;
            if (quizIdx < cfg.quiz.length) {
              renderQuiz();
            } else {
              quizStage.classList.add("hidden");
              voucherStage.classList.remove("hidden");
              burstHearts(window.innerWidth / 2, window.innerHeight / 2, 26);
              document.getElementById("voucher-title").textContent = cfg.vale.titulo;
              document.getElementById("voucher-text").textContent = cfg.vale.texto;
              document.getElementById("voucher-from").textContent = `— ${cfg.de.toUpperCase()}`;
            }
          }, 700);
        } else {
          btn.classList.add("wrong");
          document.getElementById("quiz-feedback").textContent = "Intenta otra vez 😉";
        }
      });
      opts.appendChild(btn);
    });
  }
});
