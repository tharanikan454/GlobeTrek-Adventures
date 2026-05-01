var resorts = [
  {
    id: 1,
    name: "Jaffna Lagoon Heritage Hotel",
    location: "Jaffna",
    price: 62000,
    rating: 4.7,
    category: "Heritage",
    address: "Jaffna Town, Northern Province, Sri Lanka",
    contact: {
      phone: "0754543150",
      email: "globetrekadventures@gmail.com"
    },
    shortDescription: "Comfortable northern stay close to temples, fort walks, and local food.",
    fullDescription:
      "Jaffna Lagoon Heritage Hotel gives travelers a calm base for northern heritage, temples, fort visits, local markets, and island day trips with warm Sri Lankan hospitality.",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      {
        title: "Heritage Exterior",
        type: "Hotel photo",
        image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Comfort Room",
        type: "Room photo",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Town View",
        type: "Outdoor photo",
        image: "./assets/files/page1.png"
      }
    ],
    packages: [
      { title: "Heritage Stay", description: "Breakfast, Jaffna Fort drop, and local food guidance." },
      { title: "Family North Trip", description: "Family room upgrade and temple route support." }
    ],
    reviews: [
      { name: "Tharani S.", rating: 4.8, text: "Clean rooms and easy access to Jaffna places." },
      { name: "Kavish R.", rating: 4.7, text: "Helpful staff and good local food support." }
    ]
  },
  {
    id: 2,
    name: "Colombo Ocean City Hotel",
    location: "Colombo",
    price: 58000,
    rating: 4.7,
    category: "City",
    address: "Galle Face Area, Colombo, Sri Lanka",
    contact: {
      phone: "0754543150",
      email: "globetrekadventures@gmail.com"
    },
    shortDescription: "City stay near shopping, food spots, business areas, and ocean views.",
    fullDescription:
      "Colombo Ocean City Hotel is ideal for short city trips, business travelers, shopping plans, and food walks around Colombo with quick transport access.",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Colombo_city_skyline.png",
    gallery: [
      {
        title: "City Exterior",
        type: "Hotel photo",
        image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Colombo_city_skyline.png"
      },
      {
        title: "Deluxe City Room",
        type: "Room photo",
        image: "./assets/files/resort.jpg"
      },
      {
        title: "Ocean Walk",
        type: "Outdoor photo",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
      }
    ],
    packages: [
      { title: "City Break", description: "Breakfast, airport pickup option, and city tour support." },
      { title: "Shopping Weekend", description: "Late checkout and shopping route guidance." }
    ],
    reviews: [
      { name: "Harini S.", rating: 4.7, text: "Very convenient for Colombo shopping and food." },
      { name: "Chris T.", rating: 4.6, text: "Good rooms and fast transport access." }
    ]
  },
  {
    id: 3,
    name: "Kandy Lake View Resort",
    location: "Kandy",
    price: 66000,
    rating: 4.8,
    category: "Cultural",
    address: "Kandy Lake Road, Kandy, Sri Lanka",
    contact: {
      phone: "0754543150",
      email: "globetrekadventures@gmail.com"
    },
    shortDescription: "Lake-side comfort near temples, viewpoints, and cultural shows.",
    fullDescription:
      "Kandy Lake View Resort gives guests a scenic hill capital stay near Temple of the Tooth, Kandy Lake, viewpoints, cultural shows, and local dining.",
    image: "https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      {
        title: "Lake View Resort",
        type: "Resort photo",
        image: "https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Family Lake Room",
        type: "Room photo",
        image: "./assets/files/resort.jpg"
      },
      {
        title: "Hill View",
        type: "Outdoor photo",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80"
      }
    ],
    packages: [
      { title: "Cultural Stay", description: "Breakfast, temple route support, and city transfer." },
      { title: "Family Kandy Pack", description: "Family room and viewpoint trip support." }
    ],
    reviews: [
      { name: "Aadhil K.", rating: 4.9, text: "Calm lake view and very convenient for temple visits." },
      { name: "Megan L.", rating: 4.7, text: "Loved the hill weather and family-friendly rooms." }
    ]
  },
  {
    id: 4,
    name: "Nuwara Eliya Tea Garden Resort",
    location: "Nuwara Eliya",
    price: 72000,
    rating: 4.9,
    category: "Hill Country",
    address: "Tea Garden Road, Nuwara Eliya, Sri Lanka",
    contact: {
      phone: "0754543150",
      email: "globetrekadventures@gmail.com"
    },
    shortDescription: "Cool-climate resort with tea views, gardens, and peaceful family stays.",
    fullDescription:
      "Nuwara Eliya Tea Garden Resort offers tea estate views, cool weather, garden walks, Gregory Lake access, and warm rooms for hill country stays.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      {
        title: "Tea Garden Exterior",
        type: "Resort photo",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Warm Suite",
        type: "Room photo",
        image: "./assets/files/resort.jpg"
      },
      {
        title: "Garden View",
        type: "Outdoor photo",
        image: "./assets/files/page1.png"
      }
    ],
    packages: [
      { title: "Tea Country Stay", description: "Breakfast, tea factory visit, and lake transfer." },
      { title: "Cool Climate Weekend", description: "Room heater support and garden walk plan." }
    ],
    reviews: [
      { name: "Lina V.", rating: 5, text: "Beautiful tea views and very relaxing weather." },
      { name: "Jason H.", rating: 4.8, text: "Great family stay with easy sightseeing." }
    ]
  },
  {
    id: 5,
    name: "Badulla Mountain View Lodge",
    location: "Badulla",
    price: 54000,
    rating: 4.7,
    category: "Eco",
    address: "Mountain View Road, Badulla, Sri Lanka",
    contact: {
      phone: "0754543150",
      email: "globetrekadventures@gmail.com"
    },
    shortDescription: "Nature lodge for waterfalls, mountain views, and quiet scenic travel.",
    fullDescription:
      "Badulla Mountain View Lodge is a calm stay for travelers who enjoy waterfall trips, scenic rail views, mountain roads, and nature walks.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      {
        title: "Mountain Lodge",
        type: "Lodge photo",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Nature Room",
        type: "Room photo",
        image: "./assets/files/resort.jpg"
      },
      {
        title: "Waterfall Route",
        type: "Outdoor photo",
        image: "./assets/files/page2.jpg"
      }
    ],
    packages: [
      { title: "Waterfall Stay", description: "Breakfast, waterfall route support, and guide advice." },
      { title: "Nature Weekend", description: "Mountain view room and nature walk plan." }
    ],
    reviews: [
      { name: "Nisha P.", rating: 4.6, text: "Quiet, green, and perfect for nature travel." },
      { name: "Owen B.", rating: 4.7, text: "Good lodge and helpful waterfall route advice." }
    ]
  },
  {
    id: 6,
    name: "Galle Fort Boutique Resort",
    location: "Galle",
    price: 76000,
    rating: 4.8,
    category: "Boutique",
    address: "Galle Fort, Galle, Sri Lanka",
    contact: {
      phone: "0754543150",
      email: "globetrekadventures@gmail.com"
    },
    shortDescription: "Boutique southern stay near fort walks, cafes, sunsets, and beaches.",
    fullDescription:
      "Galle Fort Boutique Resort is designed for southern coast travelers who want heritage streets, cafe culture, sunset walks, beach stops, and stylish rooms.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      {
        title: "Boutique Exterior",
        type: "Resort photo",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Fort Suite",
        type: "Room photo",
        image: "./assets/files/resort.jpg"
      },
      {
        title: "Coast View",
        type: "Outdoor photo",
        image: "./assets/files/page1.png"
      }
    ],
    packages: [
      { title: "Fort Weekend", description: "Breakfast, fort walk guide, and cafe route support." },
      { title: "Southern Coast Stay", description: "Beach transfer option and late checkout." }
    ],
    reviews: [
      { name: "Sara D.", rating: 4.8, text: "Beautiful fort location and stylish rooms." },
      { name: "Ibrahim F.", rating: 4.9, text: "Great place for a southern weekend." }
    ]
  }
];

var roomTemplates = [
  {
    name: "Standard Room",
    priceOffset: 0,
    capacity: "2 Guests",
    image: "./assets/files/resort.jpg"
  },
  {
    name: "Deluxe Room",
    priceOffset: 24000,
    capacity: "3 Guests",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "Family Room",
    priceOffset: 42000,
    capacity: "4 Guests",
    image: "./assets/files/resort.jpg"
  },
  {
    name: "Suite / Villa",
    priceOffset: 72000,
    capacity: "6 Guests",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
  }
];

var amenities = [
  { icon: "WF", label: "Free WiFi" },
  { icon: "PL", label: "Swimming Pool" },
  { icon: "RS", label: "Restaurant" },
  { icon: "AC", label: "AC" },
  { icon: "PK", label: "Parking" },
  { icon: "SG", label: "Spa / Gym" }
];

var selectedResort = resorts[0];
var locationFilter = document.getElementById("locationFilter");
var guestFilter = document.getElementById("guestFilter");
var resortGrid = document.getElementById("resortGrid");
var resortDetails = document.getElementById("resortDetails");
var roomGrid = document.getElementById("roomGrid");
var galleryGrid = document.getElementById("galleryGrid");
var pricingPanel = document.getElementById("pricingPanel");
var reviewList = document.getElementById("reviewList");
var contactInfo = document.getElementById("contactInfo");
var amenitiesGrid = document.getElementById("amenitiesGrid");
var mapPreview = document.getElementById("mapPreview");
var mapLink = document.getElementById("mapLink");
var searchForm = document.getElementById("searchForm");
var bookingCheckIn = document.getElementById("bookingCheckIn");
var bookingCheckOut = document.getElementById("bookingCheckOut");
var bookingGuests = document.getElementById("bookingGuests");
var bookingRoom = document.getElementById("bookingRoom");
var totalPrice = document.getElementById("totalPrice");
var bookingForm = document.getElementById("bookingForm");
var inquiryForm = document.querySelector(".inquiry-form");

function formatPrice(value) {
  return "Rs. " + Number(value).toLocaleString("en-LK");
}

function getRoomsForResort(resort) {
  var rooms = [];
  var i;

  for (i = 0; i < roomTemplates.length; i++) {
    rooms.push({
      name: roomTemplates[i].name,
      capacity: roomTemplates[i].capacity,
      image: roomTemplates[i].image,
      price: resort.price + roomTemplates[i].priceOffset
    });
  }

  return rooms;
}

function getNights() {
  var checkIn = new Date(bookingCheckIn.value);
  var checkOut = new Date(bookingCheckOut.value);
  var diff = checkOut.getTime() - checkIn.getTime();

  if (diff <= 0 || isNaN(diff)) {
    return 1;
  }

  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function populateLocations() {
  var used = {};
  var i;
  var option;

  for (i = 0; i < resorts.length; i++) {
    if (!used[resorts[i].location]) {
      used[resorts[i].location] = true;
      option = document.createElement("option");
      option.value = resorts[i].location;
      option.text = resorts[i].location;
      locationFilter.appendChild(option);
    }
  }
}

function renderAmenities() {
  var html = "";
  var i;

  for (i = 0; i < amenities.length; i++) {
    html += '<div class="amenity-item">';
    html += '<div class="amenity-icon">' + amenities[i].icon + "</div>";
    html += "<strong>" + amenities[i].label + "</strong>";
    html += "</div>";
  }

  amenitiesGrid.innerHTML = html;
}

function renderResorts(list) {
  var html = "";
  var i;

  if (list.length === 0) {
    resortGrid.innerHTML =
      '<article class="resort-card"><div class="card-body"><h3>No resorts found</h3><p>Try another location or adjust the guest count to see more options.</p></div></article>';
    return;
  }

  for (i = 0; i < list.length; i++) {
    html += '<article class="resort-card">';
    html += '<div class="card-media" style="background-image:url(\'' + list[i].image + '\')"></div>';
    html += '<div class="card-body">';
    html += '<div class="card-topline">';
    html += '<span class="price-badge">' + formatPrice(list[i].price) + " / night</span>";
    html += '<span class="rating-badge">&#11088; ' + list[i].rating + "</span>";
    html += "</div>";
    html += "<h3>" + list[i].name + "</h3>";
    html += "<p><strong>" + list[i].location + "</strong></p>";
    html += "<p>" + list[i].shortDescription + "</p>";
    html += '<div class="card-actions">';
    html += '<button class="secondary-button" type="button" onclick="showDetails(' + list[i].id + ')">View Details</button>';
    html += '<button class="ios-button" type="button" onclick="bookResort(' + list[i].id + ')">Book Now</button>';
    html += "</div>";
    html += "</div>";
    html += "</article>";
  }

  resortGrid.innerHTML = html;
}

function renderDetails(resort) {
  var html = "";

  html += '<div class="detail-hero" style="background-image:url(\'' + resort.image + '\')"></div>';
  html += '<div class="detail-header">';
  html += "<div>";
  html += '<p class="section-tag">Resort Details</p>';
  html += "<h2>" + resort.name + "</h2>";
  html += "</div>";
  html += '<span class="category-badge">' + resort.category + "</span>";
  html += "</div>";
  html += '<div class="detail-meta">';
  html += '<span class="price-badge">' + formatPrice(resort.price) + " / night</span>";
  html += '<span class="rating-badge">&#11088; ' + resort.rating + "</span>";
  html += '<span class="category-badge">' + resort.location + "</span>";
  html += "</div>";
  html += '<p class="detail-copy">' + resort.fullDescription + "</p>";
  html += '<div class="detail-list">';
  html += "<div><strong>Address</strong><br />" + resort.address + "</div>";
  html += "<div><strong>Category</strong><br />" + resort.category + "</div>";
  html += "<div><strong>Contact Info</strong><br />" + resort.contact.phone + "<br />" + resort.contact.email + "</div>";
  html += "</div>";

  resortDetails.innerHTML = html;
  mapPreview.innerHTML = "<div><strong>" + resort.name + "</strong><p>" + resort.address + "</p></div>";
  mapLink.href = "https://www.google.com/maps/search/" + encodeURIComponent(resort.address);
}

function renderRooms(resort) {
  var rooms = getRoomsForResort(resort);
  var html = "";
  var selectHtml = "";
  var i;

  for (i = 0; i < rooms.length; i++) {
    html += '<article class="room-card">';
    html += '<div class="room-media" style="background-image:url(\'' + rooms[i].image + '\')"></div>';
    html += '<div class="room-body">';
    html += "<h3>" + rooms[i].name + "</h3>";
    html += '<div class="room-meta">';
    html += "<span>" + formatPrice(rooms[i].price) + "</span>";
    html += "<span>" + rooms[i].capacity + "</span>";
    html += "</div>";
    html += "<p>Thoughtfully designed for comfort, views, and a seamless resort experience.</p>";
    html += '<div class="room-actions">';
    html += '<button class="ios-button" type="button" onclick="selectRoom(' + i + ')">Book</button>';
    html += "</div>";
    html += "</div>";
    html += "</article>";

    selectHtml += '<option value="' + i + '">' + rooms[i].name + " - " + formatPrice(rooms[i].price) + " / night</option>";
  }

  roomGrid.innerHTML = html;
  bookingRoom.innerHTML = selectHtml;
}

function renderGallery(resort) {
  var html = "";
  var i;

  for (i = 0; i < resort.gallery.length; i++) {
    html += '<article class="gallery-card">';
    html += '<div class="gallery-media" style="background-image:url(\'' + resort.gallery[i].image + '\')"></div>';
    html += '<div class="gallery-body">';
    html += "<h3>" + resort.gallery[i].title + "</h3>";
    html += "<p>" + resort.gallery[i].type + "</p>";
    html += "</div>";
    html += "</article>";
  }

  galleryGrid.innerHTML = html;
}

function renderPricing(resort) {
  var html = "";
  var i;

  html += '<div class="pricing-header">';
  html += '<p class="section-tag">Pricing / Packages</p>';
  html += "<h2>Stay offers for " + resort.name + "</h2>";
  html += "</div>";
  html += '<div class="pricing-strip">';
  html += '<span class="price-badge">From ' + formatPrice(resort.price) + " / night</span>";
  html += '<span class="rating-badge">Offers available</span>';
  html += "</div>";
  html += '<div class="pricing-list">';

  for (i = 0; i < resort.packages.length; i++) {
    html += '<div class="offer-card">';
    html += "<strong>" + resort.packages[i].title + "</strong>";
    html += "<span>" + resort.packages[i].description + "</span>";
    html += "</div>";
  }

  html += "</div>";
  pricingPanel.innerHTML = html;
}

function renderReviews(resort) {
  var html = "";
  var i;

  for (i = 0; i < resort.reviews.length; i++) {
    html += '<article class="review-item">';
    html += "<strong>" + resort.reviews[i].name + "</strong>";
    html += "<p>&#11088; " + resort.reviews[i].rating + "</p>";
    html += "<p>" + resort.reviews[i].text + "</p>";
    html += "</article>";
  }

  reviewList.innerHTML = html;
}

function renderContact(resort) {
  var html = "";

  html += '<div class="contact-item"><strong>Phone - </strong>' + resort.contact.phone + "</div>";
  html += '<div class="contact-item"><strong>Gmail - </strong>' + resort.contact.email + "</div>";
  html += '<div class="contact-item"><strong>Address - </strong>' + resort.address + "</div>";

  contactInfo.innerHTML = html;
}

function updateBookingSummary() {
  var rooms = getRoomsForResort(selectedResort);
  var roomIndex = parseInt(bookingRoom.value, 10);
  var guestCount = parseInt(bookingGuests.value, 10);
  var nights = getNights();
  var roomPrice;
  var extraGuestCharge = 0;
  var total;

  if (isNaN(roomIndex)) {
    roomIndex = 0;
  }

  if (isNaN(guestCount)) {
    guestCount = 2;
  }

  roomPrice = rooms[roomIndex].price;

  if (guestCount > 2) {
    extraGuestCharge = (guestCount - 2) * 10500;
  }

  total = nights * (roomPrice + extraGuestCharge);
  totalPrice.innerHTML = formatPrice(total);
}

function setDefaultDates() {
  var today = new Date();
  var tomorrow = new Date();
  var month;
  var day;
  var nextMonth;
  var nextDay;
  var todayText;
  var tomorrowText;

  tomorrow.setDate(today.getDate() + 1);

  month = today.getMonth() + 1;
  day = today.getDate();
  nextMonth = tomorrow.getMonth() + 1;
  nextDay = tomorrow.getDate();

  if (month < 10) {
    month = "0" + month;
  }
  if (day < 10) {
    day = "0" + day;
  }
  if (nextMonth < 10) {
    nextMonth = "0" + nextMonth;
  }
  if (nextDay < 10) {
    nextDay = "0" + nextDay;
  }

  todayText = today.getFullYear() + "-" + month + "-" + day;
  tomorrowText = tomorrow.getFullYear() + "-" + nextMonth + "-" + nextDay;

  document.getElementById("checkIn").value = todayText;
  document.getElementById("checkOut").value = tomorrowText;
  bookingCheckIn.value = todayText;
  bookingCheckOut.value = tomorrowText;
}

function selectResortById(id) {
  var i;

  for (i = 0; i < resorts.length; i++) {
    if (resorts[i].id === id) {
      selectedResort = resorts[i];
      break;
    }
  }

  renderDetails(selectedResort);
  renderRooms(selectedResort);
  renderGallery(selectedResort);
  renderPricing(selectedResort);
  renderReviews(selectedResort);
  renderContact(selectedResort);
  updateBookingSummary();
}

function showDetails(id) {
  selectResortById(id);
  document.getElementById("resortDetails").scrollIntoView({ behavior: "smooth" });
}

function bookResort(id) {
  selectResortById(id);
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

function selectRoom(index) {
  bookingRoom.value = index;
  updateBookingSummary();
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

searchForm.onsubmit = function (event) {
  var locationValue = locationFilter.value;
  var guestValue = parseInt(guestFilter.value, 10);
  var filtered = [];
  var rooms;
  var i;
  var j;
  var capacityNumber;
  var locationOk;
  var guestOk;

  event.preventDefault();

  bookingCheckIn.value = document.getElementById("checkIn").value;
  bookingCheckOut.value = document.getElementById("checkOut").value;
  bookingGuests.value = guestFilter.value;

  for (i = 0; i < resorts.length; i++) {
    locationOk = locationValue === "all" || resorts[i].location === locationValue;
    guestOk = false;
    rooms = getRoomsForResort(resorts[i]);

    for (j = 0; j < rooms.length; j++) {
      capacityNumber = parseInt(rooms[j].capacity, 10);
      if (capacityNumber >= guestValue) {
        guestOk = true;
      }
    }

    if (locationOk && guestOk) {
      filtered.push(resorts[i]);
    }
  }

  renderResorts(filtered);

  if (filtered.length > 0) {
    selectResortById(filtered[0].id);
  } else {
    selectResortById(resorts[0].id);
  }
};

bookingCheckIn.onchange = updateBookingSummary;
bookingCheckOut.onchange = updateBookingSummary;
bookingGuests.onchange = updateBookingSummary;
bookingRoom.onchange = updateBookingSummary;

bookingForm.onsubmit = function (event) {
  var roomName;

  event.preventDefault();
  roomName = bookingRoom.options[bookingRoom.selectedIndex].text;
  alert(
    "Your booking request for " +
      selectedResort.name +
      " (" +
      roomName +
      ") has been prepared.\nTotal: " +
      totalPrice.innerHTML
  );
};

if (inquiryForm) {
  inquiryForm.onsubmit = function (event) {
    event.preventDefault();
    alert("Thanks for contacting GlobeTrek Adventures about " + selectedResort.name + ". We will reach out soon.");
  };
}

populateLocations();
renderAmenities();
setDefaultDates();
renderResorts(resorts);
selectResortById(selectedResort.id);
