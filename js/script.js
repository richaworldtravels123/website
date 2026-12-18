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
    bali: {
      title: "Bali",
      description: "Bali is Indonesia's iconic island for luxury resorts, beaches, temples, rice terraces, and honeymoon escapes.",
      bestTime: "April to October",
      highlights: ["Uluwatu Temple", "Tanah Lot Temple", "Nusa Penida", "Tegallalang Rice Terraces", "Seminyak Beach"],
      images: ["images/attractions/bali1.jpg", "images/attractions/bali2.jpg", "images/attractions/bali3.jpg", "images/attractions/bali4.jpg"]
    },
    maldives: {
      title: "Maldives",
      description: "Private overwater villas, turquoise lagoons, and curated island transfers for couples and families.",
      bestTime: "November to April",
      highlights: ["Water Villa Stays", "Sunset Cruises", "Coral Snorkeling", "Private Dining"],
      images: ["images/destinations/maldives.jpg", "images/hero/hero2.jpg", "images/hero/hero1.jpg", "images/hero/hero4.jpg"]
    },
    mauritius: {
      title: "Mauritius",
      description: "White-sand coastlines, volcanic peaks, and all-inclusive beachfront resorts across the Indian Ocean.",
      bestTime: "May to December",
      highlights: ["Le Morne Peninsula", "Ile aux Cerfs", "Chamarel Seven Coloured Earth", "Catamaran Tours"],
      images: ["images/destinations/mauritius.jpg", "images/hero/hero3.jpg", "images/hero/hero5.jpg", "images/hero/hero1.jpg"]
    },
    dubai: {
      title: "Dubai",
      description: "Modern architecture, desert safaris, luxury shopping, and seamless family or corporate itineraries.",
      bestTime: "November to March",
      highlights: ["Burj Khalifa", "Desert Safari", "Dubai Marina Cruise", "Luxury Malls"],
      images: ["images/destinations/dubai.jpg", "images/hero/hero1.jpg", "images/hero/hero2.jpg", "images/hero/hero4.jpg"]
    }
  };

  const cards = document.querySelectorAll(".destination-card[data-place]");
  function loadDestination(place) {
    const data = destinationData[place] || destinationData.dubai;
    const titleEl = document.getElementById("destinationTitle");
    if (!titleEl) return;
    titleEl.textContent = data.title;
    document.getElementById("destinationDescription").textContent = data.description;
    document.getElementById("bestTime").textContent = data.bestTime;
    const list = document.getElementById("highlights");
    list.innerHTML = data.highlights.map(item => `<li><i class="fa-solid fa-check"></i> ${item}</li>`).join("");
    ["gallery1", "gallery2", "gallery3", "gallery4"].forEach((id, idx) => {
      const img = document.getElementById(id);
      if (img && data.images[idx]) img.src = data.images[idx];
    });
  }
  cards.forEach(card => {
    card.addEventListener("click", function () {
      loadDestination(this.dataset.place);
      cards.forEach(c => c.classList.remove("active"));
      this.classList.add("active");
    });
  });
  if (cards.length) loadDestination("dubai");

  const enquiryForm = document.getElementById("enquiryForm");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("eqName").value.trim();
      const phone = document.getElementById("eqPhone").value.trim();
      const dest = document.getElementById("eqDestination").value.trim();
      const purpose = document.getElementById("eqPurpose").value.trim();
      const travelers = document.getElementById("eqTravelers").value.trim();
      const nights = document.getElementById("eqNights").value.trim();
      const requests = document.getElementById("eqRequests").value.trim();
      const msg = [
        "Hello Richa World Travels, I would like a holiday enquiry:",
        `Name: ${name}`,
        `Contact Number: ${phone}`,
        `Destination: ${dest}`,
        `Purpose: ${purpose}`,
        `Number of Travelers: ${travelers || "N/A"}`,
        `Number of Nights: ${nights || "N/A"}`,
        `Special Requests: ${requests || "None"}`
      ].join("\n");
      window.open(`https://wa.me/919672999697?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }
});
