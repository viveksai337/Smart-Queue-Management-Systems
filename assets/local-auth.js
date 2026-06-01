(function () {
  var USERS_KEY = "sqms_local_users";
  var SESSIONS_KEY = "sqms_local_sessions";
  var BRANCHES_KEY = "sqms_local_branches";
  var TOKENS_KEY = "sqms_local_tokens";
  var DATA_VERSION_KEY = "sqms_local_data_version";
  var DATA_VERSION = 2;

  var demoUsers = [
    {
      id: "local-admin",
      name: "Admin",
      email: "admin@sqms.com",
      phone: "",
      password: "admin123",
      role: "admin"
    },
    {
      id: "local-user",
      name: "Demo User",
      email: "user@sqms.com",
      phone: "",
      password: "user123",
      role: "user"
    }
  ];

  var serviceSections = [
    {
      id: "healthcare",
      label: "Healthcare & Medical Services",
      prefix: "MED",
      name: "Healthcare & Medical Services",
      purposes: ["Hospitals", "Clinics", "Primary health centers", "Emergency rooms", "Diagnostic laboratories", "Blood testing centers", "Vaccination centers", "Pharmacies", "Dental hospitals", "Physiotherapy centers", "Specialized medical institutes", "Cancer treatment centers", "Organ transplant centers"]
    },
    {
      id: "banking",
      label: "Banking & Financial Services",
      prefix: "BNK",
      name: "Banking & Financial Services",
      purposes: ["Bank branches", "ATM centers", "Cash deposit machines", "Loan processing departments", "Insurance offices", "Investment advisory centers", "Wealth management offices", "Financial service centers"]
    },
    {
      id: "government",
      label: "Government Services",
      prefix: "GOV",
      name: "Government Services",
      purposes: ["Municipal offices", "Village offices", "Revenue offices", "Passport offices", "Driving license offices", "RTO offices", "Aadhaar enrollment centers", "Tax offices", "Land registration offices", "Immigration offices", "Public grievance centers", "Welfare distribution centers", "Government subsidy distribution centers", "Public distribution system (ration) shops"]
    },
    {
      id: "education",
      label: "Education Sector",
      prefix: "EDU",
      name: "Education Services",
      purposes: ["Schools", "School admission offices", "Colleges", "University admission offices", "Examination centers", "Libraries", "Scholarship offices", "Student service centers", "Research administration offices"]
    },
    {
      id: "transportation",
      label: "Transportation & Travel",
      prefix: "TRN",
      name: "Transportation & Travel Services",
      purposes: ["Bus stations", "Railway stations", "Metro stations", "Airport check-in counters", "Airport security checkpoints", "Immigration counters", "Customs checkpoints", "Taxi stands", "Ride-sharing pickup zones", "Toll plazas", "Ferry terminals", "Cruise terminals"]
    },
    {
      id: "retail",
      label: "Retail & Shopping",
      prefix: "RTL",
      name: "Retail & Shopping Services",
      purposes: ["Grocery stores", "Supermarkets", "Hypermarkets", "Shopping malls", "Electronics stores", "Clothing stores", "Festival markets", "Billing counters", "Customer service desks", "Warehouse pickup points"]
    },
    {
      id: "hospitality",
      label: "Food & Hospitality",
      prefix: "FOD",
      name: "Food & Hospitality Services",
      purposes: ["Restaurants", "Cafes", "Fast-food outlets", "Food courts", "Hotel receptions", "Hotel check-in/check-out counters", "Buffet service areas", "Catering service counters"]
    },
    {
      id: "utilities",
      label: "Public Utility Services",
      prefix: "UTL",
      name: "Public Utility Services",
      purposes: ["Electricity bill payment centers", "Water supply offices", "Gas connection offices", "Internet service centers", "Telecom service providers", "Utility customer support centers"]
    },
    {
      id: "entertainment",
      label: "Entertainment & Recreation",
      prefix: "ENT",
      name: "Entertainment & Recreation Services",
      purposes: ["Movie theaters", "Theme parks", "Water parks", "Museums", "Zoos", "Stadiums", "Concert venues", "Gaming centers", "Amusement parks"]
    },
    {
      id: "employment",
      label: "Employment & Recruitment",
      prefix: "JOB",
      name: "Employment & Recruitment Services",
      purposes: ["Job fairs", "Walk-in interview locations", "Recruitment drives", "Employment exchange offices", "Government recruitment centers", "Career counseling centers"]
    },
    {
      id: "legal",
      label: "Legal & Judicial Services",
      prefix: "LAW",
      name: "Legal & Judicial Services",
      purposes: ["Police stations", "District courts", "High courts", "Notary offices", "Legal aid centers", "Arbitration centers", "Verification offices"]
    },
    {
      id: "religious",
      label: "Religious & Spiritual Places",
      prefix: "RLG",
      name: "Religious & Spiritual Places",
      purposes: ["Temples", "Churches", "Mosques", "Gurudwaras", "Pilgrimage centers", "Religious festivals", "Prayer halls", "Donation counters"]
    },
    {
      id: "telecom",
      label: "Telecom & Communication Services",
      prefix: "TEL",
      name: "Telecom & Communication Services",
      purposes: ["Mobile network service centers", "SIM registration centers", "Device repair centers", "Broadband service offices", "Customer support centers"]
    },
    {
      id: "logistics",
      label: "Logistics & Supply Chain",
      prefix: "LOG",
      name: "Logistics & Supply Chain Services",
      purposes: ["Courier offices", "Parcel collection centers", "Warehouses", "Distribution centers", "Shipping ports", "Freight terminals", "Cargo handling facilities"]
    },
    {
      id: "industrial",
      label: "Manufacturing & Industrial Operations",
      prefix: "IND",
      name: "Manufacturing & Industrial Operations",
      purposes: ["Factory entry gates", "Employee attendance checkpoints", "Material loading docks", "Inspection stations", "Production support counters", "Maintenance request desks"]
    },
    {
      id: "corporate",
      label: "Corporate & Office Services",
      prefix: "COR",
      name: "Corporate & Office Services",
      purposes: ["Reception desks", "Visitor registration counters", "Human resource departments", "IT help desks", "Employee service centers", "Shared service centers"]
    },
    {
      id: "events",
      label: "Events & Conferences",
      prefix: "EVT",
      name: "Events & Conferences",
      purposes: ["Registration desks", "Entry checkpoints", "Ticket verification counters", "Exhibition halls", "Trade fairs", "Technology conferences", "Business expos"]
    },
    {
      id: "tourism",
      label: "Tourism Services",
      prefix: "TOR",
      name: "Tourism Services",
      purposes: ["Tourist attractions", "Information centers", "Travel agencies", "Visa application centers", "Border crossing checkpoints", "Tourist transportation hubs"]
    },
    {
      id: "emergency",
      label: "Emergency & Disaster Services",
      prefix: "EMR",
      name: "Emergency & Disaster Services",
      purposes: ["Relief distribution centers", "Emergency shelters", "Disaster response centers", "Aid distribution camps", "Emergency medical camps"]
    },
    {
      id: "digital",
      label: "Digital & Virtual Queues",
      prefix: "DIG",
      name: "Digital & Virtual Queue Services",
      purposes: ["Customer support call centers", "Online chat support systems", "Telemedicine waiting rooms", "Online ticket booking platforms", "Video consultation systems", "Technical support desks", "Cloud computing resource queues", "AI service request systems"]
    },
    {
      id: "other",
      label: "Other High-Traffic Queue Locations",
      prefix: "OTH",
      name: "Other High-Traffic Queue Locations",
      purposes: ["Fuel stations", "EV charging stations", "Public toilets", "Parking facilities", "Community service centers", "Election polling booths", "Census registration centers", "Donation centers", "Blood donation camps", "Festival entry gates", "Exhibition ticket counters", "Sports event entrances"]
    }
  ];

  function createSectionBranch(section, index) {
    return {
      id: "branch-section-" + section.id,
      name: section.name,
      location: "Central Service Hub, Hyderabad",
      city: "Hyderabad",
      category: section.id,
      section: section.label,
      type: section.id,
      category_prefix: section.prefix,
      total_counters: 4 + index % 4,
      active_counters: 2 + index % 3,
      avg_service_time: 7 + index % 6,
      opening_time: "09:00",
      closing_time: "18:00",
      purposes: section.purposes.slice(),
      is_active: true
    };
  }

  var defaultBranches = serviceSections.map(createSectionBranch).concat([
    {
      id: "branch-gov-hyd-1",
      name: "Gandhi Hospital OPD",
      location: "Musheerabad, Hyderabad",
      city: "Hyderabad",
      category: "healthcare",
      section: "Healthcare & Medical Services",
      type: "healthcare",
      category_prefix: "MED",
      total_counters: 8,
      active_counters: 5,
      avg_service_time: 8,
      opening_time: "08:00",
      closing_time: "16:00",
      purposes: ["General OPD", "Emergency Follow-up", "Lab Reports", "Pharmacy"],
      is_active: true
    },
    {
      id: "branch-private-hyd-1",
      name: "Apollo Health Desk",
      location: "Jubilee Hills, Hyderabad",
      city: "Hyderabad",
      category: "healthcare",
      section: "Healthcare & Medical Services",
      type: "healthcare",
      category_prefix: "MED",
      total_counters: 6,
      active_counters: 4,
      avg_service_time: 10,
      opening_time: "09:00",
      closing_time: "20:00",
      purposes: ["Doctor Consultation", "Billing", "Diagnostics", "Insurance Help"],
      is_active: true
    },
    {
      id: "branch-specialty-hyd-1",
      name: "Care Cardiology Center",
      location: "Banjara Hills, Hyderabad",
      city: "Hyderabad",
      category: "healthcare",
      section: "Healthcare & Medical Services",
      type: "healthcare",
      category_prefix: "MED",
      total_counters: 4,
      active_counters: 3,
      avg_service_time: 12,
      opening_time: "10:00",
      closing_time: "18:00",
      purposes: ["Cardiology Review", "ECG", "Reports", "Follow-up"],
      is_active: true
    },
    {
      id: "branch-gov-war-1",
      name: "MGM Hospital",
      location: "Kothawada, Warangal",
      city: "Warangal",
      category: "healthcare",
      section: "Healthcare & Medical Services",
      type: "healthcare",
      category_prefix: "MED",
      total_counters: 7,
      active_counters: 4,
      avg_service_time: 9,
      opening_time: "08:30",
      closing_time: "17:00",
      purposes: ["General OPD", "Orthopedic OPD", "Lab Reports", "Medicine Counter"],
      is_active: true
    },
    {
      id: "branch-private-niz-1",
      name: "Nizamabad City Hospital",
      location: "Vinayak Nagar, Nizamabad",
      city: "Nizamabad",
      category: "healthcare",
      section: "Healthcare & Medical Services",
      type: "healthcare",
      category_prefix: "MED",
      total_counters: 5,
      active_counters: 3,
      avg_service_time: 11,
      opening_time: "09:00",
      closing_time: "19:00",
      purposes: ["Consultation", "Pharmacy", "Billing", "Reports"],
      is_active: true
    },
    {
      id: "branch-specialty-kar-1",
      name: "Karimnagar Eye Institute",
      location: "Mukrampura, Karimnagar",
      city: "Karimnagar",
      category: "healthcare",
      section: "Healthcare & Medical Services",
      type: "healthcare",
      category_prefix: "MED",
      total_counters: 4,
      active_counters: 2,
      avg_service_time: 14,
      opening_time: "09:30",
      closing_time: "18:30",
      purposes: ["Eye Checkup", "Optical Billing", "Surgery Review", "Reports"],
      is_active: true
    }
  ]);

  function readJson(key, fallback) {
    try {
      var value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
  }

  function pad(value, size) {
    return String(value).padStart(size || 3, "0");
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function todayKey(dateValue) {
    return new Date(dateValue || Date.now()).toISOString().slice(0, 10);
  }

  function isToday(dateValue) {
    return todayKey(dateValue) === todayKey();
  }

  function minutesFromTime(value, fallback) {
    var parts = String(value || "").split(":");
    var hours = Number(parts[0]);
    var minutes = Number(parts[1]);

    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
      return fallback;
    }

    return hours * 60 + minutes;
  }

  function timeFromMinutes(value) {
    return pad(Math.floor(value / 60), 2) + ":" + pad(value % 60, 2);
  }

  function publicUser(user) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      role: user.role || "user"
    };
  }

  function loadUsers() {
    var stored = readJson(USERS_KEY, []);
    var users = demoUsers.map(function (user) {
      return Object.assign({}, user);
    });

    stored.forEach(function (storedUser) {
      var email = normalizeEmail(storedUser.email);
      var existing = users.find(function (user) {
        return normalizeEmail(user.email) === email;
      });

      if (existing) {
        Object.assign(existing, storedUser, {
          password: storedUser.password || existing.password,
          role: storedUser.role || existing.role
        });
      } else {
        users.push(storedUser);
      }
    });

    writeJson(USERS_KEY, users);
    return users;
  }

  function loadBranches() {
    var branches = readJson(BRANCHES_KEY, null);
    var storedVersion = Number(localStorage.getItem(DATA_VERSION_KEY) || 0);

    if (!Array.isArray(branches) || branches.length === 0) {
      branches = defaultBranches.map(function (branch) {
        return Object.assign({}, branch);
      });
    } else if (storedVersion < DATA_VERSION) {
      defaultBranches.forEach(function (defaultBranch) {
        var index = branches.findIndex(function (branch) {
          return branch.id === defaultBranch.id;
        });

        if (index === -1) {
          branches.push(Object.assign({}, defaultBranch));
        } else if (defaultBranch.id.indexOf("branch-section-") === 0) {
          branches[index] = Object.assign({}, defaultBranch, branches[index]);
        } else {
          branches[index] = Object.assign({}, branches[index], {
            category: defaultBranch.category,
            section: defaultBranch.section,
            type: defaultBranch.type,
            category_prefix: defaultBranch.category_prefix
          });
        }
      });
    }

    writeJson(BRANCHES_KEY, branches);
    localStorage.setItem(DATA_VERSION_KEY, String(DATA_VERSION));
    return branches;
  }

  function saveBranches(branches) {
    writeJson(BRANCHES_KEY, branches);
  }

  function loadTokens() {
    var tokens = readJson(TOKENS_KEY, null);

    if (!Array.isArray(tokens)) {
      tokens = seedTokens();
      writeJson(TOKENS_KEY, tokens);
    }

    return tokens;
  }

  function saveTokens(tokens) {
    writeJson(TOKENS_KEY, tokens);
  }

  function createTokenValue(user) {
    var token = [
      "sqms-local",
      user.role || "user",
      Date.now(),
      Math.random().toString(36).slice(2)
    ].join("-");
    var sessions = readJson(SESSIONS_KEY, {});
    sessions[token] = normalizeEmail(user.email);
    writeJson(SESSIONS_KEY, sessions);
    return token;
  }

  function currentUser(requestHeaders) {
    var authHeader = (requestHeaders && requestHeaders.authorization) || "";
    var token = authHeader.replace(/^Bearer\s+/i, "");
    var sessions = readJson(SESSIONS_KEY, {});
    var sessionEmail = sessions[token];
    var users = loadUsers();
    var user = users.find(function (candidate) {
      return normalizeEmail(candidate.email) === sessionEmail;
    });

    if (user) {
      return user;
    }

    try {
      var storedUser = JSON.parse(localStorage.getItem("sqms_user") || "null");
      if (storedUser && storedUser.email) {
        return users.find(function (candidate) {
          return normalizeEmail(candidate.email) === normalizeEmail(storedUser.email);
        }) || storedUser;
      }
    } catch (error) {
      return null;
    }

    return null;
  }

  function prefixForBranch(branch) {
    if (branch.category_prefix) {
      return branch.category_prefix;
    }

    var type = String(branch.type || "").toLowerCase();
    var section = serviceSections.find(function (candidate) {
      return candidate.id === type;
    });

    if (section) return section.prefix;
    if (type === "bank") return "BNK";
    if (type === "government") return "GOV";
    if (type === "rto") return "RTO";
    if (type === "passport") return "PSP";
    if (type === "hotel") return "HTL";
    if (type === "hospital") return "HOS";
    return "GEN";
  }

  function categoryForBranch(data) {
    if (data.category) {
      return data.category;
    }

    if (serviceSections.some(function (section) {
      return section.id === data.type;
    })) {
      return data.type;
    }

    if (data.type === "bank") {
      return "banking";
    }

    if (data.type === "government") {
      return "government";
    }

    if (data.type === "hospital") {
      return "healthcare";
    }

    return "other";
  }

  function cityFromLocation(location) {
    var parts = String(location || "").split(",");
    var city = parts.length > 1 ? parts[parts.length - 1].trim() : "";
    return city || "Hyderabad";
  }

  function publicBranch(branch) {
    var tokens = readJson(TOKENS_KEY, []);
    var waiting = tokens.filter(function (token) {
      return token.branch_id === branch.id && token.status === "waiting";
    }).length;
    var serving = tokens.filter(function (token) {
      return token.branch_id === branch.id && token.status === "serving";
    }).length;

    return Object.assign({}, branch, {
      category: categoryForBranch(branch),
      section: sectionLabelForBranch(branch),
      category_prefix: prefixForBranch(branch),
      waiting_count: waiting,
      serving_count: serving,
      active_counters: Number(branch.active_counters) || 0,
      total_counters: Number(branch.total_counters) || 1,
      avg_service_time: Number(branch.avg_service_time) || 10,
      opening_time: branch.opening_time || "09:00",
      closing_time: branch.closing_time || "17:00"
    });
  }

  function normalizeBranch(data, existing) {
    var branch = Object.assign({}, existing || {}, data);
    branch.id = branch.id || "branch-" + Date.now();
    branch.name = String(branch.name || "New Branch").trim() || "New Branch";
    branch.location = String(branch.location || "Hyderabad").trim() || "Hyderabad";
    branch.city = branch.city || cityFromLocation(branch.location);
    branch.type = branch.type || "healthcare";
    branch.category = categoryForBranch(branch);
    branch.section = sectionLabelForBranch(branch);
    branch.category_prefix = prefixForBranch(branch);
    branch.total_counters = Number(branch.total_counters) || 1;
    branch.active_counters = Number(branch.active_counters) || 0;
    branch.avg_service_time = Number(branch.avg_service_time) || 10;
    branch.opening_time = branch.opening_time || "09:00";
    branch.closing_time = branch.closing_time || "17:00";
    branch.purposes = Array.isArray(branch.purposes) && branch.purposes.length
      ? branch.purposes
      : defaultPurposes(branch);
    branch.is_active = branch.is_active !== false;
    return branch;
  }

  function defaultPurposes(branch) {
    var type = String(branch.type || "").toLowerCase();
    var section = serviceSections.find(function (candidate) {
      return candidate.id === type || candidate.id === branch.category;
    });

    if (section) return section.purposes.slice();
    if (type === "bank") return ["Cash Deposit", "Cash Withdrawal", "Account Service", "Loan Enquiry"];
    if (type === "government") return ["Certificate Service", "Document Verification", "Application Status", "Public Grievance"];
    if (type === "rto") return ["License Service", "Vehicle Registration", "Fitness Certificate", "Permit Service"];
    if (type === "passport") return ["Document Check", "Biometric", "Police Verification", "Application Help"];
    return ["General OPD", "Doctor Consultation", "Lab Reports", "Billing"];
  }

  function sectionLabelForBranch(branch) {
    var category = categoryForBranch(branch);
    var section = serviceSections.find(function (candidate) {
      return candidate.id === category;
    });

    return section ? section.label : branch.section || "Other High-Traffic Queue Locations";
  }

  function seedTokens() {
    var now = Date.now();
    var seeds = [
      {
        branch_id: "branch-gov-hyd-1",
        user_id: "local-user",
        candidate_name: "Demo User",
        purpose: "General OPD",
        status: "waiting",
        display_number: 1,
        minutesAgo: 22
      },
      {
        branch_id: "branch-gov-hyd-1",
        user_id: "guest-001",
        candidate_name: "Ravi Kumar",
        purpose: "Lab Reports",
        status: "serving",
        display_number: 2,
        counter_id: 1,
        minutesAgo: 34
      },
      {
        branch_id: "branch-private-hyd-1",
        user_id: "guest-002",
        candidate_name: "Anita Rao",
        purpose: "Doctor Consultation",
        status: "waiting",
        display_number: 1,
        minutesAgo: 14
      },
      {
        branch_id: "branch-gov-war-1",
        user_id: "local-user",
        candidate_name: "Demo User",
        purpose: "Medicine Counter",
        status: "completed",
        display_number: 1,
        counter_id: 2,
        minutesAgo: 180
      }
    ];

    return seeds.map(function (seed, index) {
      var branch = loadBranches().find(function (candidate) {
        return candidate.id === seed.branch_id;
      }) || defaultBranches[0];
      var createdAt = new Date(now - seed.minutesAgo * 60000).toISOString();
      var prefix = prefixForBranch(branch);
      return {
        id: "token-seed-" + (index + 1),
        branch_id: seed.branch_id,
        user_id: seed.user_id,
        candidate_name: seed.candidate_name,
        purpose: seed.purpose,
        status: seed.status,
        display_number: seed.display_number,
        display_token: prefix + "-" + pad(seed.display_number),
        token_number: prefix + "-" + todayKey(createdAt).replace(/-/g, "") + "-" + pad(seed.display_number),
        qr_code: prefix + "-" + todayKey(createdAt).replace(/-/g, "") + "-" + pad(seed.display_number),
        category_prefix: prefix,
        counter_id: seed.counter_id || null,
        priority: "normal",
        created_at: createdAt,
        createdAt: createdAt,
        completed_at: seed.status === "completed" ? new Date(now - 120 * 60000).toISOString() : null,
        estimated_time: branch.avg_service_time || 10,
        position: 1
      };
    });
  }

  function enrichedToken(token) {
    var branch = loadBranches().find(function (candidate) {
      return candidate.id === token.branch_id;
    });
    var waitingTokens = loadTokens()
      .filter(function (candidate) {
        return candidate.branch_id === token.branch_id && candidate.status === "waiting";
      })
      .sort(sortOldestFirst);
    var position = waitingTokens.findIndex(function (candidate) {
      return candidate.id === token.id;
    }) + 1;
    var activeCounters = branch ? Number(branch.active_counters) || 1 : 1;
    var avgTime = branch ? Number(branch.avg_service_time) || 10 : 10;

    return Object.assign({}, token, {
      branch: branch ? publicBranch(branch) : null,
      category_prefix: token.category_prefix || (branch ? prefixForBranch(branch) : "GEN"),
      position: token.status === "waiting" ? Math.max(position, 1) : token.position || 0,
      estimated_time: token.status === "waiting" ? Math.ceil(Math.max(position, 1) * avgTime / activeCounters) : token.estimated_time || 0
    });
  }

  function sortOldestFirst(a, b) {
    return new Date(a.created_at || a.createdAt) - new Date(b.created_at || b.createdAt);
  }

  function sortNewestFirst(a, b) {
    return new Date(b.created_at || b.createdAt) - new Date(a.created_at || a.createdAt);
  }

  function slotsForBranch(branch) {
    var openMinutes = minutesFromTime(branch.opening_time, 9 * 60);
    var closeMinutes = minutesFromTime(branch.closing_time, 17 * 60);
    var capacity = Math.max((Number(branch.active_counters) || 1) * 3, 3);
    var tokens = loadTokens();
    var slots = [];

    for (var start = openMinutes; start + 30 <= closeMinutes; start += 30) {
      var value = timeFromMinutes(start) + " - " + timeFromMinutes(start + 30);
      var booked = tokens.filter(function (token) {
        return token.branch_id === branch.id &&
          token.slot_time === value &&
          (token.status === "waiting" || token.status === "serving") &&
          isToday(token.created_at || token.createdAt);
      }).length;

      slots.push({
        value: value,
        label: value,
        capacity: capacity,
        booked: booked,
        remaining: Math.max(capacity - booked, 0),
        available: booked < capacity
      });
    }

    return slots;
  }

  function ok(data, extra) {
    return jsonResponse(200, Object.assign({
      success: true,
      data: data
    }, extra || {}));
  }

  function jsonResponse(status, body) {
    return {
      status: status,
      statusText: status >= 200 && status < 300 ? "OK" : "Error",
      headers: {
        "content-type": "application/json"
      },
      body: body
    };
  }

  function parseBody(body) {
    if (!body) {
      return {};
    }

    if (typeof body === "string") {
      try {
        return JSON.parse(body);
      } catch (error) {
        return {};
      }
    }

    return body;
  }

  function isLocalApiUrl(url) {
    try {
      return new URL(url, window.location.origin).pathname.startsWith("/api/");
    } catch (error) {
      return false;
    }
  }

  function localApiResult(method, url, body, requestHeaders) {
    var parsedUrl;

    try {
      parsedUrl = new URL(url, window.location.origin);
    } catch (error) {
      return null;
    }

    if (!parsedUrl.pathname.startsWith("/api/")) {
      return null;
    }

    var path = parsedUrl.pathname;
    var data = parseBody(body);
    var users = loadUsers();
    var branches = loadBranches();
    var tokens = loadTokens();
    var user = currentUser(requestHeaders || {});

    if (method === "POST" && path === "/api/auth/login") {
      var email = normalizeEmail(data.email);
      var matchedUser = users.find(function (candidate) {
        return normalizeEmail(candidate.email) === email && candidate.password === data.password;
      });

      if (!matchedUser) {
        return jsonResponse(401, {
          success: false,
          message: "Invalid email or password."
        });
      }

      return ok({
        user: publicUser(matchedUser),
        token: createTokenValue(matchedUser)
      });
    }

    if (method === "POST" && path === "/api/auth/register") {
      var registerEmail = normalizeEmail(data.email);
      var exists = users.some(function (candidate) {
        return normalizeEmail(candidate.email) === registerEmail;
      });

      if (exists) {
        return jsonResponse(409, {
          success: false,
          message: "An account with this email already exists."
        });
      }

      var newUser = {
        id: "local-" + Date.now(),
        name: String(data.name || "User").trim() || "User",
        email: registerEmail,
        phone: String(data.phone || "").trim(),
        password: String(data.password || ""),
        role: "user"
      };

      users.push(newUser);
      writeJson(USERS_KEY, users);

      return ok({
        user: publicUser(newUser),
        token: createTokenValue(newUser)
      });
    }

    if (method === "GET" && path === "/api/auth/profile") {
      if (!user) {
        return jsonResponse(401, {
          success: false,
          message: "Session expired."
        });
      }

      return ok({
        user: publicUser(user)
      });
    }

    if (method === "GET" && path === "/api/branches/cities") {
      var cities = branches
        .filter(function (branch) {
          return branch.is_active !== false;
        })
        .map(function (branch) {
          return branch.city || cityFromLocation(branch.location);
        })
        .filter(function (city, index, list) {
          return city && list.indexOf(city) === index;
        });
      return ok(cities);
    }

    if (method === "GET" && path === "/api/branches") {
      var city = parsedUrl.searchParams.get("city");
      var category = parsedUrl.searchParams.get("category");
      var list = branches
        .filter(function (branch) {
          return branch.is_active !== false;
        })
        .map(publicBranch)
        .filter(function (branch) {
          return !city || branch.city === city;
        })
        .filter(function (branch) {
          return !category || branch.category === category;
        });
      return ok(list);
    }

    if (method === "POST" && path === "/api/branches") {
      var createdBranch = normalizeBranch(data);
      branches.push(createdBranch);
      saveBranches(branches);
      return jsonResponse(201, {
        success: true,
        data: publicBranch(createdBranch),
        message: "Branch created."
      });
    }

    var branchMatch = path.match(/^\/api\/branches\/([^/]+)$/);
    if (branchMatch) {
      var branchId = decodeURIComponent(branchMatch[1]);
      var branchIndex = branches.findIndex(function (branch) {
        return branch.id === branchId;
      });

      if (branchIndex === -1) {
        return jsonResponse(404, {
          success: false,
          message: "Branch not found."
        });
      }

      if (method === "GET") {
        return ok(publicBranch(branches[branchIndex]));
      }

      if (method === "PUT") {
        branches[branchIndex] = normalizeBranch(data, branches[branchIndex]);
        saveBranches(branches);
        return ok(publicBranch(branches[branchIndex]), {
          message: "Branch updated."
        });
      }

      if (method === "DELETE") {
        branches[branchIndex].is_active = false;
        branches[branchIndex].active_counters = 0;
        saveBranches(branches);
        return ok(publicBranch(branches[branchIndex]), {
          message: "Branch deactivated."
        });
      }
    }

    var purposeMatch = path.match(/^\/api\/queue\/purposes\/([^/]+)$/);
    if (method === "GET" && purposeMatch) {
      var purposeBranch = branches.find(function (branch) {
        return branch.id === decodeURIComponent(purposeMatch[1]);
      });

      if (!purposeBranch) {
        return jsonResponse(404, {
          success: false,
          message: "Branch not found."
        });
      }

      return jsonResponse(200, {
        success: true,
        data: purposeBranch.purposes || defaultPurposes(purposeBranch),
        category_prefix: prefixForBranch(purposeBranch)
      });
    }

    var slotsMatch = path.match(/^\/api\/queue\/slots\/([^/]+)$/);
    if (method === "GET" && slotsMatch) {
      var slotBranch = branches.find(function (branch) {
        return branch.id === decodeURIComponent(slotsMatch[1]);
      });

      if (!slotBranch) {
        return jsonResponse(404, {
          success: false,
          message: "Branch not found."
        });
      }

      return ok(slotsForBranch(slotBranch));
    }

    if (method === "POST" && path === "/api/queue/book") {
      if (!user) {
        return jsonResponse(401, {
          success: false,
          message: "Please login to book a token."
        });
      }

      var bookingBranch = branches.find(function (branch) {
        return branch.id === data.branch_id;
      });

      if (!bookingBranch || bookingBranch.is_active === false) {
        return jsonResponse(404, {
          success: false,
          message: "Branch not found."
        });
      }

      var activeBooking = tokens.find(function (token) {
        return token.branch_id === bookingBranch.id &&
          token.user_id === user.id &&
          (token.status === "waiting" || token.status === "serving");
      });

      if (activeBooking) {
        return jsonResponse(409, {
          success: false,
          message: "You already have an active token for this queue."
        });
      }

      var slotTime = String(data.slot_time || "").trim();
      var requestedSlot = slotsForBranch(bookingBranch).find(function (slot) {
        return slot.value === slotTime;
      });

      if (!slotTime || !requestedSlot) {
        return jsonResponse(400, {
          success: false,
          message: "Please choose an available time slot."
        });
      }

      if (!requestedSlot.available) {
        return jsonResponse(409, {
          success: false,
          message: "That time slot is full. Please choose another slot."
        });
      }

      var prefix = prefixForBranch(bookingBranch);
      var todayTokens = tokens.filter(function (token) {
        return token.branch_id === bookingBranch.id && isToday(token.created_at || token.createdAt);
      });
      var nextNumber = todayTokens.reduce(function (max, token) {
        return Math.max(max, Number(token.display_number) || 0);
      }, 0) + 1;
      var waitingAhead = tokens.filter(function (token) {
        return token.branch_id === bookingBranch.id && token.status === "waiting";
      }).length;
      var createdAt = nowIso();
      var tokenNumber = prefix + "-" + todayKey(createdAt).replace(/-/g, "") + "-" + pad(nextNumber);
      var newToken = {
        id: "token-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
        branch_id: bookingBranch.id,
        user_id: user.id,
        candidate_name: String(data.candidate_name || user.name || "Guest").trim() || "Guest",
        purpose: data.purpose || "General Service",
        slot_time: slotTime,
        status: "waiting",
        display_number: nextNumber,
        display_token: prefix + "-" + pad(nextNumber),
        token_number: tokenNumber,
        qr_code: tokenNumber,
        category_prefix: prefix,
        counter_id: null,
        priority: "normal",
        created_at: createdAt,
        createdAt: createdAt,
        completed_at: null,
        position: waitingAhead + 1,
        estimated_time: Math.ceil((waitingAhead + 1) * (Number(bookingBranch.avg_service_time) || 10) / (Number(bookingBranch.active_counters) || 1))
      };

      tokens.push(newToken);
      saveTokens(tokens);

      return jsonResponse(201, {
        success: true,
        message: "Token booked successfully.",
        data: enrichedToken(newToken)
      });
    }

    if (method === "GET" && path === "/api/queue/my-tokens") {
      if (!user) {
        return ok([]);
      }

      var myTokens = tokens
        .filter(function (token) {
          return token.user_id === user.id;
        })
        .map(enrichedToken)
        .sort(sortNewestFirst);
      return ok(myTokens);
    }

    var liveMatch = path.match(/^\/api\/queue\/live\/([^/]+)$/);
    if (method === "GET" && liveMatch) {
      var liveBranch = branches.find(function (branch) {
        return branch.id === decodeURIComponent(liveMatch[1]);
      });

      if (!liveBranch) {
        return jsonResponse(404, {
          success: false,
          message: "Branch not found."
        });
      }

      var waiting = tokens
        .filter(function (token) {
          return token.branch_id === liveBranch.id && token.status === "waiting";
        })
        .sort(sortOldestFirst)
        .map(enrichedToken);
      var serving = tokens
        .filter(function (token) {
          return token.branch_id === liveBranch.id && token.status === "serving";
        })
        .sort(sortOldestFirst)
        .map(enrichedToken);

      return ok({
        branch: publicBranch(liveBranch),
        waiting: waiting,
        serving: serving,
        waiting_count: waiting.length,
        serving_count: serving.length
      });
    }

    if (method === "POST" && path === "/api/queue/call-next") {
      var queueBranchId = data.branch_id;
      var nextToken = tokens
        .filter(function (token) {
          return token.branch_id === queueBranchId && token.status === "waiting";
        })
        .sort(sortOldestFirst)[0];

      if (!nextToken) {
        return ok(null, {
          message: "No waiting tokens in this branch."
        });
      }

      nextToken.status = "serving";
      nextToken.counter_id = Number(data.counter_id) || 1;
      nextToken.called_at = nowIso();
      saveTokens(tokens);

      return ok(enrichedToken(nextToken), {
        message: "Next token called successfully."
      });
    }

    var cancelMatch = path.match(/^\/api\/queue\/cancel\/([^/]+)$/);
    if (method === "PUT" && cancelMatch) {
      return updateTokenStatus(decodeURIComponent(cancelMatch[1]), "cancelled", "Token cancelled.");
    }

    var completeMatch = path.match(/^\/api\/queue\/complete\/([^/]+)$/);
    if (method === "PUT" && completeMatch) {
      return updateTokenStatus(decodeURIComponent(completeMatch[1]), "completed", "Token completed.");
    }

    var skipMatch = path.match(/^\/api\/queue\/skip\/([^/]+)$/);
    if (method === "PUT" && skipMatch) {
      return updateTokenStatus(decodeURIComponent(skipMatch[1]), "skipped", "Token skipped.");
    }

    var qrMatch = path.match(/^\/api\/queue\/qr\/([^/]+)$/);
    if (method === "GET" && qrMatch) {
      var qrValue = decodeURIComponent(qrMatch[1]);
      var qrToken = tokens.find(function (token) {
        return token.qr_code === qrValue || token.token_number === qrValue || token.id === qrValue;
      });
      return qrToken ? ok(enrichedToken(qrToken)) : jsonResponse(404, {
        success: false,
        message: "Token not found."
      });
    }

    if (method === "GET" && path === "/api/analytics/dashboard") {
      return ok(dashboardStats(users, tokens, branches));
    }

    if (method === "GET" && path === "/api/analytics/hourly") {
      return ok(hourlyStats(tokens));
    }

    if (method === "GET" && path === "/api/analytics/weekly") {
      return ok(weeklyStats(tokens));
    }

    if (method === "GET" && path === "/api/analytics/branches") {
      return ok(branchStats(tokens, branches));
    }

    if (method === "GET" && path === "/api/analytics/peak-hours") {
      return ok(peakHourStats(tokens));
    }

    return jsonResponse(404, {
      success: false,
      message: "Local API endpoint not found."
    });
  }

  function updateTokenStatus(tokenId, status, message) {
    var tokens = loadTokens();
    var token = tokens.find(function (candidate) {
      return candidate.id === tokenId;
    });

    if (!token) {
      return jsonResponse(404, {
        success: false,
        message: "Token not found."
      });
    }

    token.status = status;
    token.completed_at = status === "completed" || status === "skipped" || status === "cancelled" ? nowIso() : token.completed_at;
    token.counter_id = status === "waiting" ? null : token.counter_id;
    saveTokens(tokens);

    return ok(enrichedToken(token), {
      message: message
    });
  }

  function dashboardStats(users, tokens, branches) {
    var todaysTokens = tokens.filter(function (token) {
      return isToday(token.created_at || token.createdAt);
    });
    var waitingTokens = tokens.filter(function (token) {
      return token.status === "waiting";
    });
    var activeBranches = branches.filter(function (branch) {
      return branch.is_active !== false;
    });
    var avgWait = waitingTokens.length
      ? Math.round(waitingTokens.reduce(function (sum, token) {
        return sum + (enrichedToken(token).estimated_time || 0);
      }, 0) / waitingTokens.length)
      : Math.round(activeBranches.reduce(function (sum, branch) {
        return sum + (Number(branch.avg_service_time) || 0);
      }, 0) / Math.max(activeBranches.length, 1));

    return {
      total_users: users.length,
      today_tokens: todaysTokens.length,
      active_tokens: tokens.filter(function (token) {
        return token.status === "waiting" || token.status === "serving";
      }).length,
      completed_today: todaysTokens.filter(function (token) {
        return token.status === "completed";
      }).length,
      cancelled_today: todaysTokens.filter(function (token) {
        return token.status === "cancelled" || token.status === "skipped";
      }).length,
      avg_wait_time: avgWait
    };
  }

  function hourlyStats(tokens) {
    var hours = [];
    for (var hour = 8; hour <= 20; hour += 1) {
      var label = pad(hour, 2) + ":00";
      hours.push({
        hour: label,
        tokens: tokens.filter(function (token) {
          var created = new Date(token.created_at || token.createdAt);
          return isToday(created) && created.getHours() === hour;
        }).length
      });
    }
    return hours;
  }

  function weeklyStats(tokens) {
    var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var today = new Date();
    var days = [];

    for (var offset = 6; offset >= 0; offset -= 1) {
      var date = new Date(today);
      date.setDate(today.getDate() - offset);
      var key = todayKey(date);
      days.push({
        day: dayNames[date.getDay()],
        tokens: tokens.filter(function (token) {
          return todayKey(token.created_at || token.createdAt) === key;
        }).length
      });
    }

    return days;
  }

  function branchStats(tokens, branches) {
    return branches
      .filter(function (branch) {
        return branch.is_active !== false;
      })
      .map(function (branch) {
        var branchTokens = tokens.filter(function (token) {
          return token.branch_id === branch.id;
        });
        var todayBranchTokens = branchTokens.filter(function (token) {
          return isToday(token.created_at || token.createdAt);
        });
        return {
          branch_name: branch.name,
          branch_type: branch.type || branch.category || "hospital",
          waiting: branchTokens.filter(function (token) {
            return token.status === "waiting";
          }).length,
          serving: branchTokens.filter(function (token) {
            return token.status === "serving";
          }).length,
          completed_today: todayBranchTokens.filter(function (token) {
            return token.status === "completed";
          }).length
        };
      });
  }

  function peakHourStats(tokens) {
    return hourlyStats(tokens).map(function (item) {
      var avg = item.tokens;
      return {
        hour: item.hour,
        avg_tokens: avg,
        is_peak: avg >= 2
      };
    });
  }

  var nativeFetch = window.fetch;
  if (nativeFetch) {
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : input && input.url;
      var method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
      var headers = {};

      if (input && input.headers) {
        new Headers(input.headers).forEach(function (value, key) {
          headers[key.toLowerCase()] = value;
        });
      }

      if (init && init.headers) {
        new Headers(init.headers).forEach(function (value, key) {
          headers[key.toLowerCase()] = value;
        });
      }

      var result = isLocalApiUrl(url) ? localApiResult(method, url, init && init.body, headers) : null;
      if (result) {
        return Promise.resolve(
          new Response(JSON.stringify(result.body), {
            status: result.status,
            statusText: result.statusText,
            headers: result.headers
          })
        );
      }

      return nativeFetch.apply(this, arguments);
    };
  }

  var NativeXMLHttpRequest = window.XMLHttpRequest;
  if (!NativeXMLHttpRequest) {
    return;
  }

  function LocalApiXMLHttpRequest() {
    this._xhr = new NativeXMLHttpRequest();
    this._headers = {};
    this._listeners = {};
    this._isLocal = false;
    this._method = "GET";
    this._url = "";
    this._aborted = false;

    this.readyState = 0;
    this.status = 0;
    this.statusText = "";
    this.responseText = "";
    this.response = "";
    this.responseURL = "";
    this.timeout = 0;
    this.withCredentials = false;
    this.responseType = "";
    this.upload = this._xhr.upload;

    this.onreadystatechange = null;
    this.onload = null;
    this.onloadend = null;
    this.onerror = null;
    this.onabort = null;
    this.ontimeout = null;

    var self = this;
    ["readystatechange", "load", "loadend", "error", "abort", "timeout", "progress"].forEach(function (type) {
      self._xhr.addEventListener(type, function (event) {
        if (!self._isLocal) {
          self._copyFromNative();
          self._emit(type, event);
        }
      });
    });
  }

  LocalApiXMLHttpRequest.UNSENT = 0;
  LocalApiXMLHttpRequest.OPENED = 1;
  LocalApiXMLHttpRequest.HEADERS_RECEIVED = 2;
  LocalApiXMLHttpRequest.LOADING = 3;
  LocalApiXMLHttpRequest.DONE = 4;

  LocalApiXMLHttpRequest.prototype._copyFromNative = function () {
    this.readyState = this._xhr.readyState;
    this.status = this._xhr.status;
    this.statusText = this._xhr.statusText;
    this.responseURL = this._xhr.responseURL;

    try {
      this.responseText = this._xhr.responseText;
    } catch (error) {
      this.responseText = "";
    }

    try {
      this.response = this._xhr.response;
    } catch (error) {
      this.response = this.responseText;
    }
  };

  LocalApiXMLHttpRequest.prototype._emit = function (type, originalEvent) {
    var event = originalEvent || {
      type: type,
      target: this,
      currentTarget: this
    };
    var handler = this["on" + type];

    if (typeof handler === "function") {
      handler.call(this, event);
    }

    (this._listeners[type] || []).slice().forEach(function (listener) {
      listener.call(this, event);
    }, this);
  };

  LocalApiXMLHttpRequest.prototype.open = function (method, url, async, user, password) {
    this._method = String(method || "GET").toUpperCase();
    this._url = url;
    this._headers = {};
    this._aborted = false;
    this._isLocal = isLocalApiUrl(url);

    if (this._isLocal) {
      this.readyState = 1;
      this.responseURL = new URL(url, window.location.origin).href;
      this._emit("readystatechange");
      return;
    }

    this._xhr.open(method, url, async !== false, user, password);
    this._copyFromNative();
  };

  LocalApiXMLHttpRequest.prototype.setRequestHeader = function (name, value) {
    this._headers[String(name).toLowerCase()] = String(value);

    if (!this._isLocal) {
      this._xhr.setRequestHeader(name, value);
    }
  };

  LocalApiXMLHttpRequest.prototype.send = function (body) {
    var self = this;

    if (!this._isLocal) {
      this._xhr.timeout = this.timeout;
      this._xhr.withCredentials = this.withCredentials;

      if (this.responseType) {
        this._xhr.responseType = this.responseType;
      }

      this._xhr.send(body);
      return;
    }

    var result = localApiResult(this._method, this._url, body, this._headers);

    setTimeout(function () {
      if (self._aborted) {
        return;
      }

      self.status = result.status;
      self.statusText = result.statusText;
      self.responseText = JSON.stringify(result.body);
      self.response = self.responseType === "json" ? result.body : self.responseText;
      self.readyState = 4;
      self._emit("readystatechange");
      self._emit("load");
      self._emit("loadend");
    }, 0);
  };

  LocalApiXMLHttpRequest.prototype.abort = function () {
    if (!this._isLocal) {
      this._xhr.abort();
      return;
    }

    this._aborted = true;
    this.status = 0;
    this.readyState = 0;
    this._emit("abort");
    this._emit("loadend");
  };

  LocalApiXMLHttpRequest.prototype.addEventListener = function (type, listener) {
    this._listeners[type] = this._listeners[type] || [];
    this._listeners[type].push(listener);
  };

  LocalApiXMLHttpRequest.prototype.removeEventListener = function (type, listener) {
    var listeners = this._listeners[type] || [];
    this._listeners[type] = listeners.filter(function (candidate) {
      return candidate !== listener;
    });
  };

  LocalApiXMLHttpRequest.prototype.getAllResponseHeaders = function () {
    if (this._isLocal) {
      return "content-type: application/json\r\n";
    }

    return this._xhr.getAllResponseHeaders();
  };

  LocalApiXMLHttpRequest.prototype.getResponseHeader = function (name) {
    if (this._isLocal && String(name).toLowerCase() === "content-type") {
      return "application/json";
    }

    return this._xhr.getResponseHeader(name);
  };

  LocalApiXMLHttpRequest.prototype.overrideMimeType = function (mimeType) {
    if (!this._isLocal && this._xhr.overrideMimeType) {
      this._xhr.overrideMimeType(mimeType);
    }
  };

  window.XMLHttpRequest = LocalApiXMLHttpRequest;
})();
