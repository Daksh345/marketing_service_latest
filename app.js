// AuraMove - Decision Assurance Relocation Platform logic

// Properties Mock Database
const propertiesDb = [
  {
    id: 0,
    title: "Urban Nest PG",
    location: "Koramangala, Bengaluru",
    area: "Koramangala",
    rent: 11500,
    deposit: 20000,
    commuteTime: 22,
    foodIncluded: true,
    badges: ["✓ Video Verified", "Food Included", "22 min commute"],
    reasons: [
      "Within your ₹15,000 budget limit",
      "Direct 22-minute commute to your workplace",
      "All 3 meals included in the monthly rent",
      "Matches 4 of your selected priorities"
    ],
    videoDate: "28 June 2026",
    wifiSpeed: "142 Mbps",
    waterFlow: "90%",
    imageSvg: `<svg width="100%" height="100%" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g0" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4F46E5" />
          <stop offset="100%" stop-color="#818CF8" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g0)"/>
      <circle cx="200" cy="100" r="60" fill="white" fill-opacity="0.15"/>
      <path d="M150 140 L200 80 L250 140 Z" fill="white" fill-opacity="0.9"/>
      <rect x="185" y="110" width="30" height="30" fill="#312E81" />
      <circle cx="170" cy="120" r="4" fill="white" />
      <text x="25" y="45" font-family="'Outfit', sans-serif" font-weight="bold" font-size="22" fill="white">URBAN NEST PG</text>
      <text x="25" y="70" font-family="'Inter', sans-serif" font-size="13" fill="white" fill-opacity="0.8">Koramangala · Premium Shared Living</text>
    </svg>`
  },
  {
    id: 1,
    title: "Cozy Haven PG",
    location: "Koramangala, Bengaluru",
    area: "Koramangala",
    rent: 13000,
    deposit: 25000,
    commuteTime: 15,
    foodIncluded: true,
    badges: ["✓ Video Verified", "Food Included", "15 min commute"],
    reasons: [
      "Extremely close to office (15-min commute)",
      "Strict double-gate biometric safety verified",
      "Full food and housekeeping arrangement included",
      "High speed commercial backup internet (180 Mbps)"
    ],
    videoDate: "29 June 2026",
    wifiSpeed: "182 Mbps",
    waterFlow: "95%",
    imageSvg: `<svg width="100%" height="100%" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0D9488" />
          <stop offset="100%" stop-color="#2DD4BF" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g1)"/>
      <circle cx="200" cy="100" r="50" fill="white" fill-opacity="0.15"/>
      <path d="M160 140 L200 90 L240 140 Z" fill="white" fill-opacity="0.9"/>
      <path d="M210 140 L240 100 L270 140 Z" fill="white" fill-opacity="0.7"/>
      <text x="25" y="45" font-family="'Outfit', sans-serif" font-weight="bold" font-size="22" fill="white">COZY HAVEN PG</text>
      <text x="25" y="70" font-family="'Inter', sans-serif" font-size="13" fill="white" fill-opacity="0.8">Koramangala · Elite Commute Friendly</text>
    </svg>`
  },
  {
    id: 2,
    title: "Smart Stay House",
    location: "HSR Layout, Bengaluru",
    area: "HSR Layout",
    rent: 9500,
    deposit: 15000,
    commuteTime: 35,
    foodIncluded: false,
    badges: ["✓ Video Verified", "Under Budget", "35 min commute"],
    reasons: [
      "Saves ₹2,000/month compared to your limit",
      "Independent private rooms with zero restrictions",
      "High speed fiber wifi tested",
      "Close to HSR food streets and parks"
    ],
    videoDate: "27 June 2026",
    wifiSpeed: "115 Mbps",
    waterFlow: "80%",
    imageSvg: `<svg width="100%" height="100%" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F59E0B" />
          <stop offset="100%" stop-color="#FBBF24" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g2)"/>
      <circle cx="200" cy="100" r="50" fill="white" fill-opacity="0.15"/>
      <path d="M170 130 L200 90 L230 130 Z" fill="white" fill-opacity="0.9"/>
      <rect x="180" y="70" width="10" height="20" fill="white" fill-opacity="0.5"/>
      <text x="25" y="45" font-family="'Outfit', sans-serif" font-weight="bold" font-size="22" fill="white">SMART STAY HOUSE</text>
      <text x="25" y="70" font-family="'Inter', sans-serif" font-size="13" fill="white" fill-opacity="0.8">HSR Layout · Budget Independent Stay</text>
    </svg>`
  }
];

// Global Application State Machine
let appState = {
  userProfile: {
    name: "Aditi",
    workplace: "Koramangala, Bengaluru",
    budget: 15000,
    commute: 30,
    foodNeeded: true,
    priorities: ["Safety", "Commute", "Food", "Budget"]
  },
  currentScreen: 0,
  navigationHistory: [0],
  selectedPropertyId: 0,
  postMoveState: false, // Transitions to true after Confirm Booking (S6)
  hasActiveIssue: false,
  activeIssueCategory: "",
  issueReportDetails: "",
  issueRecoveryStep: 1, // 1: Submitted, 2: Reviewing, 3: Contacted, 4: Resolved
  starFeedbackRating: 0
};

// Initialize App when DOM loads
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  syncStateUi();
  renderPropertyCards();
});

// Crash-proof Event Listener helpers
function safeAddListener(id, event, callback) {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener(event, callback);
  } else {
    console.warn(`Element with ID '${id}' not found. Event listener skipped.`);
  }
}

function safeAddQueryListener(selector, event, callback) {
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener(event, callback);
  });
}

// Global Screen Navigator (synchronizes layouts and navigation active bars)
function navigateToScreen(screenId) {
  appState.currentScreen = screenId;
  
  // Hide all screens, display active
  document.querySelectorAll(".screen").forEach(scr => {
    scr.classList.remove("active");
  });
  const targetScreen = document.getElementById(`screen-${screenId}`);
  if (targetScreen) {
    targetScreen.classList.add("active");
    // Scroll content to top
    const scrollableContent = targetScreen.querySelector(".screen-content.scrollable");
    if (scrollableContent) scrollableContent.scrollTop = 0;
  }

  // 1. Sync Desktop Left Sidebar Nav States
  document.querySelectorAll(".app-sidebar .side-nav-item").forEach(item => {
    item.classList.remove("active");
  });
  if (screenId === 1) document.getElementById("side-tab-home")?.classList.add("active");
  if (screenId === 3) document.getElementById("side-tab-properties")?.classList.add("active");
  if (screenId === 5) document.getElementById("side-tab-concierge")?.classList.add("active");
  if (screenId === 0) document.getElementById("side-tab-profile")?.classList.add("active");

  // 2. Sync Mobile Bottom Navbar States
  const bottomNav = document.getElementById("bottom-navbar");
  const navScreens = [0, 1, 3, 5];
  if (bottomNav) {
    if (navScreens.includes(screenId)) {
      bottomNav.classList.remove("hidden");
      document.querySelectorAll(".bottom-navbar .nav-item").forEach(item => {
        item.classList.remove("active");
      });
      if (screenId === 1) document.getElementById("tab-home")?.classList.add("active");
      if (screenId === 3) document.getElementById("tab-properties")?.classList.add("active");
      if (screenId === 5) document.getElementById("tab-concierge")?.classList.add("active");
      if (screenId === 0) document.getElementById("tab-profile")?.classList.add("active");
    } else {
      bottomNav.classList.add("hidden");
    }
  }
}

// Synchronize visual states with JavaScript State variables
function syncStateUi() {
  const profile = appState.userProfile;
  
  // Update S1 greetings
  const homeGreeting = document.getElementById("home-greeting");
  const homeSubtext = document.getElementById("home-subtext");
  
  if (homeGreeting && homeSubtext) {
    if (appState.postMoveState) {
      homeGreeting.textContent = `Welcome to Bengaluru, ${profile.name}! 🌟`;
      homeSubtext.textContent = `Koramangala move completed ✓`;
      
      // Journey progress indicators
      document.getElementById("step-explore").className = "step checked";
      document.getElementById("step-select").className = "step checked";
      document.getElementById("step-movein").className = "step checked";
      document.getElementById("step-settle").className = "step active";
      
      document.getElementById("journey-instruction").textContent = "Your relocation is complete! Let's get you settled into Bengaluru.";
      document.getElementById("journey-action-btn").textContent = "Explore Settlement Support";
      
      // Dynamic move experience cards
      document.getElementById("post-move-status-card")?.classList.remove("hidden");
      
      if (appState.hasActiveIssue) {
        document.getElementById("post-move-tracker-card")?.classList.remove("hidden");
        const trackerDesc = document.querySelector("#post-move-tracker-card .tracker-desc");
        if (trackerDesc) {
          trackerDesc.textContent = `"${appState.activeIssueCategory}" reported. Concierge has cross-referenced the verification recording and contacted the landlord.`;
        }
      } else {
        document.getElementById("post-move-tracker-card")?.classList.add("hidden");
      }
    } else {
      homeGreeting.textContent = `Good morning, ${profile.name} 👋`;
      homeSubtext.textContent = `Bengaluru move · 14 days away`;
      
      document.getElementById("step-explore").className = "step active";
      document.getElementById("step-select").className = "step";
      document.getElementById("step-movein").className = "step";
      document.getElementById("step-settle").className = "step";
      
      document.getElementById("journey-instruction").textContent = "Next Step: Explore your personalised property recommendations";
      document.getElementById("journey-action-btn").textContent = "View Recommended Properties";
      
      document.getElementById("post-move-status-card")?.classList.add("hidden");
      document.getElementById("post-move-tracker-card")?.classList.add("hidden");
    }
  }

  // Refresh Priorities List Grid
  const prioritiesContainer = document.getElementById("home-priorities-list");
  if (prioritiesContainer) {
    prioritiesContainer.innerHTML = "";
    
    const priorityInfo = {
      Safety: { label: "Safety 🛡️", emoji: "🛡️" },
      Commute: { label: `Under ${profile.commute} min commute 🚇`, emoji: "🚇" },
      Food: { label: "Food available 🍱", emoji: "🍱" },
      Budget: { label: `Under ₹${profile.budget.toLocaleString("en-IN")} 💰`, emoji: "💰" },
      Wifi: { label: "Fast Wi-Fi verified 🌐", emoji: "🌐" },
      Power: { label: "Power backup verified ⚡", emoji: "⚡" },
      Gym: { label: "Gym access available 🏋️", emoji: "🏋️" },
      SingleRoom: { label: "Single room layout 🛏️", emoji: "🛏️" }
    };
    
    profile.priorities.forEach(pKey => {
      const info = priorityInfo[pKey];
      if (info) {
        const card = document.createElement("div");
        card.className = "priority-small-card";
        card.innerHTML = `
          <span class="p-emoji">${info.emoji}</span>
          <span class="p-text">${info.label}</span>
        `;
        prioritiesContainer.appendChild(card);
      }
    });
  }

  renderPropertyCards();
}

// Generate property cards HTML on Home page and Shortlist list
function renderPropertyCards() {
  const homeContainer = document.getElementById("home-property-cards");
  const listContainer = document.getElementById("shortlist-properties-container");
  
  if (!homeContainer || !listContainer) return;
  
  homeContainer.innerHTML = "";
  listContainer.innerHTML = "";
  
  propertiesDb.forEach((prop, index) => {
    const profile = appState.userProfile;
    
    // Custom fits text
    let fitsReason = `Matches budget and commute limits.`;
    if (prop.id === 0) fitsReason = `Strong match for commute and food preference.`;
    if (prop.id === 1) fitsReason = `Perfect for low commute and safety priorities.`;
    if (prop.id === 2) fitsReason = `Under budget by ₹${(profile.budget - prop.rent).toLocaleString("en-IN")}.`;

    const cardEl = document.createElement("div");
    cardEl.className = "property-card";
    cardEl.innerHTML = `
      <div class="prop-img-box">
        ${prop.imageSvg}
        <span class="verified-stamp">✓ Video Verified</span>
        <span class="commute-badge-overlay">🚇 ${prop.commuteTime} min commute</span>
      </div>
      <div class="prop-details">
        <div class="prop-header-row">
          <h4>${prop.title}</h4>
          <div class="prop-rent-block">
            <strong>₹${prop.rent.toLocaleString("en-IN")}</strong>
            <span>/month</span>
          </div>
        </div>
        <div class="prop-sub-info">
          📍 ${prop.location}
        </div>
        <div class="prop-features-chips">
          <span class="feat-chip">${prop.foodIncluded ? "🍱 Food Included" : "Meals not included"}</span>
          <span class="feat-chip">⚡ Power Backup</span>
          <span class="feat-chip">🌐 Wi-Fi tested</span>
        </div>
        <div class="prop-fits-reason">
          <strong>Why it fits:</strong> ${fitsReason}
        </div>
        <div class="prop-actions-row">
          <button class="btn btn-outline view-details-btn" data-id="${prop.id}">View Details</button>
          <button class="btn-video-square watch-video-btn" data-id="${prop.id}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </button>
        </div>
      </div>
    `;

    // Append 3 items to Properties list (Screen 3)
    listContainer.appendChild(cardEl);
    
    // Append top 2 items to Home list (Screen 1)
    if (index < 2) {
      const homeCardEl = cardEl.cloneNode(true);
      homeContainer.appendChild(homeCardEl);
    }
  });

  // Bind clicks
  document.querySelectorAll(".view-details-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.currentTarget.getAttribute("data-id"));
      openPropertyDetails(id);
    });
  });

  document.querySelectorAll(".watch-video-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.currentTarget.getAttribute("data-id"));
      openVideoVerification(id);
    });
  });
}

// Screen 4 Details page configuration
function openPropertyDetails(propId) {
  appState.selectedPropertyId = propId;
  const prop = propertiesDb[propId];
  
  document.getElementById("s4-title").textContent = prop.title;
  document.getElementById("s4-loc").textContent = prop.location;
  document.getElementById("s4-rent").textContent = `₹${prop.rent.toLocaleString("en-IN")}`;
  document.getElementById("s4-cost-rent").textContent = `₹${prop.rent.toLocaleString("en-IN")}`;
  document.getElementById("s4-cost-deposit").textContent = `₹${prop.deposit.toLocaleString("en-IN")}`;
  
  const heroContainer = document.getElementById("s4-hero-bg");
  if (heroContainer) heroContainer.innerHTML = prop.imageSvg;

  const badgesRow = document.getElementById("s4-badges");
  if (badgesRow) {
    badgesRow.innerHTML = `
      <span class="badge success">✓ Video Verified</span>
      <span class="badge info">${prop.foodIncluded ? "Food Included" : "Meals not included"}</span>
      <span class="badge warning">${prop.commuteTime} min commute</span>
    `;
  }

  const matchesList = document.getElementById("s4-recommendation-matches");
  if (matchesList) {
    matchesList.innerHTML = "";
    prop.reasons.forEach(reason => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="bullet-icon">✓</span> ${reason}`;
      matchesList.appendChild(li);
    });
  }

  navigateToScreen(4);
}

// Screen 2 Video page configuration
function openVideoVerification(propId) {
  appState.selectedPropertyId = propId;
  const prop = propertiesDb[propId];
  
  document.getElementById("s2-property-title").textContent = prop.title;
  document.getElementById("s2-property-loc").textContent = prop.location;
  document.getElementById("video-hud")?.classList.add("hidden");
  document.getElementById("video-thumbnail-overlay")?.classList.remove("hidden");
  
  navigateToScreen(2);
}

// Trigger simulated HUD player verification scanner animation
function runSimulatedVideoPlayer() {
  const overlay = document.getElementById("video-thumbnail-overlay");
  const hud = document.getElementById("video-hud");
  const scanText = document.getElementById("hud-current-scan");
  const wifiText = document.getElementById("hud-wifi-speed");
  const waterBar = document.getElementById("hud-water-flow");
  
  if (overlay) overlay.classList.add("hidden");
  if (hud) hud.classList.remove("hidden");
  
  const inspectionStages = [
    { text: "Scan: Room Entrance", wifi: "Calculating...", water: "0%" },
    { text: "Scan: Bed & Furniture Check", wifi: "Calculating...", water: "0%" },
    { text: "Scan: Bathroom Water Flow", wifi: "Calculating...", water: "85%" },
    { text: "Scan: Wi-Fi Speed Test", wifi: "142 Mbps", water: "85%" },
    { text: "Scan: Verification Stamp OK", wifi: "142 Mbps", water: "85%" }
  ];
  
  let currentStage = 0;
  
  const runInterval = setInterval(() => {
    currentStage++;
    if (currentStage >= inspectionStages.length) {
      clearInterval(runInterval);
      if (scanText) {
        scanText.textContent = "✓ Verification Match Complete";
        scanText.style.color = "var(--success)";
      }
      return;
    }
    
    const stage = inspectionStages[currentStage];
    if (scanText) scanText.textContent = stage.text;
    if (wifiText) wifiText.textContent = stage.wifi;
    if (waterBar) waterBar.style.width = stage.water;
  }, 1200);
}

// Simulated Concierge conversation script
function handleConciergeSimulatedPath(question) {
  const chatLog = document.getElementById("chat-messages-log");
  if (!chatLog) return;
  
  appendChatMessage(question, "outgoing");
  
  setTimeout(() => {
    let reply = "";
    let extraActionsHtml = "";
    const qLower = question.toLowerCase();
    
    if (qLower.includes("food")) {
      reply = `Meals are fully managed at <strong>Urban Nest PG</strong> (3 meals a day, home-cooked layout). Cozy Haven PG also includes meals, while Smart Stay does not. Which food style do you prefer?`;
    } 
    else if (qLower.includes("deposit")) {
      reply = `The security deposit of ₹20,000 for <strong>Urban Nest PG</strong> is fully refundable upon move-out. We verify that this clause is stamped in the rental contract review. Standard exit notice is 30 days.`;
    } 
    else if (qLower.includes("commute")) {
      reply = `Your commute from Koramangala properties is highly direct. <strong>Urban Nest</strong> is exactly 22 minutes away via bus lane or quick vehicle route. Cozy Haven is even closer at 15 minutes.`;
    } 
    else if (qLower.includes("room is different")) {
      reply = `Our Decision Assurance model guarantees that if the physical room has discrepancy from the verification video on move-in, we initiate service recovery: payments frozen, provider contacted, and alternate accommodation booked.`;
    }
    else if (qLower.includes("cheaper option")) {
      reply = `Urban Nest is ₹2,000 more expensive than Smart Stay, but it matches your commute and food priorities. Smart Stay has a longer 35-minute commute, and meals are not included.`;
      
      extraActionsHtml = `
        <div class="msg-actions-box">
          <button class="btn btn-primary btn-sm compare-costs-chat-btn">Yes, compare costs</button>
          <button class="btn btn-outline btn-sm reset-chat-chips-btn">Ask something else</button>
        </div>
      `;
    }
    else if (qLower.includes("compare costs")) {
      reply = `<span class="chat-table-desc">Comparison: Urban Nest PG vs Smart Stay (Budget PG)</span>
      <table class="chat-cost-compare-table">
        <thead>
          <tr>
            <th>Expense</th>
            <th>Urban Nest</th>
            <th>Smart Stay</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Base Rent</td>
            <td>₹11,500</td>
            <td>₹9,500</td>
          </tr>
          <tr>
            <td>Meals (Est)</td>
            <td>Included</td>
            <td>₹3,500</td>
          </tr>
          <tr>
            <td>Travel (Est)</td>
            <td>₹1,200</td>
            <td>₹2,500</td>
          </tr>
          <tr class="total-row">
            <td>Est Monthly</td>
            <td>₹12,700</td>
            <td>₹15,500</td>
          </tr>
        </tbody>
      </table>
      <p style="margin-top: 6px; font-size:11.5px;">Even though base rent is cheaper, the added food and commute costs make Smart Stay more expensive overall.</p>`;
    }
    else {
      reply = `Thanks for asking! I'm verifying local PG conditions live today in Koramangala. Feel free to check the property video details or ask about cost breakdowns.`;
    }
    
    appendChatMessage(reply, "incoming", extraActionsHtml);
    
  }, 1000);
}

// Append chat messages
function appendChatMessage(text, sender, extraHtml = "") {
  const chatLog = document.getElementById("chat-messages-log");
  if (!chatLog) return;
  
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  msg.innerHTML = `
    <div class="msg-bubble">${text}</div>
    ${extraHtml}
    <span class="msg-time">${time}</span>
  `;
  
  chatLog.appendChild(msg);
  chatLog.scrollTop = chatLog.scrollHeight;
  
  // Bind dynamic actions inside chat bubbles
  const compareBtn = msg.querySelector(".compare-costs-chat-btn");
  if (compareBtn) {
    compareBtn.addEventListener("click", () => {
      handleConciergeSimulatedPath("Yes, compare costs");
    });
  }
  
  const resetBtn = msg.querySelector(".reset-chat-chips-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      handleConciergeSimulatedPath("What if the room is different?");
    });
  }
}

// Set up all Event Listeners
function setupEventListeners() {
  
  // 1. Sidebar Nav Links (Desktop)
  safeAddListener("side-tab-home", "click", () => navigateToScreen(1));
  safeAddListener("side-tab-properties", "click", () => navigateToScreen(3));
  safeAddListener("side-tab-concierge", "click", () => navigateToScreen(5));
  safeAddListener("side-tab-profile", "click", () => navigateToScreen(0));

  // 2. Bottom Nav Links (Mobile)
  safeAddListener("tab-home", "click", () => navigateToScreen(1));
  safeAddListener("tab-properties", "click", () => navigateToScreen(3));
  safeAddListener("tab-concierge", "click", () => navigateToScreen(5));
  safeAddListener("tab-profile", "click", () => navigateToScreen(0));

  // Reset Demo button
  safeAddListener("reset-prototype", "click", () => {
    appState = {
      userProfile: {
        name: "Aditi",
        workplace: "Koramangala, Bengaluru",
        budget: 15000,
        commute: 30,
        foodNeeded: true,
        priorities: ["Safety", "Commute", "Food", "Budget"]
      },
      currentScreen: 0,
      navigationHistory: [0],
      selectedPropertyId: 0,
      postMoveState: false,
      hasActiveIssue: false,
      activeIssueCategory: "",
      issueReportDetails: "",
      issueRecoveryStep: 1,
      starFeedbackRating: 0
    };
    
    // Form resetting
    const nameEl = document.getElementById("input-name");
    if (nameEl) nameEl.value = "Aditi";
    const workEl = document.getElementById("input-workplace");
    if (workEl) workEl.value = "Koramangala, Bengaluru";
    
    const budgetRange = document.getElementById("input-budget");
    if (budgetRange) budgetRange.value = 15000;
    const budgetVal = document.getElementById("val-budget");
    if (budgetVal) budgetVal.textContent = "₹15,000";

    const commuteRange = document.getElementById("input-commute");
    if (commuteRange) commuteRange.value = 30;
    const commuteVal = document.getElementById("val-commute");
    if (commuteVal) commuteVal.textContent = "30 min";
    
    document.querySelectorAll("#priorities-setup .priority-chip").forEach(chip => {
      const p = chip.getAttribute("data-priority");
      if (["Safety", "Commute", "Food", "Budget"].includes(p)) {
        chip.classList.add("selected");
      } else {
        chip.classList.remove("selected");
      }
    });

    // Reset doc checklist
    const chkEmp = document.getElementById("chk-employment");
    if (chkEmp) chkEmp.checked = false;
    const chkAgr = document.getElementById("chk-agreement");
    if (chkAgr) chkAgr.checked = false;
    const chkEmg = document.getElementById("chk-emergency");
    if (chkEmg) chkEmg.checked = false;

    // Reset details badge text
    const badgeEmp = document.getElementById("badge-employment");
    if (badgeEmp) {
      badgeEmp.textContent = "Pending upload";
      badgeEmp.className = "badge pending-light";
    }
    const badgeAgr = document.getElementById("badge-agreement");
    if (badgeAgr) {
      badgeAgr.textContent = "Auto-generated draft";
      badgeAgr.className = "badge pending-light";
    }
    const badgeEmg = document.getElementById("badge-emergency");
    if (badgeEmg) {
      badgeEmg.textContent = "Required";
      badgeEmg.className = "badge pending-light";
    }

    // Reset star highlights
    document.querySelectorAll("#star-rating-box .star").forEach(s => {
      s.classList.remove("active");
      s.textContent = "☆";
    });
    document.getElementById("feedback-text")?.classList.add("hidden");
    document.getElementById("submit-feedback-btn")?.classList.add("hidden");
    document.getElementById("feedback-success")?.classList.add("hidden");

    // Reset issues reporting panels
    document.querySelectorAll(".issue-select-card").forEach(c => c.classList.remove("active"));
    document.getElementById("issue-detail-form")?.classList.add("hidden");
    document.getElementById("issue-submitted-status")?.classList.add("hidden");
    document.getElementById("issue-main-content")?.classList.remove("hidden");
    
    syncStateUi();
    navigateToScreen(0);
  });

  // 3. Screen 0 Profile form sliders & chips
  const budgetRange = document.getElementById("input-budget");
  const budgetVal = document.getElementById("val-budget");
  if (budgetRange && budgetVal) {
    budgetRange.addEventListener("input", (e) => {
      const val = parseInt(e.target.value);
      budgetVal.textContent = `₹${val.toLocaleString("en-IN")}`;
    });
  }

  const commuteRange = document.getElementById("input-commute");
  const commuteVal = document.getElementById("val-commute");
  if (commuteRange && commuteVal) {
    commuteRange.addEventListener("input", (e) => {
      commuteVal.textContent = `${e.target.value} min`;
    });
  }

  const foodYesLabel = document.getElementById("food-yes-label");
  const foodNoLabel = document.getElementById("food-no-label");
  if (foodYesLabel && foodNoLabel) {
    foodYesLabel.addEventListener("click", () => {
      foodYesLabel.classList.add("active");
      foodNoLabel.classList.remove("active");
    });
    foodNoLabel.addEventListener("click", () => {
      foodNoLabel.classList.add("active");
      foodYesLabel.classList.remove("active");
    });
  }

  document.querySelectorAll("#priorities-setup .priority-chip").forEach(chip => {
    chip.addEventListener("click", (e) => {
      e.currentTarget.classList.toggle("selected");
    });
  });

  // Submit Profile Form
  safeAddListener("profile-form", "submit", (e) => {
    e.preventDefault();
    const nameVal = document.getElementById("input-name")?.value.trim() || "Aditi";
    const workVal = document.getElementById("input-workplace")?.value.trim() || "Koramangala, Bengaluru";
    const budgetLimit = budgetRange ? parseInt(budgetRange.value) : 15000;
    const commuteLimit = commuteRange ? parseInt(commuteRange.value) : 30;
    
    let foodNeeded = true;
    const foodRadio = document.querySelector('input[name="input-food"]:checked');
    if (foodRadio) foodNeeded = foodRadio.value === "yes";

    const activePriorities = [];
    document.querySelectorAll("#priorities-setup .priority-chip.selected").forEach(chip => {
      activePriorities.push(chip.getAttribute("data-priority"));
    });

    appState.userProfile = {
      name: nameVal,
      workplace: workVal,
      budget: budgetLimit,
      commute: commuteLimit,
      foodNeeded: foodNeeded,
      priorities: activePriorities.length > 0 ? activePriorities : ["Safety", "Commute"]
    };

    syncStateUi();
    navigateToScreen(1); // Go to Home Relocation Dashboard
  });

  // 4. Screen 1 Dashboard clicks
  safeAddListener("journey-action-btn", "click", () => {
    if (appState.postMoveState) {
      navigateToScreen(8); // S8 Settlement
    } else {
      navigateToScreen(3); // S3 Shortlist list
    }
  });

  safeAddListener("see-all-recommendations", "click", () => {
    navigateToScreen(3);
  });

  safeAddListener("home-chat-concierge-btn", "click", () => {
    navigateToScreen(5);
  });

  safeAddListener("edit-priorities-link", "click", () => {
    navigateToScreen(0);
  });

  // Post move experience button clicks
  safeAddListener("btn-move-good", "click", () => {
    alert("Excellent! We've marked your move-in status as complete. Enjoy settling into Bengaluru!");
    document.getElementById("post-move-status-card")?.classList.add("hidden");
  });

  safeAddListener("btn-report-issue", "click", () => {
    navigateToScreen(7);
  });

  safeAddListener("btn-view-tracker-details", "click", () => {
    document.getElementById("issue-main-content")?.classList.add("hidden");
    document.getElementById("issue-submitted-status")?.classList.remove("hidden");
    navigateToScreen(7);
  });

  // 5. Screen 2 Video page clicks
  safeAddListener("video-mockup-player", "click", () => {
    runSimulatedVideoPlayer();
  });

  safeAddListener("s2-back-btn", "click", () => {
    navigateToScreen(4); // Back to details Screen 4
  });

  safeAddListener("s2-back-prop-btn", "click", () => {
    navigateToScreen(4);
  });

  safeAddListener("s2-continue-btn", "click", () => {
    navigateToScreen(4);
  });

  // 6. Screen 3 Filter chips click simulation
  safeAddQueryListener(".filter-chip", "click", (e) => {
    e.currentTarget.classList.toggle("active");
  });

  // 7. Screen 4 Details page clicks
  safeAddListener("s4-back-btn", "click", () => {
    navigateToScreen(3); // Back to listings shortlist
  });

  safeAddListener("s4-watch-video-btn", "click", () => {
    openVideoVerification(appState.selectedPropertyId);
  });

  safeAddListener("s4-favorite-btn", "click", () => {
    const heart = document.getElementById("heart-icon");
    if (heart) {
      if (heart.getAttribute("fill") === "none") {
        heart.setAttribute("fill", "#F43F5E");
        heart.setAttribute("stroke", "#F43F5E");
      } else {
        heart.setAttribute("fill", "none");
        heart.setAttribute("stroke", "currentColor");
      }
    }
  });

  safeAddListener("s4-ask-concierge-btn", "click", () => {
    const prop = propertiesDb[appState.selectedPropertyId];
    navigateToScreen(5);
    appendChatMessage(`I'm looking at ${prop.title} and want to confirm details.`, "outgoing");
    setTimeout(() => {
      appendChatMessage(`Excellent choice! ${prop.title} is highly verified. I personally verified the rooms and water pressure on ${prop.videoDate}. Any specific contract terms you want to review?`, "incoming");
    }, 8000);
  });

  safeAddListener("s4-select-property-btn", "click", () => {
    const prop = propertiesDb[appState.selectedPropertyId];
    document.getElementById("s6-prop-name").textContent = prop.title;
    document.getElementById("s6-prop-loc").textContent = prop.location;
    document.getElementById("s6-rent-val").textContent = `₹${prop.rent.toLocaleString("en-IN")}`;
    document.getElementById("s6-deposit-val").textContent = `₹${prop.deposit.toLocaleString("en-IN")}`;
    document.getElementById("s6-total-payable").textContent = `₹${(prop.deposit + 1500).toLocaleString("en-IN")}`;
    document.getElementById("success-prop-title").textContent = prop.title;
    
    navigateToScreen(6);
  });

  // 8. Screen 5 Concierge Chat chips click
  document.querySelectorAll("#chat-suggested-chips .suggestion-chip").forEach(chip => {
    chip.addEventListener("click", (e) => {
      const q = e.currentTarget.textContent;
      handleConciergeSimulatedPath(q);
    });
  });

  // Text input send
  safeAddListener("chat-send-btn", "click", () => {
    const input = document.getElementById("chat-input");
    if (input) {
      const val = input.value.trim();
      if (val === "") return;
      
      appendChatMessage(val, "outgoing");
      input.value = "";
      
      setTimeout(() => {
        handleConciergeSimulatedPath(val);
      }, 1000);
    }
  });

  const chatInput = document.getElementById("chat-input");
  if (chatInput) {
    chatInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        document.getElementById("chat-send-btn")?.click();
      }
    });
  }

  safeAddListener("s5-back-btn", "click", () => {
    navigateToScreen(1);
  });

  // 9. Screen 6 Checkout Booking Summary events
  safeAddListener("s6-back-btn", "click", () => {
    navigateToScreen(4); // Details page
  });

  // Sync checklist checkmarks
  safeAddListener("chk-employment", "change", (e) => {
    const b = document.getElementById("badge-employment");
    if (b) {
      if (e.target.checked) {
        b.textContent = "Verified ✓";
        b.className = "badge success-light";
      } else {
        b.textContent = "Pending upload";
        b.className = "badge pending-light";
      }
    }
  });

  safeAddListener("chk-agreement", "change", (e) => {
    const b = document.getElementById("badge-agreement");
    if (b) {
      if (e.target.checked) {
        b.textContent = "Signed ✓";
        b.className = "badge success-light";
      } else {
        b.textContent = "Auto-generated draft";
        b.className = "badge pending-light";
      }
    }
  });

  safeAddListener("chk-emergency", "change", (e) => {
    const b = document.getElementById("badge-emergency");
    if (b) {
      if (e.target.checked) {
        b.textContent = "Saved ✓";
        b.className = "badge success-light";
      } else {
        b.textContent = "Required";
        b.className = "badge pending-light";
      }
    }
  });

  safeAddListener("confirm-booking-btn", "click", () => {
    document.getElementById("booking-success-modal")?.classList.remove("hidden");
  });

  safeAddListener("success-home-btn", "click", () => {
    document.getElementById("booking-success-modal")?.classList.add("hidden");
    appState.postMoveState = true;
    syncStateUi();
    navigateToScreen(1);
  });

  // 10. Screen 7 Report Issue category cards
  document.querySelectorAll("#issue-categories-grid .issue-select-card").forEach(card => {
    card.addEventListener("click", (e) => {
      document.querySelectorAll("#issue-categories-grid .issue-select-card").forEach(c => {
        c.classList.remove("active");
      });
      e.currentTarget.classList.add("active");
      
      const category = e.currentTarget.getAttribute("data-issue");
      appState.activeIssueCategory = category;
      
      const formHeading = document.getElementById("issue-detail-heading");
      if (formHeading) formHeading.textContent = `Tell us what is different (${category}):`;
      
      document.getElementById("issue-detail-form")?.classList.remove("hidden");
    });
  });

  // Upload simulation
  safeAddListener("mock-upload-btn", "click", () => {
    const status = document.getElementById("upload-status-text");
    if (status) {
      status.textContent = "⌛ Uploading media evidence...";
      setTimeout(() => {
        status.textContent = "✓ photo_evidence.jpg uploaded (5.4 MB)";
        status.style.color = "var(--success)";
      }, 1500);
    }
  });

  // Submit issue details
  safeAddListener("submit-issue-btn", "click", () => {
    const descEl = document.getElementById("issue-desc");
    if (descEl) appState.issueReportDetails = descEl.value.trim();
    appState.hasActiveIssue = true;
    
    document.getElementById("issue-main-content")?.classList.add("hidden");
    document.getElementById("issue-submitted-status")?.classList.remove("hidden");
    
    syncStateUi();
  });

  // Return to home from issue
  safeAddListener("btn-recovery-home", "click", () => {
    navigateToScreen(1);
  });
  
  safeAddListener("s7-back-btn", "click", () => {
    navigateToScreen(1);
  });

  // Concierge chat about issue
  safeAddListener("btn-recovery-chat", "click", () => {
    navigateToScreen(5);
    appendChatMessage(`I have reported a problem: "${appState.activeIssueCategory}". Can you please update?`, "outgoing");
    setTimeout(() => {
      appendChatMessage(`I see your recovery file regarding the "${appState.activeIssueCategory}" has been logged. I've sent the verified inspection footage stamps to the property provider. I will negotiate a resolution within 15 minutes.`, "incoming");
    }, 1200);
  });

  // 11. Screen 8 Settlement support popups
  const detailsPanel = document.getElementById("settlement-details-panel");
  const panelTitle = document.getElementById("settlement-panel-title");
  const panelBody = document.getElementById("settlement-panel-content");

  safeAddListener("s8-tile-food", "click", () => {
    if (panelTitle && panelBody) {
      panelTitle.textContent = "🍔 Food & Essentials Guide";
      panelBody.innerHTML = `
        <p>Koramangala has some of Bengaluru's best dining options. Here are our concierge-vetted services:</p>
        <ul>
          <li><strong>Homely Tiffin Service:</strong> Dial +91 98402-XXXX for daily home-style lunch and dinner box delivery (₹2,500/month).</li>
          <li><strong>Nearby Supermarket:</strong> MK Retail is 200m away for all groceries.</li>
          <li><strong>Verified Kitchens:</strong> Rameshwaram Cafe (South Indian breakfast) & EatFit cloud kitchen options nearby.</li>
        </ul>
      `;
      detailsPanel?.classList.remove("hidden");
    }
  });

  safeAddListener("s8-tile-commute", "click", () => {
    if (panelTitle && panelBody) {
      panelTitle.textContent = "🚇 Commute & Transit Guide";
      panelBody.innerHTML = `
        <p>Seamless routes to your tech parks or colleges from Koramangala:</p>
        <ul>
          <li><strong>Namma Metro:</strong> The nearest operational station is Trinity (Purple Line) or JP Nagar (Green Line) - roughly 12 mins via auto.</li>
          <li><strong>Bus Lanes:</strong> BMTC Volvo AC bus routes (360-series) pass through the 80 feet road junction every 10 minutes.</li>
          <li><strong>Ride-Hailing:</strong> Reliable auto zones are located right outside the PG gate. Auto fares to nearby tech parks run around ₹60-₹100.</li>
        </ul>
      `;
      detailsPanel?.classList.remove("hidden");
    }
  });

  safeAddListener("s8-tile-local", "click", () => {
    if (panelTitle && panelBody) {
      panelTitle.textContent = "💊 Local Essentials & Healthcare";
      panelBody.innerHTML = `
        <p>24x7 Emergency services and basic utilities within 1km radius:</p>
        <ul>
          <li><strong>Pharmacy:</strong> Apollo Pharmacy is open 24/7 (3-minute walk). Delivery available via app.</li>
          <li><strong>Hospital:</strong> St. John's Medical College Hospital (Emergency Wing) is 800m away.</li>
          <li><strong>Laundry:</strong> White Collar dry-cleaners collects laundry every Tuesday and Friday from the PG reception.</li>
        </ul>
      `;
      detailsPanel?.classList.remove("hidden");
    }
  });

  safeAddListener("s8-tile-concierge", "click", () => {
    navigateToScreen(5);
  });

  safeAddListener("close-settlement-panel", "click", () => {
    detailsPanel?.classList.add("hidden");
  });

  safeAddListener("s8-back-btn", "click", () => {
    navigateToScreen(1);
  });

  // Star ratings click
  document.querySelectorAll("#star-rating-box .star").forEach(star => {
    star.addEventListener("click", (e) => {
      const selectedRating = parseInt(e.currentTarget.getAttribute("data-rating"));
      appState.starFeedbackRating = selectedRating;
      
      document.querySelectorAll("#star-rating-box .star").forEach(s => {
        const r = parseInt(s.getAttribute("data-rating"));
        if (r <= selectedRating) {
          s.classList.add("active");
          s.textContent = "★";
        } else {
          s.classList.remove("active");
          s.textContent = "☆";
        }
      });

      document.getElementById("feedback-text")?.classList.remove("hidden");
      document.getElementById("submit-feedback-btn")?.classList.remove("hidden");
    });
  });

  safeAddListener("submit-feedback-btn", "click", () => {
    document.getElementById("feedback-text")?.classList.add("hidden");
    document.getElementById("submit-feedback-btn")?.classList.add("hidden");
    document.getElementById("feedback-success")?.classList.remove("hidden");
  });
}
