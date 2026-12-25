document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
  }

  const topBtn = document.getElementById("topBtn");
  window.addEventListener("scroll", function () {
    if (!topBtn) return;
    topBtn.style.display = window.scrollY > 360 ? "flex" : "none";
  });
  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const destinationData = {
    dubai: {
      title: "Dubai",
      description: "Modern architecture, desert safaris, luxury shopping, and seamless family or corporate itineraries.",
      bestTime: "November to March",
      seasons: [
        { name: "Winter (Peak)", months: "Nov – Mar", note: "Pleasant 20–28°C days, ideal for desert safaris & outdoor dining." },
        { name: "Spring / Summer", months: "Apr – Sep", note: "Warm to very hot; best for luxury malls, indoor attractions & hotel deals." },
        { name: "Autumn", months: "Oct", note: "Transition heat with early-season events and coastal breezes." }
      ],
      highlights: ["Burj Khalifa", "Desert Safari", "Dubai Marina Cruise", "Luxury Resorts"],
      images: ["images/destinations/dubai.jpg", "images/hero/hero1.jpg", "images/hero/hero2.jpg", "images/hero/hero4.jpg"]
    },
    bali: {
      title: "Bali",
      description: "Bali is Indonesia's iconic island for luxury resorts, beaches, temples, rice terraces, and honeymoon escapes.",
      bestTime: "April to October",
      seasons: [
        { name: "Dry Season", months: "Apr – Oct", note: "Sunny skies, lower humidity, great for beaches, surfing & Ubud." },
        { name: "Shoulder / Early Wet", months: "Nov – Dec", note: "Brief afternoon showers with lush greenery and festive stays." },
        { name: "Peak Monsoon", months: "Jan – Mar", note: "Tropical rain bursts; quieter villas and wellness retreats." }
      ],
      highlights: ["Uluwatu Temple", "Tanah Lot Temple", "Nusa Penida", "Tegallalang Rice Terraces", "Seminyak Beach"],
      images: ["images/attractions/bali1.jpg", "images/attractions/bali2.jpg", "images/attractions/bali3.jpg", "images/attractions/bali4.jpg"]
    },
    maldives: {
      title: "Maldives",
      description: "Private overwater villas, turquoise lagoons, and curated island transfers for couples and families.",
      bestTime: "November to April",
      seasons: [
        { name: "Northeast Monsoon (Dry)", months: "Nov – Apr", note: "Crystal visibility, calm seas, prime diving & honeymoon weather." },
        { name: "Southwest Monsoon (Wet)", months: "May – Oct", note: "Passing squalls, surf swells, and strong resort value." }
      ],
      highlights: ["Water Villa Stays", "Sunset Cruises", "Coral Snorkeling", "Private Dining"],
      images: ["images/destinations/maldives.jpg", "images/hero/hero2.jpg", "images/hero/hero1.jpg", "images/hero/hero4.jpg"]
    },
    mauritius: {
      title: "Mauritius",
      description: "White-sand coastlines, volcanic peaks, and all-inclusive beachfront resorts across the Indian Ocean.",
      bestTime: "May to December",
      seasons: [
        { name: "Cool & Dry", months: "May – Nov", note: "Comfortable breezes, ideal for beaches, catamarans & hikes." },
        { name: "Warm Summer", months: "Dec – Apr", note: "Hotter, wetter spells (especially Jan–Mar) with vibrant lagoons." }
      ],
      highlights: ["Le Morne Peninsula", "Ile aux Cerfs", "Chamarel Seven Coloured Earth", "Catamaran Tours"],
      images: ["images/destinations/mauritius.jpg", "images/hero/hero3.jpg", "images/hero/hero5.jpg", "images/hero/hero1.jpg"]
    },
    switzerland: {
      title: "Switzerland",
      description: "Scenic rail journeys, snow-dusted Alpine peaks, lakefront promenades, and effortless European luxury.",
      bestTime: "June to September & December to February",
      seasons: [
        { name: "Summer & Early Autumn", months: "Jun – Sep", note: "Lush valleys, glacier trains, mountain passes & lake cruises." },
        { name: "Winter Ski Season", months: "Dec – Feb", note: "Crisp snow, Alpine resorts, Christmas markets & thermal spas." },
        { name: "Shoulder Months", months: "Mar – May, Oct – Nov", note: "Fewer crowds; verify cable-car maintenance schedules." }
      ],
      highlights: ["Jungfraujoch", "Lake Lucerne", "Glacier Express", "Zermatt"],
      images: ["images/hero/hero1.jpg", "images/hero/hero3.jpg", "images/destinations/dubai.jpg", "images/hero/hero5.jpg"]
    },
    singapore: {
      title: "Singapore",
      description: "Clean cityscapes, Marina Bay icons, Michelin-caliber dining, and family-friendly theme parks.",
      bestTime: "February to April & July to September",
      seasons: [
        { name: "Drier Window", months: "Feb – Apr", note: "Slightly lower rainfall for rooftops, gardens & walking tours." },
        { name: "Mid-Year", months: "May – Oct", note: "Warm equatorial climate with great shopping & festival calendars." },
        { name: "Year-End Rains", months: "Nov – Jan", note: "Short tropical downpours; ideal for museums & Sentosa." }
      ],
      highlights: ["Marina Bay Sands", "Gardens by the Bay", "Sentosa Island", "Jewel Changi"],
      images: ["images/hero/hero2.jpg", "images/destinations/dubai.jpg", "images/hero/hero4.jpg", "images/attractions/bali1.jpg"]
    },
    vietnam: {
      title: "Vietnam",
      description: "Emerald bays, lantern-lit old towns, heritage cruises, and rich culinary routes from north to south.",
      bestTime: "February to April",
      seasons: [
        { name: "Spring", months: "Feb – Apr", note: "Balanced temperatures across Ha Long Bay, Da Nang & Ho Chi Minh." },
        { name: "Summer", months: "May – Aug", note: "Sunny beaches in central Vietnam; heavier rains in the south." },
        { name: "Autumn", months: "Sep – Nov", note: "Cooler northern skies; watch central coast typhoon windows." }
      ],
      highlights: ["Ha Long Bay Cruise", "Hoi An Ancient Town", "Ba Na Hills", "Mekong Delta"],
      images: ["images/hero/hero3.jpg", "images/attractions/bali2.jpg", "images/attractions/bali3.jpg", "images/hero/hero5.jpg"]
    },
    rajasthan: {
      title: "Rajasthan",
      description: "Royal forts, heritage havelis, desert camps, and curated palace stays across Jaipur, Udaipur, and Jodhpur.",
      bestTime: "October to March",
      seasons: [
        { name: "Royal Winter", months: "Oct – Mar", note: "Crisp mornings and sunny afternoons for forts, safaris & lakes." },
        { name: "Summer", months: "Apr – Jun", note: "Very hot desert days; best for short palace retreats." },
        { name: "Monsoon", months: "Jul – Sep", note: "Dramatic clouds over Udaipur lakes and Aravalli hills." }
      ],
      highlights: ["Jaipur Amber Fort", "Udaipur Lake Pichola", "Jaisalmer Dunes", "Heritage Palaces"],
      images: ["images/hero/hero4.jpg", "images/hero/hero5.jpg", "images/destinations/dubai.jpg", "images/attractions/bali4.jpg"]
    }
  };

  const titleEl = document.getElementById("placeTitle");
  const descEl = document.getElementById("placeDesc");
  const bestTimeEl = document.getElementById("placeBestTime");
  const seasonsEl = document.getElementById("placeSeasons");
  const highlightsEl = document.getElementById("placeHighlights");
  const galleryEl = document.getElementById("placeGallery");
  const detailsEl = document.getElementById("destination-details");
  const extraGrid = document.getElementById("extraDestinationsGrid");
  const toggleMoreBtn = document.getElementById("toggleMoreDestinations");

  let activeGalleryImages = [];
  let activeLightboxIndex = 0;
  let lightboxEl = null;

  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;
    lightboxEl = document.createElement("div");
    lightboxEl.className = "dest-lightbox";
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-modal", "true");
    lightboxEl.setAttribute("aria-label", "Destination photo viewer");
    lightboxEl.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="Close gallery"><i class="fa-solid fa-xmark"></i></button>
      <button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous photo"><i class="fa-solid fa-chevron-left"></i></button>
      <div class="lightbox-stage">
        <img class="lightbox-img" src="" alt="">
        <div class="lightbox-counter"></div>
      </div>
      <button type="button" class="lightbox-nav lightbox-next" aria-label="Next photo"><i class="fa-solid fa-chevron-right"></i></button>
    `;
    document.body.appendChild(lightboxEl);

    const closeBtn = lightboxEl.querySelector(".lightbox-close");
    const prevBtn = lightboxEl.querySelector(".lightbox-prev");
    const nextBtn = lightboxEl.querySelector(".lightbox-next");
    const stageEl = lightboxEl.querySelector(".lightbox-stage");

    function updateLightbox() {
      if (!activeGalleryImages.length) return;
      activeLightboxIndex = (activeLightboxIndex + activeGalleryImages.length) % activeGalleryImages.length;
      const img = lightboxEl.querySelector(".lightbox-img");
      const counter = lightboxEl.querySelector(".lightbox-counter");
      img.src = activeGalleryImages[activeLightboxIndex];
      img.alt = (titleEl ? titleEl.textContent : "Destination") + " photo " + (activeLightboxIndex + 1);
      counter.textContent = (activeLightboxIndex + 1) + " / " + activeGalleryImages.length;
    }

    function closeLightbox() {
      lightboxEl.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", function (e) { e.stopPropagation(); activeLightboxIndex -= 1; updateLightbox(); });
    nextBtn.addEventListener("click", function (e) { e.stopPropagation(); activeLightboxIndex += 1; updateLightbox(); });
    lightboxEl.addEventListener("click", function (e) { if (e.target === lightboxEl) closeLightbox(); });

    let touchStartX = 0;
    stageEl.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    stageEl.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 45) {
        activeLightboxIndex += deltaX < 0 ? 1 : -1;
        updateLightbox();
      }
    }, { passive: true });

    document.addEventListener("keydown", function (e) {
      if (!lightboxEl.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") { activeLightboxIndex -= 1; updateLightbox(); }
      if (e.key === "ArrowRight") { activeLightboxIndex += 1; updateLightbox(); }
    });

    lightboxEl._openAt = function (index) {
      activeLightboxIndex = index;
      updateLightbox();
      lightboxEl.classList.add("is-open");
      document.body.style.overflow = "hidden";
    };
    return lightboxEl;
  }

  function renderDestination(placeKey, shouldScroll) {
    const place = destinationData[placeKey] || destinationData.dubai;
    document.querySelectorAll(".destination-card").forEach(function (card) {
      const isMatch = card.getAttribute("data-place") === placeKey;
      card.classList.toggle("active", isMatch);
      if (isMatch && extraGrid && extraGrid.contains(card)) {
        extraGrid.hidden = false;
        if (toggleMoreBtn) {
          toggleMoreBtn.setAttribute("aria-expanded", "true");
          toggleMoreBtn.innerHTML = '<i class="fa-solid fa-minus"></i> Show Fewer Destinations';
        }
      }
    });

    if (titleEl) titleEl.textContent = place.title;
    if (descEl) descEl.textContent = place.description;
    if (bestTimeEl) bestTimeEl.textContent = place.bestTime;

    if (seasonsEl) {
      seasonsEl.innerHTML = (place.seasons || []).map(function (s) {
        return '<div class="season-item"><strong>' + s.name + ' <span>(' + s.months + ')</span></strong><p>' + s.note + '</p></div>';
      }).join("");
    }

    if (highlightsEl) {
      highlightsEl.innerHTML = (place.highlights || []).map(function (h) {
        return '<span class="highlight-pill">' + h + '</span>';
      }).join("");
    }

    activeGalleryImages = (place.images || []).slice();
    if (galleryEl) {
      galleryEl.innerHTML = activeGalleryImages.map(function (src, idx) {
        return '<button type="button" class="gallery-thumb-btn" data-index="' + idx + '" aria-label="Open ' + place.title + ' photo ' + (idx + 1) + '">' +
          '<img src="' + src + '" alt="' + place.title + ' highlight ' + (idx + 1) + '">' +
          '<span class="thumb-zoom"><i class="fa-solid fa-magnifying-glass-plus"></i></span>' +
          '</button>';
      }).join("");

      galleryEl.querySelectorAll(".gallery-thumb-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const idx = Number(btn.getAttribute("data-index")) || 0;
          ensureLightbox()._openAt(idx);
        });
      });
    }

    if (shouldScroll && detailsEl) {
      const headerOffset = 88;
      const top = detailsEl.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }

  if (toggleMoreBtn && extraGrid) {
    toggleMoreBtn.addEventListener("click", function () {
      const expanding = extraGrid.hidden;
      extraGrid.hidden = !expanding;
      toggleMoreBtn.setAttribute("aria-expanded", String(expanding));
      toggleMoreBtn.innerHTML = expanding
        ? '<i class="fa-solid fa-minus"></i> Show Fewer Destinations'
        : '<i class="fa-solid fa-plus"></i> Show More Destinations';
    });
  }

  document.querySelectorAll(".destination-card").forEach(function (card) {
    card.addEventListener("click", function () {
      const key = card.getAttribute("data-place");
      renderDestination(key, true);
    });
  });

  if (titleEl && galleryEl) {
    const params = new URLSearchParams(window.location.search);
    const hashKey = (window.location.hash || "").replace("#", "").toLowerCase();
    const queryKey = (params.get("place") || "").toLowerCase();
    const initialKey = destinationData[queryKey] ? queryKey : (destinationData[hashKey] ? hashKey : "dubai");
    const shouldScrollInitial = Boolean(destinationData[queryKey] || destinationData[hashKey] || window.location.hash === "#destination-details");
    renderDestination(initialKey, shouldScrollInitial);
  }
});
