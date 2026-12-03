const STORAGE = {
  users: "cineva.demo.users",
  currentUser: "cineva.demo.currentUser",
  bookings: "cineva.demo.bookings",
  occupiedSeats: "cineva.demo.occupiedSeats"
};

const movies = [
  { id: "RC16", title: "Peddi", tagline: "Malli pudtama enti", genre: "Sci-Fi", language: "Telugu", rating: "8.7", duration: "2h 18m", bg: "linear-gradient(145deg,#293b58,#b06149 55%,#161621)", art: "photo-1534796636912-3b95b3ab5986", poster: "assets/peddi-poster.png", trailerId: "sF2dj7ycZvA", description: "When the stars begin to disappear, one pilot races to bring the last signal home." },
  { id: "MARVEL", title: "Avengers doomsday", tagline: "Hell answers to me", genre: "Thriller", language: "English", rating: "8.2", duration: "1h 54m", bg: "linear-gradient(145deg,#1d5971,#182c4c 60%,#0d101b)", art: "photo-1519608487953-e999c86e7455", poster: "assets/avengers-doomsday-poster.png", trailerId: "Wb8Tq_HD4E8", description: "One night. Two strangers. A city full of stories waiting to be uncovered." },
  { id: "NTR31", title: "Dragon", tagline: "Porpatuna kuda na kallo raku", genre: "Romance+violence", language: "Telugu", rating: "9.9", duration: "2h 06m", bg: "linear-gradient(145deg,#b45e46,#513d49 58%,#1a2636)", art: "photo-1507525428034-b723cf961d3e", poster: "assets/dragon-poster.png", trailerId: "FlOzIM7Yov4", description: "An old stack of letters brings two lives together in the season of rain." },
  { id: "Sun Pictures", title: "jailer", tagline: "Tiger ka Hukkum", genre: "Adventure", language: "English", rating: "9.1", duration: "1h 48m", bg: "linear-gradient(145deg,#27634a,#859659 50%,#263d3d)", art: "photo-1472396961693-142e6e269027", poster: "assets/jailer-poster.png", trailerId: "Y5BeWdODPqo", description: "Travel beyond the map and witness the wild places still waiting to be found." },
  { id: "SSMB29", title: "Varanasi", tagline: "Globe totter", genre: "Action", language: "Tamil", rating: "8.4", duration: "2h 21m", bg: "linear-gradient(145deg,#a63c30,#472332 58%,#13121b)", art: "photo-1519608487953-e999c86e7455", poster: "assets/varanasi-poster.png", trailerId: "DMD2uthghWE", description: "A retired racer has one last night to outrun a past that will not let go." },
  { id: "Prashanth neel's", title: "Salaar", tagline: "Khansaar errupekkala", genre: "Family", language: "Hindi", rating: "8.0", duration: "1h 42m", bg: "linear-gradient(145deg,#ef9b4b,#ba4a62 55%,#463d72)", art: "photo-1500530855697-b586d89ba3ee", poster: "assets/salaar-poster.png", trailerId: "4GPvYMKtrtI", description: "A spirited neighborhood team discovers that the best victories are shared." },
  { id: "Nitish tiwari's", title: "Ramayan", tagline: "Jai shree ram", genre: "Drama", language: "Telugu", rating: "8.3", duration: "2h 02m", bg: "linear-gradient(145deg,#806049,#5c5556 58%,#202433)", art: "photo-1470252649378-9c29740c9fa8", poster: "assets/ramayan-poster.png", trailerId: "1zip1rNaNYs", description: "A homecoming becomes a chance to find the people and place that shaped you." },
  { id: "Sujeeth", title: "OG", tagline: "The firestrome", genre: "Sci-Fi", language: "Telugu", rating: "8.6", duration: "2h 11m", bg: "linear-gradient(145deg,#335a77,#55426e 60%,#151824)", art: "photo-1446776811953-b23d57bd21aa", poster: "assets/og-poster.png", trailerId: "_8J8LwoVH_0", description: "The crew of a distant station receives a message from a voice they recognize." }
];

const theatres = [
  { id: "pvr-forum", name: "PVR INOX — Forum Mall", area: "Koramangala · 2.4 km", city: "Bengaluru", formats: "IMAX · Dolby Atmos", times: [["10:15 AM", 220], ["1:30 PM", 260], ["5:45 PM", 300], ["9:10 PM", 280]] },
  { id: "cinepolis-orion", name: "Cinépolis — Orion Mall", area: "Rajajinagar · 5.8 km", city: "Bengaluru", formats: "4K Laser · Dolby Atmos", times: [["10:45 AM", 200], ["2:00 PM", 240], ["6:15 PM", 290], ["9:40 PM", 270]] },
  { id: "inox-garuda", name: "INOX — Garuda Mall", area: "Ashok Nagar · 3.1 km", city: "Bengaluru", formats: "Insignia · 4K", times: [["11:00 AM", 240], ["2:45 PM", 280], ["6:30 PM", 320], ["10:00 PM", 300]] },
  { id: "pvr-hyd", name: "PVR — Inorbit Mall", area: "Madhapur · 1.8 km", city: "Hyderabad", formats: "IMAX · 4K Laser", times: [["10:30 AM", 210], ["1:45 PM", 250], ["5:30 PM", 290], ["9:00 PM", 270]] },
  { id: "asian-hyd", name: "Asian Cinemas — Gachibowli", area: "Gachibowli · 4.2 km", city: "Hyderabad", formats: "Dolby Atmos · 4K", times: [["10:00 AM", 190], ["1:15 PM", 230], ["5:00 PM", 270], ["8:45 PM", 250]] },
  { id: "pvr-chennai", name: "PVR — VR Chennai", area: "Anna Nagar · 2.1 km", city: "Chennai", formats: "IMAX · 4K Laser", times: [["10:30 AM", 220], ["1:45 PM", 260], ["5:30 PM", 300], ["9:00 PM", 280]] },
  { id: "sathyam-chennai", name: "Sathyam Cinemas", area: "Royapettah · 3.6 km", city: "Chennai", formats: "Escape · Dolby Atmos", times: [["10:15 AM", 200], ["1:30 PM", 240], ["5:15 PM", 280], ["8:50 PM", 260]] }
];

const locations = [...new Set([
  "Agartala", "Agra", "Ahmedabad", "Aizawl", "Ajmer", "Aligarh", "Amaravati",
  "Amritsar", "Asansol", "Aurangabad", "Bareilly", "Belagavi", "Bengaluru",
  "Bhilai", "Bhavnagar", "Bhopal", "Bhubaneswar", "Bikaner", "Bokaro",
  "Calicut", "Chandigarh", "Chennai", "Coimbatore", "Cuttack", "Daman",
  "Dehradun", "Dharamshala", "Dhanbad", "Dispur", "Durgapur", "Erode",
  "Faridabad", "Gairsain", "Gangtok", "Gandhinagar", "Ghaziabad", "Gorakhpur",
  "Guntur", "Guwahati", "Gwalior", "Gurugram", "Hubballi", "Hyderabad",
  "Imphal", "Indore", "Itanagar", "Jabalpur", "Jaipur", "Jalandhar", "Jammu",
  "Jamshedpur", "Jhansi", "Jodhpur", "Kakinada", "Kannur", "Kanpur", "Kavaratti",
  "Kochi", "Kolhapur", "Kollam", "Kohima", "Kolkata", "Kota", "Kozhikode",
  "Kurnool", "Leh", "Lucknow", "Ludhiana", "Madurai", "Mangaluru", "Meerut",
  "Moradabad", "Mumbai", "Mysuru", "Nagpur", "Nanded", "Nashik", "Nellore",
  "New Delhi", "Noida", "Palakkad", "Panaji", "Patiala", "Patna", "Prayagraj",
  "Puducherry", "Pune", "Raipur", "Rajahmundry","Razampeta", "Rajkot", "Ranchi", "Rourkela",
  "Salem", "Sambalpur", "Sangli", "Satara", "Shillong", "Shimla", "Siliguri",
  "Solapur", "Sri Vijaya Puram", "Srinagar", "Surat", "Thiruvananthapuram",
  "Tiruchirappalli", "Tirunelveli", "Tiruppur", "Udaipur", "Ujjain", "Vadodara",
  "Vapi", "Vijayawada", "Visakhapatnam", "Warangal", "Yamunanagar"
])].sort((first, second) => first.localeCompare(second));

locations.filter(city => !theatres.some(theatre => theatre.city === city)).forEach(city => {
  const cityId = city.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  theatres.push(
    { id: `cineva-${cityId}-central`, name: `Cineva Central — ${city}`, area: `${city} city centre`, city, formats: "2K · Dolby Digital", times: [["10:30 AM", 180], ["1:45 PM", 220], ["5:30 PM", 260], ["9:00 PM", 240]] },
    { id: `cineva-${cityId}-screens`, name: `Cineva Screens — ${city}`, area: `${city} central district`, city, formats: "4K · Dolby Atmos", times: [["10:00 AM", 200], ["1:15 PM", 240], ["5:00 PM", 280], ["8:45 PM", 260]] }
  );
});

const steps = [
  ["movies", "Movies"], ["shows", "Showtime"], ["seats", "Seats"],
  ["preview", "Preview"], ["payment", "Payment"], ["ticket", "Ticket"]
];
const app = document.getElementById("app");
const today = new Date();
const state = {
  step: "login",
  authMode: "login",
  user: readJSON(STORAGE.currentUser, null),
  users: readJSON(STORAGE.users, []),
  bookings: readJSON(STORAGE.bookings, []),
  occupied: readJSON(STORAGE.occupiedSeats, {}),
  location: "Bengaluru",
  movieId: null,
  date: dateKey(today),
  theatreId: null,
  time: null,
  price: 0,
  seats: [],
  search: "",
  genre: "All genres",
  language: "All languages",
  rotation: 0,
  tilt: 0,
  viewerMode: "seat",
  viewingSeat: null,
  error: "",
  toast: ""
};

function readJSON(key, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function dateKey(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function formatDate(value, options = { weekday: "short", day: "numeric", month: "short" }) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", options);
}

function activeMovie() {
  return movies.find(movie => movie.id === state.movieId);
}

function activeTheatre() {
  return theatres.find(theatre => theatre.id === state.theatreId);
}

function artworkSource(movie, width, quality) {
  return movie.poster || `https://images.unsplash.com/${movie.art}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

function showToast(message) {
  state.toast = message;
  const toast = document.querySelector(".toast");
  if (toast) {
    toast.textContent = message;
    toast.hidden = false;
  } else {
    render();
  }
  window.setTimeout(() => {
    state.toast = "";
    const activeToast = document.querySelector(".toast");
    if (activeToast) activeToast.hidden = true;
  }, 3500);
}

function render() {
  if (!state.user) {
    renderAuth();
    return;
  }
  app.innerHTML = `<div class="app-shell">${renderHeader()}<main class="main-content">${renderStepper()}${renderStep()}</main><footer class="site-footer">Cineva is a demo booking experience. No real tickets are issued and no payment is processed.</footer></div>${state.toast ? `<div class="toast" role="status">${escapeHTML(state.toast)}</div>` : ""}`;
  bindCommon();
  bindStep();
}

function renderHeader() {
  const initials = escapeHTML((state.user.name || "M").trim().charAt(0).toUpperCase());
  return `<header class="site-header">
    <a class="brand" href="#" data-action="home" aria-label="Cineva home"><span class="brand-mark">C</span>cineva</a>
    <nav class="header-nav" aria-label="Main navigation">
      <button class="nav-link ${state.step === "movies" ? "active" : ""}" type="button" data-action="home">Home</button>
      <button class="nav-link" type="button" data-action="theatres-nav">Theatres</button>
    </nav>
    <span class="header-spacer"></span>
    <label class="location-control"><span aria-hidden="true">⌖</span><span class="sr-only">Location</span>
      <select id="header-location" aria-label="Choose your city">
        ${locations.map(city => `<option ${city === state.location ? "selected" : ""}>${city}</option>`).join("")}
      </select>
    </label>
    <div class="user-chip"><span class="avatar" aria-hidden="true">${initials}</span><span class="user-name">${escapeHTML(state.user.name.split(" ")[0])}</span><button class="logout-button" type="button" data-action="logout" aria-label="Sign out">↗</button></div>
  </header>`;
}

function renderStepper() {
  if (state.step === "movies") return "";
  const currentIndex = steps.findIndex(([id]) => id === state.step);
  return `<nav class="stepper" aria-label="Booking progress">${steps.slice(1).map(([id, label], index) => {
    const adjusted = index + 1;
    const className = adjusted === currentIndex ? "active" : adjusted < currentIndex ? "complete" : "";
    return `${index ? '<span class="step-line" aria-hidden="true"></span>' : ""}<span class="step-item ${className}"><span class="step-number">${adjusted < currentIndex ? "✓" : adjusted}</span>${label}</span>`;
  }).join("")}</nav>`;
}

function renderStep() {
  switch (state.step) {
    case "movies": return renderMovies();
    case "shows": return renderShows();
    case "seats": return renderSeats();
    case "preview": return renderPreview();
    case "payment": return renderPayment();
    case "ticket": return renderTicket();
    default: state.step = "movies"; return renderMovies();
  }
}

function renderMovies() {
  return `<section class="hero-banner">
    <div><p class="eyebrow">The big screen is calling</p><h2>Make tonight a story worth telling.</h2><p>Find your next favourite, pick the perfect seats, and settle in.</p></div>
  </section>
  <section aria-labelledby="movies-heading">
    <div class="page-heading"><div class="heading-copy"><p class="eyebrow">Now showing</p><h2 id="movies-heading">Movies near you</h2><p class="section-subtitle">A little escape, just around the corner.</p></div><span class="pill">✦ &nbsp; Handpicked for you</span></div>
    <div class="filter-bar">
      <label class="search-wrap"><span class="search-icon" aria-hidden="true">⌕</span><span class="sr-only">Search movies</span><input id="movie-search" class="input" type="search" placeholder="Search movies, genres..." value="${escapeHTML(state.search)}" autocomplete="off"></label>
      <label><span class="sr-only">Filter by genre</span><select id="genre-filter" class="select">${["All genres", ...new Set(movies.map(movie => movie.genre))].map(item => `<option ${state.genre === item ? "selected" : ""}>${item}</option>`).join("")}</select></label>
      <label><span class="sr-only">Filter by language</span><select id="language-filter" class="select">${["All languages", ...new Set(movies.map(movie => movie.language))].map(item => `<option ${state.language === item ? "selected" : ""}>${item}</option>`).join("")}</select></label>
    </div>
    <div id="movie-grid" class="movie-grid">${movieCards()}</div>
  </section>`;
}

function movieCards() {
  const filtered = movies.filter(movie => {
    const term = state.search.trim().toLowerCase();
    return (!term || `${movie.title} ${movie.genre} ${movie.language}`.toLowerCase().includes(term))
      && (state.genre === "All genres" || movie.genre === state.genre)
      && (state.language === "All languages" || movie.language === state.language);
  });
  if (!filtered.length) return `<div class="empty-state" style="grid-column:1/-1">No movies match those filters. Try another search.</div>`;
  return filtered.map(movie => `<article class="movie-card">
    <div class="movie-poster ${movie.poster ? "has-image-poster" : ""}" style="--poster-bg:${movie.bg}">
      <img class="poster-art" src="${artworkSource(movie, 700, 80)}" alt="" loading="lazy" onerror="this.remove()">
      <div><p class="poster-tag">${movie.tagline}</p><div class="poster-copy">${movie.title}</div></div>
    </div>
    <div class="movie-info"><div class="movie-title-line"><h3>${movie.title}</h3><span class="rating">★ ${movie.rating}</span></div>
      <div class="movie-meta"><span>${movie.genre}</span><span>·</span><span>${movie.language}</span><span>·</span><span>${movie.duration}</span></div>
      <button class="button small" type="button" data-action="select-movie" data-id="${movie.id}">Book tickets <span aria-hidden="true">→</span></button>
    </div>
  </article>`).join("");
}

function renderShows() {
  const movie = activeMovie();
  if (!movie) return `<div class="empty-state">Choose a movie to view its showtimes.</div>`;
  const available = theatres.filter(theatre => theatre.city === state.location);
  return `<button class="back-link" type="button" data-action="home">← &nbsp; All movies</button>
    <div class="page-heading" style="margin-top:5px"><div><p class="eyebrow">Choose your screening</p><h2>${movie.title}</h2><p class="section-subtitle">${movie.language} · ${movie.genre} · ${movie.duration} &nbsp; <span class="rating">★ ${movie.rating}</span></p></div><span class="pill">⌖ &nbsp; ${state.location}</span></div>
    <p class="muted" style="margin-bottom:8px;font-size:13px">Choose a date</p>
    <div class="date-strip" aria-label="Choose a show date">${Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + index);
      const key = dateKey(date);
      return `<button class="date-button ${state.date === key ? "selected" : ""}" type="button" data-action="date" data-date="${key}" aria-pressed="${state.date === key}"><strong>${index === 0 ? "Today" : formatDate(key, { weekday: "short" })}</strong><span>${formatDate(key, { day: "numeric", month: "short" })}</span></button>`;
    }).join("")}</div>
    <p class="muted">${available.length} theatres in ${state.location} · Showtimes and prices per ticket</p>
    <p class="muted" style="margin: -8px 0 16px; font-size: 11px">Demo listings only: venue coverage, showtimes, and prices are sample data, not a live nationwide theatre directory.</p>
    <div class="theatre-list">${available.length ? available.map(theatre => `<article class="theatre-card">
      <div><p class="eyebrow">${theatre.formats}</p><h3>${theatre.name}</h3><p class="theatre-address">${theatre.area}, ${theatre.city}</p></div>
      <div class="showtime-box"><div class="showtime-heading"><span>Available showtimes</span><span>${formatDate(state.date)}</span></div><div class="showtime-grid">${theatre.times.map(([time, price]) => `<button class="showtime-button" type="button" data-action="select-show" data-theatre="${theatre.id}" data-time="${time}" data-price="${price}"><strong>${time}</strong><span>₹${price} / ticket</span></button>`).join("")}</div></div>
    </article>`).join("") : `<div class="empty-state">No theatres found for this city.</div>`}</div>`;
}

function occupiedForCurrentShow() {
  const key = currentShowKey();
  const reserved = (state.occupied[key] || []).map(seat => "ABCDEF".indexOf(seat[0]) * 10 + Number(seat.slice(1)));
  return new Set([...reserved, 3, 17, 26, 42, 55]);
}

function currentShowKey() {
  return [state.movieId, state.theatreId, state.date, state.time].join("|");
}

function renderSeats() {
  const theatre = activeTheatre();
  const movie = activeMovie();
  if (!theatre || !movie || !state.time) return `<div class="empty-state">Choose a theatre and showtime first.</div>`;
  const unavailable = occupiedForCurrentShow();
  const rows = "ABCDEF".split("");
  return `<button class="back-link" type="button" data-action="back-shows">← &nbsp; Change showtime</button>
    <div class="page-heading" style="margin-top:5px"><div><p class="eyebrow">Pick your seats</p><h2>Find your perfect spot</h2><p class="section-subtitle">${movie.title} · ${theatre.name} · ${formatDate(state.date)} · ${state.time}</p></div><span class="pill">${theatre.formats}</span></div>
    <div class="seat-layout"><section class="seat-panel" aria-label="Cinema seat selection">
      <div class="screen" aria-hidden="true"></div><p class="screen-caption">Screen this way</p>
      <div class="seat-map">${rows.map((row, rowIndex) => `<div class="seat-row"><span class="row-label">${row}</span>${Array.from({ length: 10 }, (_, seatIndex) => {
        const seatNumber = rowIndex * 10 + seatIndex + 1;
        const seatId = `${row}${String(seatIndex + 1).padStart(2, "0")}`;
        const isTaken = unavailable.has(seatNumber);
        const isSelected = state.seats.includes(seatId);
        return `<button class="seat ${isTaken ? "occupied" : ""} ${isSelected ? "selected" : ""}" type="button" data-action="toggle-seat" data-seat="${seatId}" aria-label="Seat ${seatId}, ${isTaken ? "unavailable" : isSelected ? "selected" : "available"}" aria-pressed="${isSelected}" ${isTaken ? "disabled" : ""}>${seatIndex + 1}</button>`;
      }).join("")}</div>`).join("")}</div>
      <div class="seat-legend"><span class="legend-item"><i class="legend-swatch"></i>Available</span><span class="legend-item"><i class="legend-swatch chosen"></i>Selected</span><span class="legend-item"><i class="legend-swatch taken"></i>Unavailable</span></div>
    </section>
    <aside class="summary-panel"><h3>Your selection</h3>${summaryLines([
      ["Movie", movie.title], ["Theatre", theatre.name], ["Date & time", `${formatDate(state.date)} · ${state.time}`],
      ["Seats", state.seats.length ? state.seats.slice().sort().join(", ") : "None selected"], ["Tickets", String(state.seats.length)], ["Price per ticket", `₹${state.price}`]
    ])}<div class="summary-divider"></div><div class="summary-line summary-total"><span>Subtotal</span><span>₹${state.price * state.seats.length}</span></div>
      <button class="button" type="button" data-action="to-preview" ${state.seats.length ? "" : "disabled"}>Continue to preview <span aria-hidden="true">→</span></button><p class="muted" style="margin:10px 0 0;font-size:11px">Select any available seats. Screen capacity: 60.</p>
    </aside></div>`;
}

function summaryLines(lines) {
  return lines.map(([label, value]) => `<div class="summary-line"><span>${label}</span><span>${escapeHTML(value)}</span></div>`).join("");
}

function roomSeats(hallView = false) {
  const unavailable = occupiedForCurrentShow();
  const focusedRow = "ABCDEF".indexOf(focusedSeat()[0]);
  return "ABCDEF".split("").map((row, rowIndex) => {
    const perspectiveRow = rowIndex < focusedRow ? "ahead-row" : rowIndex === focusedRow ? "current-row" : "behind-row";
    const hasSelectedSeat = state.seats.some(seat => seat[0] === row);
    return `<div class="${hallView ? "hall-seat-row" : `cinema-seat-row ${perspectiveRow} ${hasSelectedSeat ? "selected-seat-row" : ""}`}"><span class="viewer-row-label">${row}</span>${Array.from({ length: 10 }, (_, index) => {
    const id = `${row}${String(index + 1).padStart(2, "0")}`;
    const seatNumber = rowIndex * 10 + index + 1;
    const sold = unavailable.has(seatNumber);
    const selected = state.seats.includes(id);
    const bestView = rowIndex >= 1 && rowIndex <= 4 && index >= 3 && index <= 6;
    return `<button class="${hallView ? "hall-seat" : "cinema-seat"} ${bestView ? "best-view" : ""} ${sold ? "sold" : ""} ${selected ? "selected" : ""}" type="button" data-action="toggle-seat" data-seat="${id}" aria-label="Seat ${id}, ${sold ? "sold" : selected ? "selected" : bestView ? "available, best view zone" : "available"}" aria-pressed="${selected}" ${sold ? "disabled" : ""}>${hallView ? "" : `<span class="seat-code">${id}</span>`}</button>`;
    }).join("")}</div>`;
  }).join("");
}

function focusedSeat() {
  const selected = state.seats.slice().sort();
  return selected.includes(state.viewingSeat) ? state.viewingSeat : selected[0] || "A01";
}

function seatInsight(seat) {
  const rowIndex = "ABCDEF".indexOf(seat[0]);
  const seatColumn = Number(seat.slice(1));
  const horizontalOffset = Math.abs(seatColumn - 5.5);
  const rowOffset = Math.abs(rowIndex - 2.5);
  const score = Math.max(50, Math.round(100 - horizontalOffset * 8 - rowOffset * 7));
  const className = state.price >= 280 ? "PREMIUM" : state.price >= 230 ? "CLASSIC PLUS" : "STANDARD";
  return {
    score,
    rating: score >= 85 ? "Excellent view" : score >= 70 ? "Good view" : "Fair view",
    description: score >= 85 ? "Sweet spot — centred with a clear screen view." : score >= 70 ? "A comfortable view with a little off-centre angle." : "A more angled view of the screen.",
    distance: `${Math.round(5 + rowIndex * 2.2)} m`,
    fills: `${Math.max(30, 52 - rowIndex * 2)}°`,
    offCentre: `${Math.round(horizontalOffset * 4)}°`,
    className
  };
}

function renderPreview() {
  const movie = activeMovie();
  const theatre = activeTheatre();
  const total = state.price * state.seats.length;
  const occupied = occupiedForCurrentShow().size;
  const selectedSeats = state.seats.slice().sort();
  const firstSeat = focusedSeat();
  const insight = seatInsight(firstSeat);
  return `<button class="back-link" type="button" data-action="back-seats">← &nbsp; Change seats</button>
    <div class="page-heading viewer-page-heading"><div><p class="eyebrow">Your seat, your view</p><h2>${movie.title}</h2><p class="section-subtitle">${theatre.name} · ${formatDate(state.date)} · ${state.time}</p></div></div>
    <div class="preview-main-layout"><section class="immersive-viewer" aria-label="Interactive cinema preview">
      <div class="viewer-legend">
        <div class="viewer-legend-items"><span><i class="legend-dot available-dot"></i>Available</span><span><i class="legend-dot best-dot"></i>Best view zone</span><span><i class="legend-dot selected-dot"></i>Selected</span><span><i class="legend-dot sold-dot"></i>Sold</span></div>
        <span class="availability-count">${60 - occupied} of 60 seats free</span>
      </div>
      <div class="viewer-stage" id="viewer-stage" data-viewer-mode="${state.viewerMode}" tabindex="0" role="application" aria-label="Cinema auditorium. Drag, Shift-scroll, or use arrow keys to look around.">
        <div class="viewer-panorama" id="viewer-panorama">
          <div class="viewer-ceiling"></div>
          <div class="viewer-back-wall">
            <div class="viewer-curtain viewer-curtain-left"></div><div class="viewer-curtain viewer-curtain-right"></div>
            <a class="cinema-screen" href="https://www.youtube.com/watch?v=${movie.trailerId}&amp;autoplay=1" target="_blank" rel="noopener noreferrer" aria-label="Play ${movie.title} trailer">
              <img src="${artworkSource(movie, 1400, 85)}" alt="" onerror="this.remove()">
              <span class="screen-play" aria-hidden="true">▶</span>
              <span class="screen-film-copy"><span>NOW SHOWING</span><strong>${movie.title}</strong><small>${movie.genre} · ${movie.language}</small></span>
            </a>
          </div>
          <div class="cinema-aisle cinema-aisle-left"></div><div class="cinema-aisle cinema-aisle-right"></div>
          <div class="cinema-seat-rows">${roomSeats()}</div>
          <div class="pov-seat-arm pov-seat-arm-left" aria-hidden="true"></div><div class="pov-seat-arm pov-seat-arm-right" aria-hidden="true"></div>
          <div class="hall-map-view"><div class="hall-screen-label">SCREEN</div>${roomSeats(true)}</div>
        </div>
        <div class="viewer-controls">
          <div class="viewer-mode-switch" aria-label="Preview mode">
            <button type="button" data-action="viewer-mode" data-mode="seat" class="${state.viewerMode === "seat" ? "active" : ""}" aria-pressed="${state.viewerMode === "seat"}"><span aria-hidden="true">◉</span> Seat</button>
            <button type="button" data-action="viewer-mode" data-mode="hall" class="${state.viewerMode === "hall" ? "active" : ""}" aria-pressed="${state.viewerMode === "hall"}"><span aria-hidden="true">⬡</span> Hall</button>
          </div>
          <div class="viewer-selected-seats" aria-label="Selected seats">${selectedSeats.map(seat => `<span>${seat}</span>`).join("")}</div>
        </div>
        <div class="viewer-caption">${selectedSeats.length ? `Selected seats · ${selectedSeats.map((seat) => `<strong>${seat}</strong>`).join(", ")}` : "Switch to Hall view and select a seat to continue"}</div>
        <div class="viewer-actions"><a href="https://www.youtube.com/watch?v=${movie.trailerId}&amp;autoplay=1" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▷</span> Trailer</a><button type="button" data-action="fullscreen" aria-label="Toggle fullscreen cinema preview" title="Toggle fullscreen">⛶</button></div>
      </div>
      <label class="viewer-range"><span>Look around</span><input id="viewer-rotation" type="range" min="0" max="360" value="${state.rotation}" aria-label="Rotate cinema view through 360 degrees"><span id="viewer-degree">${Math.round(state.rotation)}°</span></label>
    </section><aside class="seat-insight-panel" id="seat-insight-panel">
      <div class="insight-seat-tabs" role="tablist" aria-label="Your selected seats">${selectedSeats.map(seat => `<button type="button" role="tab" data-action="focus-seat" data-seat="${seat}" aria-selected="${seat === firstSeat}" class="${seat === firstSeat ? "active" : ""}">${seat}</button>`).join("")}</div>
      <div class="insight-seat-summary"><div class="view-score" style="--score:${insight.score}%" role="img" aria-label="View score ${insight.score} out of 100"><span>${insight.score}</span><small>/100</small></div><div><p class="insight-label">Your seat</p><h3>${firstSeat}</h3><p class="insight-class">${insight.className} · ₹${state.price}</p></div></div>
      <div class="insight-verdict"><strong>${insight.rating}</strong><span>${insight.description}</span></div>
      <dl class="insight-stats"><div><dt>To screen</dt><dd>≈${insight.distance}</dd></div><div><dt>Fills view</dt><dd>${insight.fills}</dd></div><div><dt>Off-centre</dt><dd>${insight.offCentre}</dd></div></dl>
      <details class="insight-explainer"><summary>How is this estimated?</summary><p>Scores use the seat’s position in this sample hall layout. Real theatre dimensions and viewing conditions may differ.</p></details>
    </aside></div>
    <section class="preview-bookingbar">
      <div class="preview-booking-copy"><p class="eyebrow">Your booking</p><strong>${movie.title}</strong><span>${theatre.name} · ${selectedSeats.join(", ")}</span></div>
      <div class="preview-booking-total"><span>Subtotal</span><strong>₹${total}</strong></div>
      <button class="button" type="button" data-action="to-payment" ${selectedSeats.length ? "" : "disabled"}>Proceed to payment <span aria-hidden="true">→</span></button>
    </section>
    `;
}

function firstBooking() {
  const email = state.user.email.toLowerCase();
  return !state.bookings.some(booking => booking.email.toLowerCase() === email);
}

function offerEligible() {
  return firstBooking() && state.price * state.seats.length > 500;
}

function renderPayment() {
  const movie = activeMovie();
  const theatre = activeTheatre();
  const subtotal = state.price * state.seats.length;
  const discount = offerEligible() ? 200 : 0;
  const first = firstBooking();
  const offerText = discount
    ? "First booking offer applied: ₹200 off your eligible order."
    : first
      ? "First-booking offer: get ₹200 off when your subtotal is more than ₹500."
      : "The first-booking offer has already been used on this account.";
  return `<button class="back-link" type="button" data-action="back-preview">← &nbsp; Back to preview</button>
    <div class="page-heading" style="margin-top:5px"><div><p class="eyebrow">Almost there</p><h2>Review and confirm</h2><p class="section-subtitle">This is a demo checkout. No real payment details are requested or processed.</p></div></div>
    <div class="booking-layout"><section class="content-panel"><h3>Demo payment</h3><p class="muted" style="font-size:13px">Choose a simulated payment method and confirm your booking. Do not enter card numbers, UPI PINs, or banking credentials.</p>
      <form id="payment-form">
        <div class="form-row"><label class="form-control">Booking name<input class="input" name="name" required maxlength="80" value="${escapeHTML(state.user.name)}"></label><label class="form-control">Confirmation email<input class="input" name="email" type="email" required value="${escapeHTML(state.user.email)}"></label></div>
        <fieldset style="border:0;padding:0;margin:20px 0 0"><legend class="form-control" style="margin-bottom:11px">Demo payment method</legend><div class="payment-methods">
          <label class="method-option"><input type="radio" name="method" value="Demo UPI" checked><span>◈ &nbsp; Demo UPI</span></label>
          <label class="method-option"><input type="radio" name="method" value="Demo card"><span>▣ &nbsp; Demo card</span></label>
          <label class="method-option"><input type="radio" name="method" value="Pay at counter"><span>◷ &nbsp; Pay at counter (demo)</span></label>
        </div></fieldset>
        <p id="payment-error" class="error-message" role="alert"></p>
        <button class="button" type="submit">Confirm demo booking · ₹${subtotal - discount}</button>
      </form>
    </section><aside class="summary-panel"><p class="eyebrow">Order summary</p><h3>${movie.title}</h3>${summaryLines([
      ["Theatre", theatre.name], ["Date & time", `${formatDate(state.date)} · ${state.time}`], ["Seats", state.seats.slice().sort().join(", ")], ["Tickets", String(state.seats.length)], ["Ticket subtotal", `₹${subtotal}`]
    ])}<div class="offer-card ${discount ? "" : "inactive"}">${offerText}</div>${discount ? `<div class="summary-line"><span>First booking offer</span><span>− ₹200</span></div>` : ""}
      <div class="summary-divider"></div><div class="summary-line summary-total"><span>Total</span><span>₹${subtotal - discount}</span></div><p class="muted" style="margin:10px 0 0;font-size:11px">Prices are sample data. This demo does not charge you.</p>
    </aside></div>`;
}

function renderTicket() {
  const booking = state.currentBooking;
  if (!booking) return `<div class="empty-state">No completed demo booking found.</div>`;
  return `<div class="page-heading"><div><p class="eyebrow">You’re all set</p><h2>Your movie night is on.</h2><p class="section-subtitle">Demo booking confirmed. Your ticket is ready to print.</p></div><span class="pill" style="color:var(--green)">✓ &nbsp; Confirmed</span></div>
    <article id="print-ticket" class="ticket"><div class="ticket-top"><div><a class="brand" href="#" aria-label="Cineva"><span class="brand-mark">C</span>cineva</a><p class="muted" style="margin:10px 0 0;font-size:12px">MOVIE ADMISSION · DEMO TICKET</p></div><span class="pill" style="align-self:start;color:var(--green)">CONFIRMED</span></div>
      <h2 style="margin:20px 0 3px">${escapeHTML(booking.movie)}</h2><p class="muted">${escapeHTML(booking.format)} · ${escapeHTML(booking.duration)}</p>
      <div class="ticket-details">
        <div><span class="ticket-detail-label">Cinema</span><span class="ticket-detail-value">${escapeHTML(booking.theatre)}</span></div>
        <div><span class="ticket-detail-label">City</span><span class="ticket-detail-value">${escapeHTML(booking.city)}</span></div>
        <div><span class="ticket-detail-label">Date</span><span class="ticket-detail-value">${escapeHTML(formatDate(booking.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }))}</span></div>
        <div><span class="ticket-detail-label">Showtime</span><span class="ticket-detail-value">${escapeHTML(booking.time)}</span></div>
        <div><span class="ticket-detail-label">Seats</span><span class="ticket-detail-value">${escapeHTML(booking.seats.join(", "))}</span></div>
        <div><span class="ticket-detail-label">Amount paid</span><span class="ticket-detail-value">₹${booking.total} <span class="muted" style="font-size:11px">(simulated)</span></span></div>
      </div>
      <div class="ticket-code">BOOKING REFERENCE<br><strong>${escapeHTML(booking.id)}</strong><div class="barcode" aria-hidden="true"></div>Present this demo ticket at the cinema (not valid for admission).</div>
    </article>
    <div class="ticket-actions"><button class="button" type="button" data-action="print">Print ticket</button><button class="button secondary" type="button" data-action="home">Browse more movies</button></div>`;
}

function renderAuth() {
  const isRegister = state.authMode === "register";
  app.innerHTML = `<main class="auth-screen">
    <video class="auth-video" autoplay muted loop playsinline preload="metadata" poster="https://assets.mixkit.co/active_storage/video_items/100279/1722631093/100279-video-thumb-720-0.jpg" aria-hidden="true">
      <source src="https://assets.mixkit.co/active_storage/video_items/100279/1722631093/100279-video-720.mp4" type="video/mp4">
    </video><div class="auth-glow" aria-hidden="true"></div>
    <div class="auth-layout">
      <section class="auth-copy"><a class="brand" href="#"><span class="brand-mark">C</span>cineva</a><p class="eyebrow" style="margin-top:46px">Your seat at the movies</p><h1>Big stories.<br>Better nights.</h1><p>Find the film you’ll be talking about tomorrow. Your next favourite is just a ticket away.</p><div class="auth-highlights"><span>✦ &nbsp; Handpicked movies</span><span>◈ &nbsp; Seats you’ll love</span><span>⌖ &nbsp; Nearby theatres</span></div></section>
      <section class="auth-card" aria-labelledby="auth-heading">
        <h2 id="auth-heading">${isRegister ? "Create your account" : "Welcome to Cineva"}</h2><p class="muted" style="margin:0;font-size:13px">${isRegister ? "A few details and you’re in." : "Sign in to find your next movie night."}</p>
        <div class="auth-tabs" role="tablist" aria-label="Account options"><button class="auth-tab ${!isRegister ? "active" : ""}" type="button" data-action="auth-mode" data-mode="login" role="tab" aria-selected="${!isRegister}">Sign in</button><button class="auth-tab ${isRegister ? "active" : ""}" type="button" data-action="auth-mode" data-mode="register" role="tab" aria-selected="${isRegister}">Create account</button></div>
        <form id="auth-form" class="auth-form">
          ${isRegister ? `<label class="form-control">Full name<input class="input" name="name" autocomplete="name" required maxlength="80" placeholder="e.g. Maya Sharma"></label>` : ""}
          <label class="form-control">Email address<input class="input" name="email" type="email" autocomplete="email" required maxlength="120" placeholder="you@example.com"></label>
          ${isRegister ? `<label class="form-control">Phone number<input class="input" name="phone" type="tel" autocomplete="tel" inputmode="numeric" pattern="[0-9]{8,15}" required placeholder="9876543210"></label>` : ""}
          <label class="form-control">Password<input class="input" name="password" type="password" autocomplete="${isRegister ? "new-password" : "current-password"}" minlength="6" required placeholder="${isRegister ? "At least 6 characters" : "Your password"}"></label>
          <p id="auth-error" class="error-message" role="alert">${escapeHTML(state.error)}</p>
          <button class="button full" type="submit">${isRegister ? "Create account" : "Sign in"} <span aria-hidden="true">→</span></button>
        </form>
        <div class="notice">Demo only: account details are stored in this browser and are not secure. Use sample information only—never a real password.</div>
        <p class="auth-footer">Your movie night starts here.</p>
      </section>
    </div>
  </main>`;
  bindAuth();
}

function bindAuth() {
  document.querySelectorAll("[data-action='auth-mode']").forEach(button => button.addEventListener("click", () => {
    state.authMode = button.dataset.mode;
    state.error = "";
    renderAuth();
  }));
  document.getElementById("auth-form").addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim().toLowerCase();
    const password = String(data.get("password"));
    if (state.authMode === "register") {
      const name = String(data.get("name")).trim();
      const phone = String(data.get("phone")).trim();
      if (name.length < 2) return setAuthError("Please enter your full name.");
      if (!/^[0-9]{8,15}$/.test(phone)) return setAuthError("Enter a valid phone number (8–15 digits).");
      if (state.users.some(user => user.email === email)) return setAuthError("An account with this email already exists. Sign in instead.");
      const user = { name, email, phone, password };
      state.users.push(user);
      save(STORAGE.users, state.users);
      signIn(user);
    } else {
      const user = state.users.find(item => item.email === email && item.password === password);
      if (!user) return setAuthError("We couldn’t find an account with those details. Check them or create an account.");
      signIn(user);
    }
  });
}

function setAuthError(message) {
  const error = document.getElementById("auth-error");
  if (error) error.textContent = message;
}

function signIn(user) {
  state.user = { name: user.name, email: user.email, phone: user.phone };
  state.step = "movies";
  state.error = "";
  save(STORAGE.currentUser, state.user);
  render();
}

function bindCommon() {
  const location = document.getElementById("header-location");
  if (location) location.addEventListener("change", () => {
    state.location = location.value;
    if (state.step === "shows") state.step = "movies";
    render();
  });
  document.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", handleAction));
}

function bindStep() {
  const search = document.getElementById("movie-search");
  if (search) search.addEventListener("input", () => {
    state.search = search.value;
    document.getElementById("movie-grid").innerHTML = movieCards();
    document.querySelectorAll("[data-action='select-movie']").forEach(button => button.addEventListener("click", handleAction));
  });
  const genre = document.getElementById("genre-filter");
  if (genre) genre.addEventListener("change", () => { state.genre = genre.value; render(); });
  const language = document.getElementById("language-filter");
  if (language) language.addEventListener("change", () => { state.language = language.value; render(); });
  const viewerStage = document.getElementById("viewer-stage");
  if (viewerStage) {
    const range = document.getElementById("viewer-rotation");
    const panorama = document.getElementById("viewer-panorama");
    const updateCamera = () => {
      const radians = state.rotation * Math.PI / 180;
      const seat = focusedSeat();
      const rowIndex = "ABCDEF".indexOf(seat[0]);
      const columnOffset = Number(seat.slice(1)) - 5.5;
      const normalizedOffset = columnOffset / 4.5;
      const yaw = Math.sin(radians);
      panorama.style.setProperty("--yaw-shift", `${yaw * 55}px`);
      panorama.style.setProperty("--yaw-angle", `${yaw * 11}deg`);
      panorama.style.setProperty("--pitch-angle", `${state.tilt}deg`);
      panorama.style.setProperty("--seat-offset-x", `${normalizedOffset * 72}px`);
      panorama.style.setProperty("--seat-screen-scale", (1.12 - rowIndex * 0.055).toFixed(2));
      panorama.style.setProperty("--seat-screen-angle", `${-normalizedOffset * 7}deg`);
      panorama.style.setProperty("--seat-scene-shift", `${yaw * 15 - normalizedOffset * 25}px`);
      panorama.style.setProperty("--seat-scene-yaw", `${yaw * 7}deg`);
      viewerStage.style.perspectiveOrigin = `${50 + normalizedOffset * 8}% ${72 + rowIndex * 1.4}%`;
      range.value = String(Math.round(state.rotation));
      document.getElementById("viewer-degree").textContent = `${Math.round(state.rotation)}°`;
    };
    updateCamera();
    range.addEventListener("input", () => {
      state.rotation = Number(range.value);
      updateCamera();
    });

    let drag = null;
    viewerStage.addEventListener("pointerdown", event => {
      if (event.target.closest("button, a, input")) return;
      drag = { x: event.clientX, y: event.clientY };
      viewerStage.setPointerCapture(event.pointerId);
      viewerStage.classList.add("dragging");
    });
    viewerStage.addEventListener("pointermove", event => {
      if (!drag) return;
      const deltaX = event.clientX - drag.x;
      const deltaY = event.clientY - drag.y;
      drag = { x: event.clientX, y: event.clientY };
      state.rotation = (state.rotation - deltaX * 0.4 + 360) % 360;
      state.tilt = Math.max(-8, Math.min(8, state.tilt + deltaY * 0.12));
      updateCamera();
    });
    const stopDrag = () => {
      drag = null;
      viewerStage.classList.remove("dragging");
    };
    viewerStage.addEventListener("pointerup", stopDrag);
    viewerStage.addEventListener("pointercancel", stopDrag);
    viewerStage.addEventListener("wheel", event => {
      if (!event.shiftKey && Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      const wheelDelta = event.shiftKey ? event.deltaY : event.deltaX;
      state.rotation = (state.rotation + wheelDelta * 0.3 + 360) % 360;
      updateCamera();
    }, { passive: false });
    viewerStage.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "ArrowLeft") state.rotation = (state.rotation - 8 + 360) % 360;
      if (event.key === "ArrowRight") state.rotation = (state.rotation + 8) % 360;
      if (event.key === "ArrowUp") state.tilt = Math.max(-8, state.tilt - 2);
      if (event.key === "ArrowDown") state.tilt = Math.min(8, state.tilt + 2);
      updateCamera();
    });
  }
  const paymentForm = document.getElementById("payment-form");
  if (paymentForm) paymentForm.addEventListener("submit", completeBooking);
}

function handleAction(event) {
  const button = event.currentTarget;
  const action = button.dataset.action;
  if (action === "home") {
    state.step = "movies";
    state.search = "";
    render();
  } else if (action === "logout") {
    state.user = null;
    state.step = "login";
    state.authMode = "login";
    state.currentBooking = null;
    localStorage.removeItem(STORAGE.currentUser);
    renderAuth();
  } else if (action === "theatres-nav") {
    if (state.movieId) state.step = "shows";
    else showToast("Choose a movie first to see its theatres and showtimes.");
    render();
  } else if (action === "auth-mode") {
    state.authMode = button.dataset.mode;
    renderAuth();
  } else if (action === "select-movie") {
    state.movieId = button.dataset.id;
    state.theatreId = null;
    state.seats = [];
    state.date = dateKey(today);
    state.step = "shows";
    render();
  } else if (action === "date") {
    state.date = button.dataset.date;
    render();
  } else if (action === "select-show") {
    state.theatreId = button.dataset.theatre;
    state.time = button.dataset.time;
    state.price = Number(button.dataset.price);
    state.seats = [];
    state.step = "seats";
    render();
  } else if (action === "toggle-seat") {
    const id = button.dataset.seat;
    state.seats = state.seats.includes(id) ? state.seats.filter(seat => seat !== id) : [...state.seats, id];
    render();
  } else if (action === "to-preview" && state.seats.length) {
    state.step = "preview";
    state.rotation = 0;
    state.tilt = 0;
    state.viewerMode = "seat";
    state.viewingSeat = state.seats.slice().sort()[0];
    render();
  } else if (action === "to-payment") {
    state.step = "payment";
    render();
  } else if (action === "focus-seat") {
    state.viewingSeat = button.dataset.seat;
    render();
  } else if (action === "viewer-mode") {
    state.viewerMode = button.dataset.mode;
    render();
  } else if (action === "fullscreen") {
    const stage = document.getElementById("viewer-stage");
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => showToast("Could not exit fullscreen mode."));
    } else if (stage?.requestFullscreen) {
      stage.requestFullscreen().catch(() => showToast("Fullscreen mode is not available in this browser."));
    } else {
      showToast("Fullscreen mode is not available in this browser.");
    }
  } else if (action === "back-shows") {
    state.step = "shows";
    render();
  } else if (action === "back-seats") {
    state.step = "seats";
    render();
  } else if (action === "back-preview") {
    state.step = "preview";
    render();
  } else if (action === "print") {
    window.print();
  }
}

function completeBooking(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const occupied = occupiedForCurrentShow();
  if (state.seats.some(seat => occupied.has("ABCDEF".indexOf(seat[0]) * 10 + Number(seat.slice(1))))) {
    document.getElementById("payment-error").textContent = "One of your selected seats is no longer available. Go back and choose again.";
    return;
  }
  const data = new FormData(form);
  const movie = activeMovie();
  const theatre = activeTheatre();
  const subtotal = state.price * state.seats.length;
  const discount = offerEligible() ? 200 : 0;
  const booking = {
    id: `CV${Date.now().toString().slice(-8)}`,
    email: String(data.get("email")).trim().toLowerCase(),
    name: String(data.get("name")).trim(),
    movie: movie.title,
    format: `${movie.genre} · ${movie.language}`,
    duration: movie.duration,
    theatre: theatre.name,
    city: theatre.city,
    date: state.date,
    time: state.time,
    seats: state.seats.slice().sort(),
    total: subtotal - discount,
    subtotal,
    discount,
    method: String(data.get("method")),
    createdAt: new Date().toISOString()
  };
  const key = currentShowKey();
  state.occupied[key] = [...new Set([...(state.occupied[key] || []), ...state.seats])];
  state.bookings.push(booking);
  save(STORAGE.occupiedSeats, state.occupied);
  save(STORAGE.bookings, state.bookings);
  state.currentBooking = booking;
  state.step = "ticket";
  render();
}

render();
