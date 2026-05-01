var guides = [
  {
    id: 1,
    title: "Jaffna Heritage Guide",
    category: "Destination Guides",
    shortDescription: "Temples, fort, northern food, and island travel tips for Jaffna.",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80",
    fullContent:
      "Jaffna is rich with northern culture, historic places, temples, and food traditions. Visit Jaffna Fort, Nallur Temple, the public library, local markets, and nearby island routes. Respect religious places and try local dishes like Jaffna crab curry and palmyrah sweets.",
    highlights: [
      "Best for Tamil culture and heritage",
      "Great food and temple experiences",
      "Good for calm city and island visits"
    ]
  },
  {
    id: 2,
    title: "Colombo City Starter Guide",
    category: "Destination Guides",
    shortDescription: "Best places, local food, shopping, and city travel tips for Colombo.",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Colombo_city_skyline.png",
    fullContent:
      "Colombo is a lively mix of modern city energy and coastal charm. Visit Galle Face Green, Gangaramaya Temple, Pettah Market, and the National Museum. Use trusted taxis for city travel and keep evenings relaxed near the waterfront.",
    highlights: [
      "Best for food walks and shopping",
      "Great mix of modern and local culture",
      "Easy access to hotels and transport"
    ]
  },
  {
    id: 3,
    title: "Kandy Culture Guide",
    category: "Food & Culture Guides",
    shortDescription: "Explore temples, viewpoints, local traditions, and cool hill weather.",
    image: "https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=1200&q=80",
    fullContent:
      "Kandy is one of the most cultural destinations in Sri Lanka. Visit Temple of the Tooth, Kandy Lake, and nearby viewpoints. Dress modestly for temple visits and enjoy local snacks and traditional performances in the evening.",
    highlights: [
      "Temple and heritage experiences",
      "Cool weather and scenic lake views",
      "Perfect for cultural travelers"
    ]
  },
  {
    id: 4,
    title: "Nuwara Eliya Tea Country Guide",
    category: "Accommodation Guides",
    shortDescription: "Tea estates, Gregory Lake, gardens, and cool-climate stay tips.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    fullContent:
      "Nuwara Eliya is perfect for tea estates, cool weather, gardens, lake walks, and relaxed family stays. Pack warm clothing, plan early morning sightseeing, and book accommodation ahead during holidays.",
    highlights: [
      "Tea factory and estate visits",
      "Gregory Lake and cool weather",
      "Great for family and couple stays"
    ]
  },
  {
    id: 5,
    title: "Badulla Waterfall Travel Guide",
    category: "Safety Tips",
    shortDescription: "Mountain roads, waterfalls, rail views, and safe nature travel.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    fullContent:
      "Badulla is known for green hills, waterfalls, scenic routes, and peaceful mountain travel. Wear suitable shoes, check weather before waterfall visits, and use trusted transport for hill roads.",
    highlights: [
      "Dunhinda Falls and mountain views",
      "Best with safe guided transport",
      "Ideal for nature and adventure lovers"
    ]
  },
  {
    id: 6,
    title: "Galle Fort and Coast Guide",
    category: "Budget Travel Tips",
    shortDescription: "Fort walks, beaches, cafes, sunset spots, and southern travel tips.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    fullContent:
      "Galle offers a beautiful mix of fort history, beaches, cafes, boutique stays, and relaxed southern coast travel. Walk the fort in the morning or evening, carry sunscreen, and compare stays early for weekends.",
    highlights: [
      "Galle Fort and lighthouse walks",
      "Southern coast and cafe culture",
      "Good for short weekend escapes"
    ]
  }
];

var destinations = [
  {
    name: "Jaffna",
    bestTime: "January to September",
    famousPlaces: "Jaffna Fort, Nallur Temple, public library",
    activities: "Temple visits, food walks, island sightseeing",
    tips: "Dress respectfully at temples and try local northern food."
  },
  {
    name: "Colombo",
    bestTime: "December to April",
    famousPlaces: "Galle Face, temples, museums, Pettah market",
    activities: "City tours, food walks, shopping",
    tips: "Use trusted taxis for quick and easy city movement."
  },
  {
    name: "Kandy",
    bestTime: "January to April",
    famousPlaces: "Temple of the Tooth, Kandy Lake",
    activities: "Temple visits, viewpoint trips, cultural shows",
    tips: "Carry light layers because evenings can be cool."
  },
  {
    name: "Nuwara Eliya",
    bestTime: "February to May",
    famousPlaces: "Tea estates, Gregory Lake, parks",
    activities: "Tea tours, lake rides, scenic drives",
    tips: "Take warm clothing for the cold weather."
  },
  {
    name: "Badulla",
    bestTime: "January to September",
    famousPlaces: "Dunhinda Falls, mountain viewpoints, railway scenery",
    activities: "Waterfall visits, nature walks, scenic drives",
    tips: "Wear good walking shoes and check weather before waterfall trips."
  },
  {
    name: "Galle",
    bestTime: "December to April",
    famousPlaces: "Galle Fort, lighthouse, beaches",
    activities: "Walking tours, cafes, shopping",
    tips: "Visit early morning or evening for the best weather."
  }
];

var selectedGuide = guides[0];
var guideGrid = document.getElementById("guideGrid");
var destinationGrid = document.getElementById("destinationGrid");
var articlePanel = document.getElementById("articlePanel");
var relatedList = document.getElementById("relatedList");
var searchForm = document.getElementById("searchForm");
var destinationSearch = document.getElementById("destinationSearch");
var categorySearch = document.getElementById("categorySearch");
var contactForm = document.getElementById("contactForm");

function renderGuides(list) {
  var html = "";
  var i;

  if (list.length === 0) {
    guideGrid.innerHTML =
      '<article class="guide-card"><div class="guide-body"><h3>No guides found</h3><p>Try another destination or category.</p></div></article>';
    return;
  }

  for (i = 0; i < list.length; i++) {
    html += '<article class="guide-card">';
    html += '<div class="guide-image" style="background-image:url(\'' + list[i].image + '\')"></div>';
    html += '<div class="guide-body">';
    html += '<span class="meta-badge">' + list[i].category + "</span>";
    html += "<h3>" + list[i].title + "</h3>";
    html += "<p>" + list[i].shortDescription + "</p>";
    html += '<div class="card-actions">';
    html += '<button class="ios-button" type="button" onclick="openGuide(' + list[i].id + ')">Read More</button>';
    html += "</div>";
    html += "</div>";
    html += "</article>";
  }

  guideGrid.innerHTML = html;
}

function renderDestinations() {
  var html = "";
  var i;

  for (i = 0; i < destinations.length; i++) {
    html += '<article class="destination-card">';
    html += "<h3>" + destinations[i].name + "</h3>";
    html += "<p><strong>Best time to visit:</strong> " + destinations[i].bestTime + "</p>";
    html += "<p><strong>Famous places:</strong> " + destinations[i].famousPlaces + "</p>";
    html += "<p><strong>Activities:</strong> " + destinations[i].activities + "</p>";
    html += "<p><strong>Travel tips:</strong> " + destinations[i].tips + "</p>";
    html += "</article>";
  }

  destinationGrid.innerHTML = html;
}

function renderArticle(guide) {
  var html = "";
  var i;

  html += '<div class="article-image" style="background-image:url(\'' + guide.image + '\')"></div>';
  html += '<div class="article-header">';
  html += '<p class="section-tag">Travel Guide Details</p>';
  html += "<h2>" + guide.title + "</h2>";
  html += '<span class="meta-badge">' + guide.category + "</span>";
  html += "</div>";
  html += '<p class="article-copy">' + guide.fullContent + "</p>";
  html += '<div class="highlight-list">';

  for (i = 0; i < guide.highlights.length; i++) {
    html += '<div class="highlight-item">' + guide.highlights[i] + "</div>";
  }

  html += "</div>";
  articlePanel.innerHTML = html;
}

function renderRelated(currentGuide) {
  var html = "";
  var i;

  for (i = 0; i < guides.length; i++) {
    if (guides[i].id !== currentGuide.id) {
      html += '<div class="related-item">';
      html += "<strong>" + guides[i].title + "</strong><br />";
      html += guides[i].category + '<br /><br />';
      html += '<button class="secondary-button" type="button" onclick="openGuide(' + guides[i].id + ')">Open Guide</button>';
      html += "</div>";
    }
  }

  relatedList.innerHTML = html;
}

function selectGuideById(id) {
  var i;

  for (i = 0; i < guides.length; i++) {
    if (guides[i].id === id) {
      selectedGuide = guides[i];
      break;
    }
  }

  renderArticle(selectedGuide);
  renderRelated(selectedGuide);
}

function openGuide(id) {
  selectGuideById(id);
  document.getElementById("article").scrollIntoView({ behavior: "smooth" });
}

searchForm.onsubmit = function (event) {
  var destinationValue = destinationSearch.value.toLowerCase();
  var categoryValue = categorySearch.value;
  var filtered = [];
  var i;
  var titleMatch;
  var categoryMatch;

  event.preventDefault();

  for (i = 0; i < guides.length; i++) {
    titleMatch = guides[i].title.toLowerCase().indexOf(destinationValue) !== -1;
    categoryMatch = categoryValue === "all" || guides[i].category === categoryValue;

    if ((destinationValue === "" || titleMatch) && categoryMatch) {
      filtered.push(guides[i]);
    }
  }

  renderGuides(filtered);

  if (filtered.length > 0) {
    selectGuideById(filtered[0].id);
  }
};

contactForm.onsubmit = function (event) {
  event.preventDefault();
  alert("Thanks for contacting GlobeTrek Adventures. We will help with your travel planning soon.");
};

renderGuides(guides);
renderDestinations();
selectGuideById(selectedGuide.id);
