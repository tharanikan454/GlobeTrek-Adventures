var vehicles = [
  {
    id: 1,
    name: "Toyota Prius",
    type: "Car",
    transportType: "Car Rental",
    capacity: 4,
    perKm: 600,
    perDay: 20400,
    driver: "Available with driver or self-drive",
    fuelPolicy: "Return with same fuel level",
    luggage: "2 large bags",
    features: "AC, WiFi, GPS",
    shortText: "Smooth city travel with comfort and efficiency.",
    fullText:
      "Toyota Prius is ideal for airport transfers, city travel, and day trips. It offers a quiet ride, strong fuel economy, and comfortable seating for couples or small families.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
    reviews: [
      { name: "Kevin", rating: 4.9, text: "Very comfortable and the driver was professional." },
      { name: "Anu", rating: 4.8, text: "Clean vehicle and smooth airport pickup." }
    ]
  },
  {
    id: 2,
    name: "Mercedes Executive",
    type: "Car",
    transportType: "Luxury Transfer",
    capacity: 3,
    perKm: 1200,
    perDay: 36000,
    driver: "Professional chauffeur included",
    fuelPolicy: "Fuel included in rental",
    luggage: "3 large bags",
    features: "AC, WiFi, Leather seats",
    shortText: "Premium executive rides for resort and business travel.",
    fullText:
      "Mercedes Executive offers luxury seating, quiet premium interiors, and private chauffeur service. It is perfect for VIP guests, business rides, and stylish resort transfers.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    reviews: [
      { name: "Harris", rating: 5, text: "Luxury feel from start to finish." },
      { name: "Nila", rating: 4.9, text: "Perfect choice for a premium trip." }
    ]
  },
  {
    id: 3,
    name: "Family Mini Van",
    type: "Van",
    transportType: "Van / Mini Van",
    capacity: 8,
    perKm: 900,
    perDay: 28500,
    driver: "Driver available on request",
    fuelPolicy: "Fuel charged separately for long trips",
    luggage: "6 medium bags",
    features: "AC, Comfortable seats, USB charging",
    shortText: "Best for family tours and small group travel.",
    fullText:
      "Family Mini Van gives extra room for passengers and luggage, making it perfect for sightseeing, airport group pickup, and long-distance family travel.",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80",
    reviews: [
      { name: "Jude", rating: 4.8, text: "Spacious and ideal for our family trip." },
      { name: "Maya", rating: 4.7, text: "Very comfortable seats and enough luggage space." }
    ]
  },
  {
    id: 4,
    name: "Airport Taxi",
    type: "Taxi",
    transportType: "Taxi Service",
    capacity: 4,
    perKm: 600,
    perDay: 18000,
    driver: "Driver always included",
    fuelPolicy: "Fuel included",
    luggage: "3 medium bags",
    features: "AC, GPS, Fast pickup",
    shortText: "Reliable taxi for airport pickup and drop.",
    fullText:
      "Airport Taxi is designed for quick transfers with punctual drivers, easy booking, and stress-free pickup from airport, hotel, or city location.",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
    reviews: [
      { name: "Ravi", rating: 4.8, text: "On-time service and easy booking." },
      { name: "Clara", rating: 4.7, text: "Perfect airport drop with zero hassle." }
    ]
  },
  {
    id: 5,
    name: "Luxury Coach",
    type: "Bus",
    transportType: "Bus / Coach",
    capacity: 40,
    perKm: 1800,
    perDay: 66000,
    driver: "Professional driver included",
    fuelPolicy: "Fuel included for local routes",
    luggage: "Large group luggage storage",
    features: "AC, WiFi, Recliner seats",
    shortText: "Group travel made easy with large seating capacity.",
    fullText:
      "Luxury Coach is ideal for wedding groups, tours, school trips, and corporate travel. It includes reclining seats, storage, and a professional driver for safe group movement.",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80",
    reviews: [
      { name: "Sohan", rating: 4.9, text: "Excellent for our group tour." },
      { name: "Leena", rating: 4.8, text: "Clean bus and very comfortable for long travel." }
    ]
  },
  {
    id: 6,
    name: "City Tuk Tuk",
    type: "Tuk Tuk",
    transportType: "Tuk Tuk",
    capacity: 3,
    perKm: 300,
    perDay: 10500,
    driver: "Local driver included",
    fuelPolicy: "Fuel included",
    luggage: "Small bags only",
    features: "Open-air ride, Local guide, Easy city access",
    shortText: "Fun and local short-distance city rides.",
    fullText:
      "City Tuk Tuk offers a unique local experience for short city rides, market visits, and scenic quick trips. It is affordable, flexible, and easy for compact areas.",
    image: "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea?auto=format&fit=crop&w=1200&q=80",
    reviews: [
      { name: "Isha", rating: 4.7, text: "Fun local experience and friendly driver." },
      { name: "Dan", rating: 4.6, text: "Best for short city rides." }
    ]
  }
];

var rideFeatures = [
  { icon: "AC", label: "Air Conditioning" },
  { icon: "CS", label: "Comfortable seats" },
  { icon: "DR", label: "Professional driver" },
  { icon: "GP", label: "GPS tracking" },
  { icon: "SF", label: "Safety measures" }
];

var selectedVehicle = vehicles[0];
var vehicleGrid = document.getElementById("vehicleGrid");
var vehicleDetails = document.getElementById("vehicleDetails");
var featureGrid = document.getElementById("featureGrid");
var pricingPanel = document.getElementById("pricingPanel");
var reviewList = document.getElementById("reviewList");
var contactInfo = document.getElementById("contactInfo");
var bookingVehicle = document.getElementById("bookingVehicle");
var totalCost = document.getElementById("totalCost");
var searchForm = document.getElementById("searchForm");
var bookingForm = document.getElementById("bookingForm");
var inquiryForm = document.getElementById("inquiryForm");
var passengerCount = document.getElementById("passengerCount");
var bookingPassengers = document.getElementById("bookingPassengers");
var travelDate = document.getElementById("travelDate");
var bookingDate = document.getElementById("bookingDate");
var travelTime = document.getElementById("travelTime");
var bookingTime = document.getElementById("bookingTime");
var pickupLocation = document.getElementById("pickupLocation");
var dropLocation = document.getElementById("dropLocation");
var bookingPickup = document.getElementById("bookingPickup");
var bookingDrop = document.getElementById("bookingDrop");

function setDefaultDateTime() {
  var today = new Date();
  var month = today.getMonth() + 1;
  var day = today.getDate();
  var hours = today.getHours();
  var minutes = today.getMinutes();
  var dateText;
  var timeText;

  if (month < 10) {
    month = "0" + month;
  }
  if (day < 10) {
    day = "0" + day;
  }
  if (hours < 10) {
    hours = "0" + hours;
  }
  if (minutes < 10) {
    minutes = "0" + minutes;
  }

  dateText = today.getFullYear() + "-" + month + "-" + day;
  timeText = hours + ":" + minutes;

  travelDate.value = dateText;
  bookingDate.value = dateText;
  travelTime.value = timeText;
  bookingTime.value = timeText;
}

function formatPrice(value) {
  return "Rs. " + Number(value).toLocaleString("en-LK");
}

function renderFeatures() {
  var html = "";
  var i;

  for (i = 0; i < rideFeatures.length; i++) {
    html += '<div class="feature-item">';
    html += '<div class="feature-icon">' + rideFeatures[i].icon + "</div>";
    html += "<strong>" + rideFeatures[i].label + "</strong>";
    html += "</div>";
  }

  featureGrid.innerHTML = html;
}

function renderVehicles(list) {
  var html = "";
  var i;

  if (list.length === 0) {
    vehicleGrid.innerHTML =
      '<article class="vehicle-card"><div class="vehicle-body"><h3>No vehicles available</h3><p>Try changing passenger count or travel details.</p></div></article>';
    return;
  }

  for (i = 0; i < list.length; i++) {
    html += '<article class="vehicle-card">';
    html += '<div class="vehicle-image" style="background-image:url(\'' + list[i].image + '\')"></div>';
    html += '<div class="vehicle-body">';
    html += '<div class="vehicle-meta">';
    html += '<span class="meta-badge">' + list[i].type + "</span>";
    html += '<span class="meta-badge">' + list[i].capacity + " Passengers</span>";
    html += '<span class="meta-badge">' + formatPrice(list[i].perDay) + " / day</span>";
    html += "</div>";
    html += "<h3>" + list[i].name + "</h3>";
    html += "<p>" + list[i].shortText + "</p>";
    html += "<p><strong>Features:</strong> " + list[i].features + "</p>";
    html += '<div class="card-actions">';
    html += '<button class="secondary-button" type="button" onclick="showVehicleDetails(' + list[i].id + ')">View Details</button>';
    html += '<button class="ios-button" type="button" onclick="bookVehicle(' + list[i].id + ')">Book Now</button>';
    html += "</div>";
    html += "</div>";
    html += "</article>";
  }

  vehicleGrid.innerHTML = html;
}

function renderVehicleDetails(vehicle) {
  var html = "";

  html += '<div class="detail-image" style="background-image:url(\'' + vehicle.image + '\')"></div>';
  html += '<div class="detail-header">';
  html += "<div>";
  html += '<p class="section-tag">Vehicle Details</p>';
  html += "<h2>" + vehicle.name + "</h2>";
  html += "</div>";
  html += '<span class="meta-badge">' + vehicle.transportType + "</span>";
  html += "</div>";
  html += '<div class="detail-meta">';
  html += '<span class="meta-badge">' + vehicle.type + "</span>";
  html += '<span class="meta-badge">' + vehicle.capacity + " Passengers</span>";
  html += '<span class="meta-badge">' + formatPrice(vehicle.perKm) + " / km</span>";
  html += "</div>";
  html += '<p class="detail-copy">' + vehicle.fullText + "</p>";
  html += '<div class="detail-list">';
  html += "<div><strong>Driver availability</strong><br />" + vehicle.driver + "</div>";
  html += "<div><strong>Fuel policy</strong><br />" + vehicle.fuelPolicy + "</div>";
  html += "<div><strong>Luggage capacity</strong><br />" + vehicle.luggage + "</div>";
  html += "</div>";

  vehicleDetails.innerHTML = html;
}

function renderPricing(vehicle) {
  var html = "";

  html += '<div class="section-heading compact">';
  html += '<p class="section-tag">Pricing Details</p>';
  html += "<h2>Price breakdown</h2>";
  html += "</div>";
  html += '<div class="pricing-list">';
  html += '<div class="price-row"><strong>Per km rate</strong><br />' + formatPrice(vehicle.perKm) + " per km</div>";
  html += '<div class="price-row"><strong>Per day rate</strong><br />' + formatPrice(vehicle.perDay) + " per day</div>";
  html += '<div class="price-row"><strong>Extra charges</strong><br />Driver, fuel, and waiting charges may apply based on route.</div>';
  html += "</div>";

  pricingPanel.innerHTML = html;
}

function renderReviews(vehicle) {
  var html = "";
  var i;

  for (i = 0; i < vehicle.reviews.length; i++) {
    html += '<article class="review-item">';
    html += "<strong>" + vehicle.reviews[i].name + "</strong>";
    html += "<p>&#11088; " + vehicle.reviews[i].rating + "</p>";
    html += "<p>" + vehicle.reviews[i].text + "</p>";
    html += "</article>";
  }

  reviewList.innerHTML = html;
}

function renderContact() {
  var html = "";

  html += '<div class="contact-item"><strong>Phone - </strong>0754543150</div>';
  html += '<div class="contact-item"><strong>Gmail - </strong>globetrekadventures@gmail.com</div>';
  html += '<div class="contact-item"><strong>Support - </strong>24/7 trip and booking assistance</div>';

  contactInfo.innerHTML = html;
}

function fillVehicleOptions() {
  var html = "";
  var i;

  for (i = 0; i < vehicles.length; i++) {
    html += '<option value="' + vehicles[i].id + '">' + vehicles[i].name + " - " + vehicles[i].type + "</option>";
  }

  bookingVehicle.innerHTML = html;
}

function calculateTotal() {
  var passengerNumber = parseInt(bookingPassengers.value, 10);
  var selectedId = parseInt(bookingVehicle.value, 10);
  var vehicle = vehicles[0];
  var i;
  var baseAmount;
  var extraPassengerCharge;
  var total;

  for (i = 0; i < vehicles.length; i++) {
    if (vehicles[i].id === selectedId) {
      vehicle = vehicles[i];
      break;
    }
  }

  baseAmount = vehicle.perDay;
  extraPassengerCharge = 0;

  if (passengerNumber > vehicle.capacity) {
    extraPassengerCharge = (passengerNumber - vehicle.capacity) * 5;
  }

  total = baseAmount + extraPassengerCharge + (vehicle.perKm * 15);
  totalCost.innerHTML = formatPrice(total);
}

function selectVehicleById(id) {
  var i;

  for (i = 0; i < vehicles.length; i++) {
    if (vehicles[i].id === id) {
      selectedVehicle = vehicles[i];
      break;
    }
  }

  renderVehicleDetails(selectedVehicle);
  renderPricing(selectedVehicle);
  renderReviews(selectedVehicle);
  bookingVehicle.value = selectedVehicle.id;
  calculateTotal();
}

function showVehicleDetails(id) {
  selectVehicleById(id);
  document.getElementById("vehicleDetails").scrollIntoView({ behavior: "smooth" });
}

function bookVehicle(id) {
  selectVehicleById(id);
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

searchForm.onsubmit = function (event) {
  var passengers = parseInt(passengerCount.value, 10);
  var filtered = [];
  var i;

  event.preventDefault();

  bookingPickup.value = pickupLocation.value;
  bookingDrop.value = dropLocation.value;
  bookingDate.value = travelDate.value;
  bookingTime.value = travelTime.value;
  bookingPassengers.value = passengerCount.value;

  for (i = 0; i < vehicles.length; i++) {
    if (vehicles[i].capacity >= passengers || vehicles[i].type === "Bus") {
      filtered.push(vehicles[i]);
    }
  }

  renderVehicles(filtered);

  if (filtered.length > 0) {
    selectVehicleById(filtered[0].id);
  } else {
    totalCost.innerHTML = "Rs. 0";
  }
};

bookingPassengers.onchange = calculateTotal;
bookingVehicle.onchange = calculateTotal;

bookingForm.onsubmit = function (event) {
  event.preventDefault();
  alert(
    "Your booking for " +
      selectedVehicle.name +
      " is confirmed for " +
      bookingPickup.value +
      " to " +
      bookingDrop.value +
      ". Total cost: " +
      totalCost.innerHTML
  );
};

inquiryForm.onsubmit = function (event) {
  event.preventDefault();
  alert("Thanks for contacting GlobeTrek Adventures transport support. We will reach you soon.");
};

renderFeatures();
renderVehicles(vehicles);
renderContact();
fillVehicleOptions();
setDefaultDateTime();
selectVehicleById(selectedVehicle.id);
