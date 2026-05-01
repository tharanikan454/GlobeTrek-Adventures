var packages = [
  {
    id: 1,
    name: "Jaffna Heritage and Island Tour",
    destination: "Jaffna",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 68000,
    type: "Cultural",
    shortDescription: "Explore northern heritage, temples, local food, and island views.",
    fullDescription:
      "Jaffna Heritage and Island Tour is made for travelers who want Tamil culture, historic temples, coastal scenery, and authentic northern food experiences.",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      "Day 1 - Arrival, Jaffna Fort, and city food walk",
      "Day 2 - Nallur Temple, library, and island sightseeing",
      "Day 3 - Local market visit and departure"
    ],
    included: ["Accommodation", "Transport", "Meals"],
    excluded: ["Flights", "Personal expenses"],
    highlights: ["Jaffna Fort", "Nallur Temple", "Northern food tasting"],
    discounts: "8% off for group bookings",
    offer: "Free local snack tasting",
    reviews: [
      { name: "Kavish", rating: 4.8, text: "Great culture and food experience." },
      { name: "Tharani", rating: 4.9, text: "Jaffna was arranged very smoothly." }
    ]
  },
  {
    id: 2,
    name: "Colombo City Explorer",
    destination: "Colombo",
    duration: "2 Days",
    days: 2,
    price: 42000,
    type: "Budget",
    shortDescription: "A smart city trip with food, shopping, history, and ocean views.",
    fullDescription:
      "Colombo City Explorer covers modern city highlights, Galle Face, Pettah, shopping stops, museums, and Sri Lankan food in a short and affordable plan.",
    image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      "Day 1 - City tour, Galle Face, and shopping",
      "Day 2 - Museum, Pettah market, and departure"
    ],
    included: ["Accommodation", "Transport", "Meals"],
    excluded: ["Flights", "Personal expenses"],
    highlights: ["Galle Face", "Pettah market", "City food stops"],
    discounts: "Best rate for weekday trips",
    offer: "Free city map and shopping guide",
    reviews: [
      { name: "Naveen", rating: 4.6, text: "Good value package for Colombo." },
      { name: "Kia", rating: 4.7, text: "Easy city trip and helpful guide." }
    ]
  },
  {
    id: 3,
    name: "Kandy Cultural Kingdom Tour",
    destination: "Kandy",
    duration: "2 Days",
    days: 2,
    price: 56000,
    type: "Cultural",
    shortDescription: "Temple, lake, heritage, and hill capital culture in one trip.",
    fullDescription:
      "Kandy Cultural Kingdom Tour focuses on the Temple of the Tooth, Kandy Lake, traditional performances, viewpoints, and heritage sightseeing.",
    image: "https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      "Day 1 - Arrival, lake walk, and cultural show",
      "Day 2 - Temple visit, viewpoint, and departure"
    ],
    included: ["Accommodation", "Transport", "Meals"],
    excluded: ["Flights", "Personal expenses"],
    highlights: ["Temple of the Tooth", "Kandy Lake", "Cultural show"],
    discounts: "5% seasonal discount",
    offer: "Complimentary local sweet tasting",
    reviews: [
      { name: "Arun", rating: 4.8, text: "Very educational and beautiful experience." },
      { name: "Mila", rating: 4.7, text: "Loved the cultural vibe and city guide." }
    ]
  },
  {
    id: 4,
    name: "Nuwara Eliya Tea Country Escape",
    destination: "Nuwara Eliya",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 72000,
    type: "Family",
    shortDescription: "Cool climate, tea estates, lake views, and peaceful hill country.",
    fullDescription:
      "Nuwara Eliya Tea Country Escape offers mountain scenery, tea plantation visits, Gregory Lake, waterfalls, and cool weather for families and couples.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      "Day 1 - Arrival, Gregory Lake, and town walk",
      "Day 2 - Tea factory, gardens, and waterfall visit",
      "Day 3 - Morning viewpoint and departure"
    ],
    included: ["Accommodation", "Transport", "Meals"],
    excluded: ["Flights", "Personal expenses"],
    highlights: ["Tea estate tour", "Gregory Lake", "Cool mountain climate"],
    discounts: "12% off for early booking",
    offer: "Free tea tasting session",
    reviews: [
      { name: "Jovin", rating: 4.9, text: "Beautiful weather and lovely itinerary." },
      { name: "Tia", rating: 4.8, text: "Perfect hill country escape." }
    ]
  },
  {
    id: 5,
    name: "Badulla Waterfall and Mountain Tour",
    destination: "Badulla",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 64000,
    type: "Adventure",
    shortDescription: "Waterfalls, mountain views, rail scenery, and nature walks.",
    fullDescription:
      "Badulla Waterfall and Mountain Tour is ideal for travelers who enjoy green hills, waterfalls, scenic train routes, and peaceful nature experiences.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      "Day 1 - Arrival, town visit, and viewpoint",
      "Day 2 - Waterfall visit and nature walk",
      "Day 3 - Scenic route and departure"
    ],
    included: ["Accommodation", "Transport", "Meals"],
    excluded: ["Flights", "Personal expenses"],
    highlights: ["Dunhinda Falls", "Mountain views", "Scenic railway atmosphere"],
    discounts: "10% off for student groups",
    offer: "Free nature guide support",
    reviews: [
      { name: "Pavi", rating: 4.8, text: "Loved the waterfalls and quiet mountains." },
      { name: "Dilan", rating: 4.7, text: "Good adventure package for the price." }
    ]
  },
  {
    id: 6,
    name: "Galle Fort and Southern Coast Tour",
    destination: "Galle",
    duration: "2 Days",
    days: 2,
    price: 61000,
    type: "Beach",
    shortDescription: "Historic fort walks, coastal views, cafes, and southern beaches.",
    fullDescription:
      "Galle Fort and Southern Coast Tour combines colonial heritage, beach views, local cafes, sunset walks, and easy southern coast travel.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      "Day 1 - Arrival, Galle Fort walk, and sunset",
      "Day 2 - Beach stop, cafe visit, and departure"
    ],
    included: ["Accommodation", "Transport", "Meals"],
    excluded: ["Flights", "Personal expenses"],
    highlights: ["Galle Fort", "Southern coast", "Sunset walk"],
    discounts: "Free local guide on weekends",
    offer: "Sunset photo session included",
    reviews: [
      { name: "Liam", rating: 4.7, text: "Fun and relaxing southern trip." },
      { name: "Sara", rating: 4.9, text: "The fort walk was beautiful." }
    ]
  }
];

var selectedPackage = packages[0];
var packageGrid = document.getElementById("packageGrid");
var packageDetails = document.getElementById("packageDetails");
var includeGrid = document.getElementById("includeGrid");
var itineraryPanel = document.getElementById("itineraryPanel");
var pricingPanel = document.getElementById("pricingPanel");
var bookingDate = document.getElementById("bookingDate");
var travelerCount = document.getElementById("travelerCount");
var bookingPackage = document.getElementById("bookingPackage");
var bookingName = document.getElementById("bookingName");
var bookingEmail = document.getElementById("bookingEmail");
var bookingPhone = document.getElementById("bookingPhone");
var paymentReference = document.getElementById("paymentReference");
var totalCost = document.getElementById("totalCost");
var reviewList = document.getElementById("reviewList");
var searchForm = document.getElementById("searchForm");
var destinationSearch = document.getElementById("destinationSearch");
var durationSearch = document.getElementById("durationSearch");
var budgetSearch = document.getElementById("budgetSearch");
var typeSearch = document.getElementById("typeSearch");
var bookingForm = document.getElementById("bookingForm");
var contactForm = document.getElementById("contactForm");
var currentUser = null;

function apiFetch(url, options) {
  var config = options || {};
  config.credentials = "same-origin";
  config.headers = config.headers || {};
  config.headers.Accept = "application/json";

  if (config.body && typeof config.body !== "string") {
    config.headers["Content-Type"] = "application/json";
    config.body = JSON.stringify(config.body);
  }

  return fetch(url, config).then(function (response) {
    return response.json().then(function (data) {
      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Request failed.");
      }
      return data;
    });
  });
}

function loadCurrentUser() {
  return apiFetch("api/auth.php?action=me")
    .then(function (data) {
      currentUser = data.user || null;
      if (currentUser) {
        if (bookingName) bookingName.value = currentUser.name || "";
        if (bookingEmail) bookingEmail.value = currentUser.email || "";
        if (bookingPhone) bookingPhone.value = currentUser.phone || "";
      }
    })
    .catch(function () {
      currentUser = null;
    });
}

function loadPackagesFromServer() {
  return apiFetch("api/packages.php")
    .then(function (data) {
      if (Array.isArray(data.packages) && data.packages.length > 0) {
        packages = data.packages;
        selectedPackage = packages[0];
      }
    })
    .catch(function () {
      selectedPackage = packages[0];
    });
}

function setDefaultDate() {
  var today = new Date();
  var month = today.getMonth() + 1;
  var day = today.getDate();
  var dateText;

  if (month < 10) {
    month = "0" + month;
  }
  if (day < 10) {
    day = "0" + day;
  }

  dateText = today.getFullYear() + "-" + month + "-" + day;
  bookingDate.value = dateText;
}

function formatPrice(value) {
  return "Rs. " + Number(value).toLocaleString("en-LK");
}

function renderPackages(list) {
  var html = "";
  var i;

  if (list.length === 0) {
    packageGrid.innerHTML =
      '<article class="package-card"><div class="package-body"><h3>No packages found</h3><p>Try another destination, duration, or budget.</p></div></article>';
    return;
  }

  for (i = 0; i < list.length; i++) {
    html += '<article class="package-card">';
    html += '<div class="package-image" style="background-image:url(\'' + list[i].image + '\')"></div>';
    html += '<div class="package-body">';
    html += '<div class="meta-row">';
    html += '<span class="meta-badge">' + list[i].destination + "</span>";
    html += '<span class="meta-badge">' + list[i].duration + "</span>";
    html += '<span class="meta-badge">' + formatPrice(list[i].price) + "</span>";
    html += "</div>";
    html += "<h3>" + list[i].name + "</h3>";
    html += "<p>" + list[i].shortDescription + "</p>";
    html += '<div class="card-actions">';
    html += '<button class="secondary-button" type="button" onclick="showPackageDetails(' + list[i].id + ')">View Details</button>';
    html += '<button class="ios-button" type="button" onclick="bookPackageNow(' + list[i].id + ')">Book Now</button>';
    html += "</div>";
    html += "</div>";
    html += "</article>";
  }

  packageGrid.innerHTML = html;
}

function renderPackageDetails(item) {
  var html = "";
  var i;

  html += '<div class="detail-image" style="background-image:url(\'' + item.image + '\')"></div>';
  html += '<div class="detail-header">';
  html += "<div>";
  html += '<p class="section-tag">Package Details Section</p>';
  html += "<h2>" + item.name + "</h2>";
  html += "</div>";
  html += '<span class="meta-badge">' + item.type + "</span>";
  html += "</div>";
  html += '<div class="detail-meta">';
  html += '<span class="meta-badge">' + item.destination + "</span>";
  html += '<span class="meta-badge">' + item.duration + "</span>";
  html += '<span class="meta-badge">' + formatPrice(item.price) + "</span>";
  html += "</div>";
  html += '<p class="detail-copy">' + item.fullDescription + "</p>";
  html += '<div class="detail-list">';

  for (i = 0; i < item.highlights.length; i++) {
    html += '<div class="itinerary-item"><strong>Highlight</strong><br />' + item.highlights[i] + "</div>";
  }

  html += "</div>";
  packageDetails.innerHTML = html;
}

function renderIncludedExcluded(item) {
  var html = "";
  var i;

  html += '<div class="include-item"><strong>Included</strong><br />';
  for (i = 0; i < item.included.length; i++) {
    html += item.included[i] + "<br />";
  }
  html += "</div>";

  html += '<div class="include-item"><strong>Excluded</strong><br />';
  for (i = 0; i < item.excluded.length; i++) {
    html += item.excluded[i] + "<br />";
  }
  html += "</div>";

  includeGrid.innerHTML = html;
}

function renderItinerary(item) {
  var html = "";
  var i;

  html += '<div class="section-heading compact">';
  html += '<p class="section-tag">Itinerary Section</p>';
  html += "<h2>Day-by-day plan</h2>";
  html += "</div>";

  for (i = 0; i < item.itinerary.length; i++) {
    html += '<div class="itinerary-item">' + item.itinerary[i] + "</div>";
  }

  itineraryPanel.innerHTML = html;
}

function renderPricing(item) {
  var html = "";

  html += '<div class="section-heading compact">';
  html += '<p class="section-tag">Pricing Section</p>';
  html += "<h2>Price and offers</h2>";
  html += "</div>";
  html += '<div class="price-row"><strong>Total price</strong><br />' + formatPrice(item.price) + "</div>";
  html += '<div class="price-row"><strong>Discounts</strong><br />' + item.discounts + "</div>";
  html += '<div class="price-row"><strong>Seasonal offers</strong><br />' + item.offer + "</div>";

  pricingPanel.innerHTML = html;
}

function renderReviews(item) {
  var html = "";
  var i;
  var reviews = item.reviews || [];

  if (reviews.length === 0) {
    reviewList.innerHTML = '<article class="review-item"><strong>No reviews yet</strong><p>New traveler reviews will appear here.</p></article>';
    return;
  }

  for (i = 0; i < reviews.length; i++) {
    html += '<article class="review-item">';
    html += "<strong>" + reviews[i].name + "</strong>";
    html += "<p>&#11088; " + reviews[i].rating + "</p>";
    html += "<p>" + reviews[i].text + "</p>";
    html += "</article>";
  }

  reviewList.innerHTML = html;
}

function fillPackageOptions() {
  var html = "";
  var i;

  for (i = 0; i < packages.length; i++) {
    html += '<option value="' + packages[i].id + '">' + packages[i].name + "</option>";
  }

  bookingPackage.innerHTML = html;
}

function calculateTotal() {
  var packageId = parseInt(bookingPackage.value, 10);
  var travelers = parseInt(travelerCount.value, 10);
  var item = packages[0];
  var i;
  var total;

  for (i = 0; i < packages.length; i++) {
    if (packages[i].id === packageId) {
      item = packages[i];
      break;
    }
  }

  total = item.price * travelers;
  totalCost.innerHTML = formatPrice(total);
}

function selectPackageById(id) {
  var i;

  for (i = 0; i < packages.length; i++) {
    if (packages[i].id === id) {
      selectedPackage = packages[i];
      break;
    }
  }

  renderPackageDetails(selectedPackage);
  renderIncludedExcluded(selectedPackage);
  renderItinerary(selectedPackage);
  renderPricing(selectedPackage);
  renderReviews(selectedPackage);
  bookingPackage.value = selectedPackage.id;
  calculateTotal();
}

function showPackageDetails(id) {
  selectPackageById(id);
  document.getElementById("packageDetails").scrollIntoView({ behavior: "smooth" });
}

function bookPackageNow(id) {
  selectPackageById(id);
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

searchForm.onsubmit = function (event) {
  var destinationValue = destinationSearch.value.toLowerCase();
  var durationValue = durationSearch.value;
  var budgetValue = budgetSearch.value;
  var typeValue = typeSearch.value;
  var filtered = [];
  var i;
  var destinationOk;
  var durationOk;
  var budgetOk;
  var typeOk;

  event.preventDefault();

  for (i = 0; i < packages.length; i++) {
    destinationOk =
      destinationValue === "" ||
      packages[i].destination.toLowerCase().indexOf(destinationValue) !== -1 ||
      packages[i].name.toLowerCase().indexOf(destinationValue) !== -1;

    durationOk = durationValue === "all" || packages[i].days === parseInt(durationValue, 10);
    budgetOk = budgetValue === "all" || packages[i].price <= parseInt(budgetValue, 10);
    typeOk = typeValue === "all" || packages[i].type === typeValue;

    if (destinationOk && durationOk && budgetOk && typeOk) {
      filtered.push(packages[i]);
    }
  }

  renderPackages(filtered);

  if (filtered.length > 0) {
    selectPackageById(filtered[0].id);
  }
};

travelerCount.onchange = calculateTotal;
bookingPackage.onchange = function () {
  selectPackageById(parseInt(bookingPackage.value, 10));
};

bookingForm.onsubmit = function (event) {
  event.preventDefault();

  apiFetch("api/bookings.php", {
    method: "POST",
    body: {
      package_id: parseInt(bookingPackage.value, 10),
      travel_date: bookingDate.value,
      travelers: parseInt(travelerCount.value, 10),
      customerName: bookingName.value.trim(),
      customerEmail: bookingEmail.value.trim(),
      customerPhone: bookingPhone.value.trim(),
      paymentReference: paymentReference ? paymentReference.value.trim() : ""
    }
  })
    .then(function (data) {
      alert(data.message + "\nTotal cost: " + formatPrice(data.total));
      bookingForm.reset();
      setDefaultDate();
      fillPackageOptions();
      selectPackageById(selectedPackage.id);
      if (currentUser) {
        bookingName.value = currentUser.name || "";
        bookingEmail.value = currentUser.email || "";
        bookingPhone.value = currentUser.phone || "";
      }
    })
    .catch(function (error) {
      alert(error.message || "Unable to submit booking. Please check XAMPP.");
    });
};

contactForm.onsubmit = function (event) {
  event.preventDefault();

  apiFetch("api/queries.php", {
    method: "POST",
    body: {
      fullName: document.getElementById("inquiryName").value.trim(),
      email: document.getElementById("inquiryEmail").value.trim(),
      subject: document.getElementById("inquirySubject").value.trim(),
      message: document.getElementById("inquiryMessage").value.trim()
    }
  })
    .then(function (data) {
      alert(data.message || "Thanks for contacting GlobeTrek Adventures.");
      contactForm.reset();
    })
    .catch(function (error) {
      alert(error.message || "Unable to send inquiry. Please check XAMPP.");
    });
};

function initPackagesPage() {
  Promise.all([loadPackagesFromServer(), loadCurrentUser()]).then(function () {
    renderPackages(packages);
    fillPackageOptions();
    setDefaultDate();
    selectPackageById(selectedPackage.id);
  });
}

initPackagesPage();
