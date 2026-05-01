const services = [
  {
    id: 1,
    name: "Sri Lanka Six Places Tour",
    category: "tour",
    label: "Tour Packages",
    priceTier: "premium",
    priceText: "From Rs. 267,000",
    rating: 4.9,
    location: "Kandy",
    description: "A complete local tour package covering Jaffna, Colombo, Kandy, Nuwara Eliya, Badulla, and Galle.",
    tags: ["Local tour", "Full itinerary", "Popular"],
    icon: "🌴"
  },
  {
    id: 2,
    name: "Jaffna Heritage Tour",
    category: "tour",
    label: "Tour Packages",
    priceTier: "luxury",
    priceText: "From Rs. 435,000",
    rating: 4.7,
    location: "Jaffna",
    description: "Northern Sri Lanka travel with temples, fort walks, island routes, and local food guidance.",
    tags: ["Jaffna", "Flexible dates", "Premium"],
    icon: "🌍"
  },
  {
    id: 3,
    name: "Honeymoon Packages",
    category: "tour",
    label: "Tour Packages",
    priceTier: "luxury",
    priceText: "From Rs. 375,000",
    rating: 4.9,
    location: "Galle",
    description: "Romantic southern coast escapes with fort walks, beach stays, candlelight dining, and scenic sunsets.",
    tags: ["Couples", "Romantic", "Resort-ready"],
    icon: "💑"
  },
  {
    id: 4,
    name: "Family Trips",
    category: "tour",
    label: "Tour Packages",
    priceTier: "mid",
    priceText: "From Rs. 228,000",
    rating: 4.6,
    location: "Kandy",
    description: "Comfortable family-friendly trips with safe transport, balanced schedules, and easy hotel coordination.",
    tags: ["Family", "Comfort", "Balanced"],
    icon: "👨‍👩‍👧‍👦"
  },
  {
    id: 5,
    name: "Friends Trips",
    category: "tour",
    label: "Tour Packages",
    priceTier: "budget",
    priceText: "From Rs. 156,000",
    rating: 4.4,
    location: "Badulla",
    description: "Adventure-first trips for groups of friends with waterfalls, mountain views, and budget-smart planning.",
    tags: ["Group", "Adventure", "Fun"],
    icon: "🎒"
  },
  {
    id: 6,
    name: "Budget Hotels",
    category: "hotel",
    label: "Hotel Booking",
    priceTier: "budget",
    priceText: "From Rs. 10,500/night",
    rating: 4.1,
    location: "Colombo",
    description: "Affordable hotel stays with convenient city access, clean rooms, and essential amenities.",
    tags: ["Affordable", "City stay", "Easy access"],
    icon: "🏨"
  },
  {
    id: 7,
    name: "Luxury Hotels",
    category: "hotel",
    label: "Hotel Booking",
    priceTier: "luxury",
    priceText: "From Rs. 63,000/night",
    rating: 4.8,
    location: "Galle",
    description: "Luxury properties with premium rooms, sea views, curated hospitality, and top guest ratings.",
    tags: ["Luxury", "Sea view", "Top rated"],
    icon: "✨"
  },
  {
    id: 8,
    name: "Resorts",
    category: "hotel",
    label: "Hotel Booking",
    priceTier: "premium",
    priceText: "From Rs. 48,000/night",
    rating: 4.7,
    location: "Nuwara Eliya",
    description: "Relaxed hill-country resort experiences with tea views, cool weather, and family or couple-friendly spaces.",
    tags: ["Resort", "Pool", "Spa"],
    icon: "🌊"
  },
  {
    id: 9,
    name: "Villas",
    category: "hotel",
    label: "Hotel Booking",
    priceTier: "premium",
    priceText: "From Rs. 57,000/night",
    rating: 4.8,
    location: "Jaffna",
    description: "Private villa bookings for groups and families seeking extra space, calm surroundings, and privacy.",
    tags: ["Private", "Scenic", "Spacious"],
    icon: "🏡"
  },
  {
    id: 10,
    name: "Best Restaurants",
    category: "food",
    label: "Restaurant / Food Guide",
    priceTier: "mid",
    priceText: "From Rs. 5,400/person",
    rating: 4.6,
    location: "Colombo",
    foodType: "mixed",
    description: "A curated food guide featuring top-rated restaurants with both vegetarian and non-vegetarian choices.",
    tags: ["Veg & Non-Veg", "Popular", "Dining"],
    icon: "🍽️"
  },
  {
    id: 11,
    name: "Vegetarian Food Spots",
    category: "food",
    label: "Restaurant / Food Guide",
    priceTier: "budget",
    priceText: "From Rs. 3,000/person",
    rating: 4.5,
    location: "Kandy",
    foodType: "veg",
    description: "Recommended vegetarian restaurants and cafes with healthy menus and strong traveler reviews.",
    tags: ["Vegetarian", "Healthy", "Traveler favorite"],
    icon: "🥗"
  },
  {
    id: 12,
    name: "Seafood & Grill Guide",
    category: "food",
    label: "Restaurant / Food Guide",
    priceTier: "premium",
    priceText: "From Rs. 8,400/person",
    rating: 4.7,
    location: "Galle",
    foodType: "non-veg",
    description: "Handpicked seafood and grill destinations for travelers who want bold flavors and southern coastal dining.",
    tags: ["Non-Veg", "Seafood", "Coastal"],
    icon: "🍤"
  },
  {
    id: 13,
    name: "Car Rental",
    category: "transport",
    label: "Transport Services",
    priceTier: "mid",
    priceText: "From Rs. 15,600/day",
    rating: 4.5,
    location: "Colombo",
    description: "Flexible car rentals for city rides, long tours, and family travel with easy pickup options.",
    tags: ["Self drive", "Flexible", "Comfort"],
    icon: "🚘"
  },
  {
    id: 14,
    name: "Bike Rental",
    category: "transport",
    label: "Transport Services",
    priceTier: "budget",
    priceText: "From Rs. 5,400/day",
    rating: 4.3,
    location: "Badulla",
    description: "Quick and affordable bike rentals for scenic mountain rides, flexible stops, and light local travel.",
    tags: ["Budget", "Adventure", "Flexible"],
    icon: "🏍️"
  },
  {
    id: 15,
    name: "Airport Pickup",
    category: "transport",
    label: "Transport Services",
    priceTier: "mid",
    priceText: "From Rs. 12,600/ride",
    rating: 4.8,
    location: "Colombo",
    description: "Reliable Colombo pickup service with comfortable vehicles, timing support, and smooth arrivals.",
    tags: ["Airport", "Reliable", "Easy arrival"],
    icon: "✈️"
  },
  {
    id: 16,
    name: "Private Driver",
    category: "transport",
    label: "Transport Services",
    priceTier: "premium",
    priceText: "From Rs. 25,500/day",
    rating: 4.9,
    location: "Kandy",
    description: "Hire a private driver for Kandy routes, family comfort, and stress-free day-by-day travel.",
    tags: ["Private", "Custom route", "Comfort"],
    icon: "🧑‍✈️"
  },
  {
    id: 17,
    name: "Local Guides",
    category: "guide",
    label: "Tour Guide Service",
    priceTier: "mid",
    priceText: "From Rs. 16,500/day",
    rating: 4.7,
    location: "Jaffna",
    description: "Experienced local guides for heritage sites, city walks, and authentic northern travel storytelling.",
    tags: ["Expert", "Cultural", "Insightful"],
    icon: "🗺️"
  },
  {
    id: 18,
    name: "Language Support",
    category: "guide",
    label: "Tour Guide Service",
    priceTier: "premium",
    priceText: "From Rs. 21,000/day",
    rating: 4.6,
    location: "Colombo",
    description: "Travel support with multilingual guides for smoother communication and more confident travel.",
    tags: ["Multilingual", "Helpful", "Comfort"],
    icon: "🗣️"
  },
  {
    id: 19,
    name: "Custom Trips",
    category: "guide",
    label: "Tour Guide Service",
    priceTier: "luxury",
    priceText: "From Rs. 54,000/day",
    rating: 4.9,
    location: "Nuwara Eliya",
    description: "Build a tailor-made hill-country itinerary with expert planning, custom stops, and premium local coordination.",
    tags: ["Custom", "High touch", "Tailored"],
    icon: "🧭"
  }
];

const servicesGrid = document.getElementById("servicesGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const ratingFilter = document.getElementById("ratingFilter");
const locationFilter = document.getElementById("locationFilter");
const foodTypeFilter = document.getElementById("foodTypeFilter");
const foodTypeWrap = document.getElementById("foodTypeWrap");
const resetFilters = document.getElementById("resetFilters");
const chatButton = document.getElementById("chatButton");
const chatToast = document.getElementById("chatToast");

function populateLocations() {
  const uniqueLocations = [...new Set(services.map((service) => service.location))].sort();
  uniqueLocations.forEach((location) => {
    const option = document.createElement("option");
    option.value = location;
    option.textContent = location;
    locationFilter.appendChild(option);
  });
}

function formatRating(rating) {
  return `${rating.toFixed(1)} ★`;
}

function serviceCardTemplate(service) {
  const foodBadge = service.category === "food"
    ? `<span class="meta-pill">${service.foodType === "veg" ? "Vegetarian" : service.foodType === "non-veg" ? "Non-Vegetarian" : "Veg & Non-Veg"}</span>`
    : "";

  return `
    <article class="service-card">
      <div class="service-header">
        <span class="badge">${service.icon} ${service.label}</span>
        <span class="badge">${service.priceText}</span>
      </div>
      <div>
        <h3>${service.name}</h3>
        <p class="service-description">${service.description}</p>
      </div>
      <div class="service-meta">
        <span class="meta-pill">${formatRating(service.rating)}</span>
        <span class="meta-pill">${service.location}</span>
        <span class="meta-pill">${service.priceTier}</span>
        ${foodBadge}
      </div>
      <div class="service-meta">
        ${service.tags.map((tag) => `<span class="meta-pill">${tag}</span>`).join("")}
      </div>
      <a class="ios-button primary full-width book-button" href="booking.html?service=${service.id}">
        Book Now
      </a>
    </article>
  `;
}

function getFilteredServices() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const price = priceFilter.value;
  const rating = Number(ratingFilter.value);
  const location = locationFilter.value;
  const foodType = foodTypeFilter.value;

  return services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm) ||
      service.description.toLowerCase().includes(searchTerm) ||
      service.tags.some((tag) => tag.toLowerCase().includes(searchTerm));
    const matchesCategory = category === "all" || service.category === category;
    const matchesPrice = price === "all" || service.priceTier === price;
    const matchesRating = service.rating >= rating;
    const matchesLocation = location === "all" || service.location === location;
    const matchesFoodType =
      service.category !== "food" ||
      foodType === "all" ||
      service.foodType === foodType;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating && matchesLocation && matchesFoodType;
  });
}

function renderServices() {
  const filteredServices = getFilteredServices();
  servicesGrid.innerHTML = filteredServices.map(serviceCardTemplate).join("");
  resultCount.textContent = filteredServices.length;
  emptyState.classList.toggle("hidden", filteredServices.length !== 0);
}

function toggleFoodFilter() {
  const shouldShow = categoryFilter.value === "all" || categoryFilter.value === "food";
  foodTypeWrap.classList.toggle("hidden", !shouldShow);

  if (!shouldShow) {
    foodTypeFilter.value = "all";
  }
}

function resetAllFilters() {
  searchInput.value = "";
  categoryFilter.value = "all";
  priceFilter.value = "all";
  ratingFilter.value = "0";
  locationFilter.value = "all";
  foodTypeFilter.value = "all";
  toggleFoodFilter();
  renderServices();
}

function showChatToast() {
  chatToast.classList.remove("hidden");
  window.clearTimeout(showChatToast.timeoutId);
  showChatToast.timeoutId = window.setTimeout(() => {
    chatToast.classList.add("hidden");
  }, 2600);
}

[searchInput, categoryFilter, priceFilter, ratingFilter, locationFilter, foodTypeFilter].forEach((element) => {
  element.addEventListener("input", () => {
    toggleFoodFilter();
    renderServices();
  });

  element.addEventListener("change", () => {
    toggleFoodFilter();
    renderServices();
  });
});

resetFilters.addEventListener("click", resetAllFilters);
chatButton.addEventListener("click", showChatToast);

populateLocations();
toggleFoodFilter();
renderServices();
