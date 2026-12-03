const filterButtons = document.querySelectorAll(".filter-button");
const destinationCards = document.querySelectorAll(".destination-card");
const emptyState = document.getElementById("emptyState");
const destinationModal = document.getElementById("destinationModal");
const modalTitle = document.getElementById("modalTitle");
const modalLocation = document.querySelector(".modal-location");
const modalDescription = document.querySelector(".modal-description");
const modalHighlights = document.querySelector(".modal-highlight-text");
const modalTip = document.querySelector(".modal-tip-text");
const modalClose = document.querySelector(".modal-close");
const modalMapLink = document.getElementById("modalMapLink");
const mapSelect = document.getElementById("mapSelect");
const mapFrame = document.getElementById("mapFrame");
const mapSelected = document.getElementById("mapSelected");
const directionsLink = document.getElementById("directionsLink");
const openMapLink = document.getElementById("openMapLink");
const dayTabs = document.querySelectorAll(".day-tab");
const reviewForm = document.getElementById("reviewForm");
const reviewList = document.getElementById("reviewList");
const reviewStatus = document.getElementById("reviewStatus");
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const tobaVideo = document.getElementById("tobaVideo");
const videoStatus = document.getElementById("videoStatus");
const budgetForm = document.getElementById("budgetForm");
const budgetResult = document.getElementById("budgetResult");
let activeMapId = mapSelect.value;

const itineraries = {
  "1": {
    title: "Medan: sejarah & cita rasa",
    description: "Jelajahi kawasan bersejarah Medan, kunjungi Istana Maimun, lalu tutup hari dengan mencicipi hidangan lokal.",
    stops: ["Istana Maimun", "Masjid Raya Al-Mashun", "Kuliner Medan"],
    note: "Rute dalam kota; sesuaikan urutan dengan jam buka dan kondisi lalu lintas.",
    destination: "Kuliner Medan, Sumatera Utara",
    waypoints: "Istana Maimun, Medan|Masjid Raya Al-Mashun, Medan"
  },
  "2": {
    title: "Karo: udara sejuk & lanskap tinggi",
    description: "Berangkat dari Medan menuju Berastagi, nikmati suasana dataran tinggi, lalu singgah ke Air Terjun Sipiso-piso.",
    stops: ["Medan", "Berastagi", "Air Terjun Sipiso-piso"],
    note: "Perjalanan darat cukup panjang; pertimbangkan bermalam dan cek kondisi jalan sebelum berangkat.",
    destination: "Air Terjun Sipiso-piso, Sumatera Utara",
    waypoints: "Berastagi, Sumatera Utara"
  },
  "3": {
    title: "Danau Toba: perjalanan lintas cerita",
    description: "Susun perjalanan dari Medan menuju Parapat dan Samosir, dengan waktu untuk mengenal Huta Siallagan serta budaya setempat.",
    stops: ["Medan", "Parapat", "Samosir", "Huta Siallagan"],
    note: "Periksa jadwal feri dan alokasikan waktu untuk perjalanan darat serta penyeberangan.",
    destination: "Huta Siallagan, Samosir, Sumatera Utara",
    waypoints: "Parapat, Sumatera Utara|Samosir, Sumatera Utara"
  }
};

function updateMap(option) {
  const latitude = Number(option.dataset.lat);
  const longitude = Number(option.dataset.lon);
  const label = option.dataset.label;

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || !label) {
    throw new Error("Koordinat atau nama destinasi pada peta tidak valid.");
  }

  const latitudePadding = 0.12;
  const longitudePadding = 0.16;
  const bounds = [
    longitude - longitudePadding,
    latitude - latitudePadding,
    longitude + longitudePadding,
    latitude + latitudePadding
  ].join("%2C");

  mapSelected.textContent = label;
  mapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bounds}&layer=mapnik&marker=${latitude}%2C${longitude}`;
  directionsLink.href = `https://www.google.com/maps/dir/?api=1&destination=${latitude}%2C${longitude}`;
  openMapLink.href = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=12/${latitude}/${longitude}`;
  activeMapId = option.value;
}

function selectMap(destinationId) {
  const option = Array.from(mapSelect.options).find((item) => item.value === destinationId);

  if (!option) {
    console.error(`Destinasi peta tidak ditemukan: ${destinationId}`);
    return;
  }

  mapSelect.value = destinationId;
  updateMap(option);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    destinationCards.forEach((card) => {
      const matchesCategory = selectedCategory === "semua" || card.dataset.category === selectedCategory;
      card.classList.toggle("hidden", !matchesCategory);
    });

    emptyState.hidden = Array.from(destinationCards).some((card) => !card.classList.contains("hidden"));
  });
});

document.querySelectorAll(".card-open").forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.name;
    modalLocation.textContent = button.dataset.location;
    modalDescription.textContent = button.dataset.description;
    modalHighlights.textContent = button.dataset.highlight;
    modalTip.textContent = button.dataset.tip;
    activeMapId = button.dataset.map;
    destinationModal.showModal();
  });
});

document.querySelectorAll(".card-map").forEach((button) => {
  button.addEventListener("click", () => {
    selectMap(button.dataset.mapTarget);
    document.getElementById("peta").scrollIntoView({ behavior: "smooth" });
  });
});

mapSelect.addEventListener("change", () => updateMap(mapSelect.selectedOptions[0]));

modalClose.addEventListener("click", () => destinationModal.close());

modalMapLink.addEventListener("click", () => {
  selectMap(activeMapId);
  destinationModal.close();
  document.getElementById("peta").scrollIntoView({ behavior: "smooth" });
});

destinationModal.addEventListener("click", (event) => {
  if (event.target === destinationModal) {
    destinationModal.close();
  }
});

dayTabs.forEach((button) => {
  button.addEventListener("click", () => {
    const itinerary = itineraries[button.dataset.days];

    if (!itinerary) {
      console.error(`Rekomendasi perjalanan tidak ditemukan: ${button.dataset.days}`);
      return;
    }

    dayTabs.forEach((tab) => {
      tab.classList.remove("active");
      tab.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    document.getElementById("itineraryDuration").textContent = `${button.dataset.days} HARI`;
    document.getElementById("itineraryTitle").textContent = itinerary.title;
    document.getElementById("itineraryDescription").textContent = itinerary.description;
    document.getElementById("itineraryNote").textContent = itinerary.note;

    const routeStops = document.getElementById("routeStops");
    routeStops.replaceChildren();
    itinerary.stops.forEach((stop, index) => {
      const stopElement = document.createElement("span");
      stopElement.textContent = stop;
      routeStops.append(stopElement);

      if (index < itinerary.stops.length - 1) {
        const separator = document.createElement("i");
        separator.textContent = "→";
        routeStops.append(separator);
      }
    });

    const routeUrl = new URL("https://www.google.com/maps/dir/");
    routeUrl.searchParams.set("api", "1");
    routeUrl.searchParams.set("origin", "Medan, Sumatera Utara");
    routeUrl.searchParams.set("destination", itinerary.destination);
    routeUrl.searchParams.set("waypoints", itinerary.waypoints);
    document.getElementById("routeLink").href = routeUrl.toString();
  });
});

budgetForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(budgetForm);
  const people = Number(formData.get("people"));
  const days = Number(formData.get("days"));
  const transport = Number(formData.get("transport"));
  const stay = Number(formData.get("stay"));
  const meals = Number(formData.get("meals"));
  const activities = Number(formData.get("activities"));
  const costs = [transport, stay, meals, activities];

  if (!Number.isInteger(people) || people < 1 || !Number.isInteger(days) || days < 1 || costs.some((cost) => !Number.isFinite(cost) || cost < 0)) {
    budgetResult.textContent = "Periksa kembali jumlah wisatawan, jumlah hari, dan semua biaya.";
    return;
  }

  const total = transport + people * ((days - 1) * stay + days * meals + activities);
  if (!Number.isFinite(total)) {
    budgetResult.textContent = "Total biaya terlalu besar untuk dihitung. Periksa kembali angka yang dimasukkan.";
    return;
  }

  const currency = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  });
  budgetResult.textContent = `Estimasi total untuk ${people} wisatawan: ${currency.format(total)} · ${currency.format(total / people)} per orang.`;
});

const reviewStorageKey = "wonderfulNorthSumatraReviews";

function readReviews() {
  try {
    const savedReviews = localStorage.getItem(reviewStorageKey);

    if (!savedReviews) {
      return [];
    }

    const parsedReviews = JSON.parse(savedReviews);

    if (
      !Array.isArray(parsedReviews) ||
      parsedReviews.some((review) =>
        !review ||
        typeof review.name !== "string" ||
        typeof review.destination !== "string" ||
        typeof review.message !== "string" ||
        !Number.isInteger(review.rating) ||
        review.rating < 1 ||
        review.rating > 5 ||
        typeof review.date !== "string"
      )
    ) {
      throw new TypeError("Format ulasan tersimpan tidak valid.");
    }

    return parsedReviews;
  } catch (error) {
    console.error("Ulasan lokal tidak dapat dibaca.", error);
    reviewStatus.textContent = "Ulasan lokal tidak dapat dibaca. Penyimpanan browser mungkin berisi data yang rusak.";
    return [];
  }
}

function renderReviews(reviews) {
  reviewList.replaceChildren();

  if (reviews.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "review-empty";
    emptyMessage.textContent = "Belum ada cerita. Jadilah yang pertama berbagi.";
    reviewList.append(emptyMessage);
    return;
  }

  reviews.slice().reverse().forEach((review) => {
    const item = document.createElement("article");
    item.className = "review-item";

    const heading = document.createElement("h3");
    heading.textContent = `${review.name} · ${review.destination}`;

    const rating = document.createElement("div");
    rating.className = "review-stars";
    rating.textContent = `${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;
    rating.setAttribute("aria-label", `Penilaian ${review.rating} dari 5`);

    const message = document.createElement("p");
    message.textContent = review.message;

    const meta = document.createElement("p");
    meta.className = "review-meta";
    meta.textContent = `${review.date} · tersimpan di perangkat ini`;

    item.append(heading, rating, message, meta);
    reviewList.append(item);
  });
}

let reviews = readReviews();
renderReviews(reviews);

reviewForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(reviewForm);
  const review = {
    name: String(formData.get("name")).trim(),
    destination: String(formData.get("destination")),
    rating: Number(formData.get("rating")),
    message: String(formData.get("message")).trim(),
    date: new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date())
  };

  if (!review.name || !review.destination || !review.message || review.rating < 1 || review.rating > 5) {
    reviewStatus.textContent = "Lengkapi semua kolom dengan informasi yang valid.";
    return;
  }

  try {
    const updatedReviews = [...reviews, review].slice(-20);
    localStorage.setItem(reviewStorageKey, JSON.stringify(updatedReviews));
    reviews = updatedReviews;
    renderReviews(reviews);
    reviewForm.reset();
    reviewStatus.textContent = "Cerita tersimpan di browser ini dan belum dikirim ke server.";
  } catch (error) {
    console.error("Ulasan tidak dapat disimpan di browser.", error);
    reviewStatus.textContent = "Cerita belum tersimpan. Periksa pengaturan penyimpanan browser dan coba lagi.";
  }
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Buka navigasi" : "Tutup navigasi");
  primaryNav.classList.toggle("open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");
    primaryNav.classList.remove("open");
  });
});

tobaVideo.addEventListener("error", () => {
  videoStatus.hidden = false;
});

tobaVideo.addEventListener("loadeddata", () => {
  videoStatus.hidden = true;
});

if (tobaVideo.error || tobaVideo.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
  videoStatus.hidden = false;
}

updateMap(mapSelect.selectedOptions[0]);
