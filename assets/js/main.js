(function () {
  "use strict";

  const KEYS = {
    seeded: "sherdil_seeded_v1",
    settings: "sherdil_settings",
    members: "sherdil_members",
    plans: "sherdil_plans",
    sports: "sherdil_sports_bookings",
    courts: "sherdil_court_bookings",
    swimming: "sherdil_swimming_bookings",
    restaurant: "sherdil_restaurant_orders",
    events: "sherdil_events",
    gallery: "sherdil_gallery",
    payments: "sherdil_payments"
  };

  const PLACEHOLDER = "assets/images/club-placeholder.svg";
  const FOOD_ITEMS = [
    { id: "food-1", name: "Club Sandwich", price: 280 },
    { id: "food-2", name: "Protein Bowl", price: 340 },
    { id: "food-3", name: "Fresh Lime Soda", price: 120 },
    { id: "food-4", name: "Grilled Paneer Wrap", price: 260 },
    { id: "food-5", name: "Pasta Alfredo", price: 390 },
    { id: "food-6", name: "Cold Coffee", price: 180 }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const defaultSettings = {
    clubName: "SHERDIL 1010 CLUB PVT. LTD.",
    phone: "+91 98765 10101",
    email: "info@sherdilclub.com",
    address: "1010 Club Avenue, Sports District, Mumbai",
    gst: "27AALCS1010F1Z5",
    logo: "",
    currency: "\u20B9",
    tax: 5,
    theme: "light",
    defaultDuration: "12 Months",
    adminName: "Sherdil Admin",
    adminEmail: "admin@sherdilclub.com",
    password: ""
  };

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    seedDemoData();
    applyTheme();
    initShell();

    const page = document.body.dataset.page;
    const pageMap = {
      login: initLogin,
      dashboard: initDashboard,
      members: initMembers,
      plans: initPlans,
      sports: initSports,
      court: initCourts,
      swimming: initSwimming,
      restaurant: initRestaurant,
      events: initEvents,
      gallery: initGallery,
      payments: initPayments,
      reports: initReports,
      settings: initSettings
    };

    if (pageMap[page]) pageMap[page]();
  }

  function seedDemoData() {
    if (localStorage.getItem(KEYS.seeded)) {
      ensureStores();
      return;
    }

    save(KEYS.settings, defaultSettings);
    save(KEYS.plans, defaultPlans());
    save(KEYS.members, defaultMembers());
    save(KEYS.sports, defaultSportsBookings());
    save(KEYS.courts, defaultCourtBookings());
    save(KEYS.swimming, defaultSwimmingBookings());
    save(KEYS.restaurant, defaultRestaurantOrders());
    save(KEYS.events, defaultEvents());
    save(KEYS.gallery, defaultGallery());
    save(KEYS.payments, defaultPayments());
    localStorage.setItem(KEYS.seeded, "true");
  }

  function ensureStores() {
    if (!localStorage.getItem(KEYS.settings)) save(KEYS.settings, defaultSettings);
    if (!localStorage.getItem(KEYS.plans)) save(KEYS.plans, defaultPlans());
    if (!localStorage.getItem(KEYS.members)) save(KEYS.members, defaultMembers());
    if (!localStorage.getItem(KEYS.sports)) save(KEYS.sports, defaultSportsBookings());
    if (!localStorage.getItem(KEYS.courts)) save(KEYS.courts, defaultCourtBookings());
    if (!localStorage.getItem(KEYS.swimming)) save(KEYS.swimming, defaultSwimmingBookings());
    if (!localStorage.getItem(KEYS.restaurant)) save(KEYS.restaurant, defaultRestaurantOrders());
    if (!localStorage.getItem(KEYS.events)) save(KEYS.events, defaultEvents());
    if (!localStorage.getItem(KEYS.gallery)) save(KEYS.gallery, defaultGallery());
    if (!localStorage.getItem(KEYS.payments)) save(KEYS.payments, defaultPayments());
  }

  function defaultPlans() {
    return [
      { id: "PLAN-101", name: "Monthly Membership", duration: "1 Month", price: 5000, benefits: ["Gym access", "Two sports bookings", "Pool access"], status: "Active" },
      { id: "PLAN-102", name: "Quarterly Membership", duration: "3 Months", price: 13500, benefits: ["Priority courts", "Fitness assessment", "Club events"], status: "Active" },
      { id: "PLAN-103", name: "Half-Yearly Membership", duration: "6 Months", price: 25000, benefits: ["Unlimited gym", "Swimming sessions", "Guest passes"], status: "Active" },
      { id: "PLAN-104", name: "Annual Membership", duration: "12 Months", price: 46000, benefits: ["All sports access", "Event discounts", "Restaurant privileges"], status: "Active" },
      { id: "PLAN-105", name: "Founding Membership", duration: "Lifetime", price: 175000, benefits: ["VIP lounge", "Dedicated concierge", "Tournament invites"], status: "Active" }
    ];
  }

  function defaultMembers() {
    return [
      { id: "MEM-1001", name: "Arjun Malhotra", phone: "9876510101", email: "arjun@example.com", plan: "Annual Membership", joinDate: daysOffset(-42), expiryDate: daysOffset(323), status: "Active", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80" },
      { id: "MEM-1002", name: "Kavya Sharma", phone: "9876510102", email: "kavya@example.com", plan: "Quarterly Membership", joinDate: daysOffset(-20), expiryDate: daysOffset(70), status: "Active", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80" },
      { id: "MEM-1003", name: "Rohan Kapoor", phone: "9876510103", email: "rohan@example.com", plan: "Monthly Membership", joinDate: daysOffset(-8), expiryDate: daysOffset(22), status: "Pending", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80" },
      { id: "MEM-1004", name: "Meera Iyer", phone: "9876510104", email: "meera@example.com", plan: "Founding Membership", joinDate: daysOffset(-180), expiryDate: daysOffset(1825), status: "Active", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80" },
      { id: "MEM-1005", name: "Kabir Sethi", phone: "9876510105", email: "kabir@example.com", plan: "Half-Yearly Membership", joinDate: daysOffset(-220), expiryDate: daysOffset(-38), status: "Expired", photo: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=500&q=80" }
    ];
  }

  function defaultSportsBookings() {
    return [
      { id: "SPB-1001", member: "Arjun Malhotra", sport: "Badminton", date: daysOffset(0), time: "07:00 AM - 08:00 AM", coach: "Coach Dev", status: "Confirmed" },
      { id: "SPB-1002", member: "Kavya Sharma", sport: "Gym", date: daysOffset(0), time: "06:00 PM - 07:00 PM", coach: "Coach Ria", status: "Pending" },
      { id: "SPB-1003", member: "Meera Iyer", sport: "Lawn Tennis", date: daysOffset(1), time: "08:00 AM - 09:00 AM", coach: "Coach Neil", status: "Confirmed" },
      { id: "SPB-1004", member: "Rohan Kapoor", sport: "Football", date: daysOffset(2), time: "05:00 PM - 06:00 PM", coach: "Coach Ayaan", status: "Completed" }
    ];
  }

  function defaultCourtBookings() {
    return [
      { id: "CRT-1001", member: "Arjun Malhotra", courtType: "Badminton Court", courtNumber: "B-01", date: daysOffset(0), time: "07:00 AM - 08:00 AM", duration: "1 hour", status: "Booked" },
      { id: "CRT-1002", member: "Kavya Sharma", courtType: "Tennis Court", courtNumber: "T-02", date: daysOffset(0), time: "06:00 PM - 07:30 PM", duration: "1.5 hours", status: "Reserved" },
      { id: "CRT-1003", member: "", courtType: "Basketball Court", courtNumber: "BB-01", date: daysOffset(0), time: "Open", duration: "-", status: "Available" },
      { id: "CRT-1004", member: "Maintenance Team", courtType: "Indoor Court", courtNumber: "I-03", date: daysOffset(0), time: "02:00 PM - 04:00 PM", duration: "2 hours", status: "Maintenance" }
    ];
  }

  function defaultSwimmingBookings() {
    return [
      { id: "SWM-1001", member: "Meera Iyer", type: "Fitness Swimming", date: daysOffset(0), time: "06:30 AM - 07:30 AM", instructor: "Nisha Rao", status: "Confirmed" },
      { id: "SWM-1002", member: "Rohan Kapoor", type: "Beginner Training", date: daysOffset(0), time: "05:00 PM - 06:00 PM", instructor: "Amit Sen", status: "Pending" },
      { id: "SWM-1003", member: "Kids Batch", type: "Kids Session", date: daysOffset(1), time: "04:00 PM - 05:00 PM", instructor: "Riya Shah", status: "Confirmed" }
    ];
  }

  function defaultRestaurantOrders() {
    return [
      { id: "ORD-1001", customer: "Arjun Malhotra", table: 4, items: [{ name: "Club Sandwich", quantity: 2, price: 280 }, { name: "Fresh Lime Soda", quantity: 2, price: 120 }], amount: 800, status: "Served", paymentStatus: "Paid", notes: "Serve at lounge", createdAt: new Date().toISOString() },
      { id: "ORD-1002", customer: "Kavya Sharma", table: 7, items: [{ name: "Protein Bowl", quantity: 1, price: 340 }, { name: "Cold Coffee", quantity: 1, price: 180 }], amount: 520, status: "Preparing", paymentStatus: "Pending", notes: "", createdAt: new Date().toISOString() }
    ];
  }

  function defaultEvents() {
    return [
      { id: "EVT-1001", title: "Sherdil Tennis League", date: daysOffset(3), time: "18:00", location: "Tennis Arena", description: "Members-only evening league with finals under lights.", image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80", status: "Upcoming" },
      { id: "EVT-1002", title: "Poolside Family Brunch", date: daysOffset(6), time: "11:00", location: "Pool Deck", description: "Premium brunch with live counters and kids activities.", image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80", status: "Upcoming" },
      { id: "EVT-1003", title: "Founders Night", date: daysOffset(-2), time: "20:00", location: "Club Lawn", description: "Annual celebration for founding members.", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80", status: "Completed" }
    ];
  }

  function defaultGallery() {
    return [
      { id: "GAL-1001", title: "Club House", category: "Club", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80", description: "Premium club entrance and lounge." },
      { id: "GAL-1002", title: "Evening Tennis", category: "Sports", image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=900&q=80", description: "Tennis court during evening practice." },
      { id: "GAL-1003", title: "Blue Pool", category: "Swimming", image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=900&q=80", description: "Competition-ready swimming pool." },
      { id: "GAL-1004", title: "Performance Gym", category: "Gym", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80", description: "Strength and conditioning zone." },
      { id: "GAL-1005", title: "Club Restaurant", category: "Restaurant", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80", description: "Fine dining restaurant seating." },
      { id: "GAL-1006", title: "Awards Evening", category: "Events", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80", description: "Member awards celebration." }
    ];
  }

  function defaultPayments() {
    return [
      { id: "PAY-1001", member: "Arjun Malhotra", type: "Membership Fee", amount: 46000, date: daysOffset(-10), method: "Card", status: "Paid" },
      { id: "PAY-1002", member: "Kavya Sharma", type: "Court Booking", amount: 900, date: daysOffset(0), method: "UPI", status: "Paid" },
      { id: "PAY-1003", member: "Rohan Kapoor", type: "Membership Fee", amount: 5000, date: daysOffset(-3), method: "Online", status: "Pending" },
      { id: "PAY-1004", member: "Meera Iyer", type: "Event Fee", amount: 2500, date: daysOffset(-1), method: "Cash", status: "Paid" }
    ];
  }

  function initShell() {
    const page = document.body.dataset.page;
    const active = $(`.sidebar-nav .nav-link[data-nav="${page}"]`);
    if (active) active.classList.add("active");

    const toggle = $("#sidebarToggle");
    const backdrop = $("#mobileBackdrop");
    if (toggle) toggle.addEventListener("click", () => document.body.classList.add("sidebar-open"));
    if (backdrop) backdrop.addEventListener("click", () => document.body.classList.remove("sidebar-open"));
    $$(".sidebar-nav .nav-link").forEach((link) => link.addEventListener("click", () => document.body.classList.remove("sidebar-open")));
  }

  function initLogin() {
    const form = $("#loginForm");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      localStorage.setItem("sherdil_logged_in", "true");
      window.location.href = "dashboard.html";
    });
  }

  function initDashboard() {
    const members = getMembers();
    const sports = getSports();
    const courts = getCourts();
    const swimming = getSwimming();
    const restaurant = getRestaurant();
    const payments = getPayments();
    const today = localDate();
    const todayBookings = sports.filter((item) => item.date === today).length + courts.filter((item) => item.date === today && item.status !== "Available").length + swimming.filter((item) => item.date === today).length;
    const monthRevenue = payments.filter((item) => item.status === "Paid" && isThisMonth(item.date)).reduce((sum, item) => sum + number(item.amount), 0);

    setText("metricMembers", members.length);
    setText("metricActiveMembers", members.filter((item) => item.status === "Active").length);
    setText("metricTodayBookings", todayBookings);
    setText("metricCourtReservations", courts.filter((item) => ["Reserved", "Booked"].includes(item.status)).length);
    setText("metricSwimming", swimming.length);
    setText("metricRestaurant", restaurant.length);
    setText("metricRevenue", money(monthRevenue));
    setText("metricPendingPayments", payments.filter((item) => item.status === "Pending").length);
    renderDashboardMembers(members);
    renderDashboardBookings([...sports.map((item) => ({ ...item, label: item.sport })), ...swimming.map((item) => ({ ...item, label: item.type }))]);
    renderMembershipOverview();
    renderSportsSummary();
    renderPaymentSummary();
    renderDashboardEvents();
  }

  function renderDashboardMembers(members) {
    const body = $("#dashboardMembersBody");
    if (!body) return;
    const rows = members.slice(0, 5);
    body.innerHTML = rows.length ? rows.map((member) => `
      <tr><td><div class="item-row"><img class="member-photo" src="${attr(member.photo || PLACEHOLDER)}" alt="${attr(member.name)}" data-fallback-image><div><strong>${html(member.name)}</strong><div class="muted">${html(member.email)}</div></div></div></td><td>${html(member.plan)}</td><td>${badge(member.status)}</td><td>${html(formatDate(member.expiryDate))}</td></tr>
    `).join("") : emptyRow(4, "No members", "Members will appear here.");
    imageFallbacks(body);
  }

  function renderDashboardBookings(bookings) {
    const container = $("#dashboardBookings");
    if (!container) return;
    const upcoming = bookings.filter((item) => item.date >= localDate()).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
    container.innerHTML = upcoming.length ? upcoming.map((item) => `
      <div class="booking-lane"><div><strong>${html(item.member)}</strong><div class="muted">${html(item.label)} | ${html(formatDate(item.date))} | ${html(item.time)}</div></div>${badge(item.status)}</div>
    `).join("") : emptyState("No upcoming bookings", "Fresh bookings will appear here.");
  }

  function renderMembershipOverview() {
    const container = $("#membershipOverview");
    if (!container) return;
    const members = getMembers();
    const counts = countBy(members, "plan");
    container.innerHTML = Object.entries(counts).map(([plan, count]) => progressRow(plan, count, members.length)).join("") || emptyState("No membership data", "Plans will show member distribution.");
  }

  function renderSportsSummary() {
    const container = $("#sportsSummary");
    if (!container) return;
    const sports = getSports();
    const counts = countBy(sports, "sport");
    container.innerHTML = Object.entries(counts).map(([sport, count]) => progressRow(sport, count, sports.length)).join("") || emptyState("No sports data", "Sports bookings will build this report.");
  }

  function renderPaymentSummary() {
    const container = $("#paymentSummary");
    if (!container) return;
    const payments = getPayments();
    const total = payments.reduce((sum, item) => sum + number(item.amount), 0);
    const paid = payments.filter((item) => item.status === "Paid").reduce((sum, item) => sum + number(item.amount), 0);
    const pending = payments.filter((item) => item.status === "Pending").reduce((sum, item) => sum + number(item.amount), 0);
    container.innerHTML = `
      <div class="booking-lane"><div><strong>Total Billed</strong><div class="muted">${payments.length} payments</div></div><strong>${html(money(total))}</strong></div>
      <div class="booking-lane"><div><strong>Paid</strong><div class="muted">Collected</div></div><strong>${html(money(paid))}</strong></div>
      <div class="booking-lane"><div><strong>Pending</strong><div class="muted">Receivable</div></div><strong>${html(money(pending))}</strong></div>
    `;
  }

  function renderDashboardEvents() {
    const container = $("#dashboardEvents");
    if (!container) return;
    const events = getEvents().filter((item) => item.status === "Upcoming").slice(0, 3);
    container.innerHTML = events.length ? events.map((event) => imageCard(event, "event")).join("") : emptyState("No upcoming events", "Add an event to show it here.");
    imageFallbacks(container);
  }

  function initMembers() {
    const modal = getModal("memberModal");
    $("#openMemberModal")?.addEventListener("click", () => {
      resetMemberForm();
      showModal(modal);
    });
    $("#memberForm")?.addEventListener("submit", saveMemberFromForm);
    ["memberSearch", "topSearch"].forEach((id) => $("#" + id)?.addEventListener("input", syncMemberSearch));
    $("#memberStatusFilter")?.addEventListener("change", renderMembers);
    $("#membersTableBody")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      if (button.dataset.action === "edit-member") editMember(button.dataset.id, modal);
      if (button.dataset.action === "delete-member") deleteItem(KEYS.members, button.dataset.id, renderMembers, "Member deleted.");
    });
    populatePlanSelect("memberPlan");
    renderMembers();
  }

  function syncMemberSearch(event) {
    const value = event.target.value;
    setValue("memberSearch", value);
    setValue("topSearch", value);
    renderMembers();
  }

  function resetMemberForm() {
    $("#memberForm")?.reset();
    populatePlanSelect("memberPlan");
    setText("memberModalTitle", "Add Member");
    setValue("memberEditId", "");
    setValue("memberJoin", localDate());
    setValue("memberExpiry", daysOffset(365));
    setValue("memberStatus", "Active");
  }

  function saveMemberFromForm(event) {
    event.preventDefault();
    const id = value("memberEditId") || nextId("MEM");
    const member = {
      id,
      name: value("memberName"),
      phone: value("memberPhone"),
      email: value("memberEmail"),
      plan: value("memberPlan"),
      joinDate: value("memberJoin"),
      expiryDate: value("memberExpiry"),
      status: value("memberStatus"),
      photo: value("memberPhoto") || PLACEHOLDER
    };
    upsert(KEYS.members, member);
    hideModal(getModal("memberModal"));
    renderMembers();
    toast("Member saved successfully.");
  }

  function editMember(id, modal) {
    const member = getMembers().find((item) => item.id === id);
    if (!member) return;
    populatePlanSelect("memberPlan");
    setText("memberModalTitle", `Edit ${member.name}`);
    setValue("memberEditId", member.id);
    setValue("memberName", member.name);
    setValue("memberPhone", member.phone);
    setValue("memberEmail", member.email);
    setValue("memberPlan", member.plan);
    setValue("memberJoin", member.joinDate);
    setValue("memberExpiry", member.expiryDate);
    setValue("memberStatus", member.status);
    setValue("memberPhoto", member.photo);
    showModal(modal);
  }

  function renderMembers() {
    const body = $("#membersTableBody");
    if (!body) return;
    const query = value("memberSearch").toLowerCase();
    const status = value("memberStatusFilter") || "All";
    const members = getMembers().filter((member) => {
      const text = `${member.id} ${member.name} ${member.phone} ${member.email} ${member.plan}`.toLowerCase();
      return text.includes(query) && (status === "All" || member.status === status);
    });
    body.innerHTML = members.length ? members.map((member) => `
      <tr><td><div class="item-row"><img class="member-photo" src="${attr(member.photo || PLACEHOLDER)}" alt="${attr(member.name)}" data-fallback-image><div><strong>${html(member.name)}</strong><div class="muted">${html(member.email)}</div></div></div></td><td>${html(member.id)}</td><td>${html(member.phone)}</td><td>${html(member.plan)}</td><td>${badge(member.status)}</td><td>${html(formatDate(member.joinDate))}</td><td>${html(formatDate(member.expiryDate))}</td><td><div class="d-flex gap-2"><button class="btn btn-sm btn-outline-gold" type="button" data-action="edit-member" data-id="${attr(member.id)}"><i class="bi bi-pencil-square"></i></button><button class="btn btn-sm btn-light" type="button" data-action="delete-member" data-id="${attr(member.id)}"><i class="bi bi-trash"></i></button></div></td></tr>
    `).join("") : emptyRow(8, "No members found", "Try a different search or add a new member.");
    imageFallbacks(body);
  }

  function initPlans() {
    const modal = getModal("planModal");
    $("#openPlanModal")?.addEventListener("click", () => {
      $("#planForm")?.reset();
      setText("planModalTitle", "Add Plan");
      setValue("planEditId", "");
      setValue("planStatus", "Active");
      showModal(modal);
    });
    $("#planForm")?.addEventListener("submit", savePlanFromForm);
    $("#topSearch")?.addEventListener("input", renderPlans);
    $("#plansGrid")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      if (button.dataset.action === "edit-plan") editPlan(button.dataset.id, modal);
      if (button.dataset.action === "delete-plan") deleteItem(KEYS.plans, button.dataset.id, renderPlans, "Plan deleted.");
    });
    renderPlans();
  }

  function savePlanFromForm(event) {
    event.preventDefault();
    const plan = { id: value("planEditId") || nextId("PLAN"), name: value("planName"), duration: value("planDuration"), price: number(value("planPrice")), benefits: lines(value("planBenefits")), status: value("planStatus") };
    upsert(KEYS.plans, plan);
    hideModal(getModal("planModal"));
    renderPlans();
    toast("Membership plan saved.");
  }

  function editPlan(id, modal) {
    const plan = getPlans().find((item) => item.id === id);
    if (!plan) return;
    setText("planModalTitle", `Edit ${plan.name}`);
    setValue("planEditId", plan.id);
    setValue("planName", plan.name);
    setValue("planDuration", plan.duration);
    setValue("planPrice", plan.price);
    setValue("planBenefits", plan.benefits.join("\n"));
    setValue("planStatus", plan.status);
    showModal(modal);
  }

  function renderPlans() {
    const grid = $("#plansGrid");
    if (!grid) return;
    const query = value("topSearch").toLowerCase();
    const plans = getPlans().filter((plan) => `${plan.name} ${plan.duration} ${plan.status}`.toLowerCase().includes(query));
    grid.innerHTML = plans.length ? plans.map((plan) => `
      <article class="data-card"><div class="d-flex justify-content-between align-items-start mb-3"><div><h3>${html(plan.name)}</h3><div class="muted">${html(plan.duration)}</div></div>${badge(plan.status)}</div><div class="price">${html(money(plan.price))}</div><ul class="benefit-list">${plan.benefits.map((benefit) => `<li>${html(benefit)}</li>`).join("")}</ul><div class="card-actions"><button class="btn btn-sm btn-outline-gold" type="button" data-action="edit-plan" data-id="${attr(plan.id)}"><i class="bi bi-pencil-square"></i></button><button class="btn btn-sm btn-light" type="button" data-action="delete-plan" data-id="${attr(plan.id)}"><i class="bi bi-trash"></i></button></div></article>
    `).join("") : emptyState("No plans found", "Add a membership plan to get started.");
  }

  function initSports() {
    const modal = getModal("sportsModal");
    $("#openSportsModal")?.addEventListener("click", () => {
      $("#sportsForm")?.reset();
      setText("sportsModalTitle", "Add Sports Booking");
      setValue("sportsEditId", "");
      setValue("sportsDate", localDate());
      setValue("sportsStatus", "Pending");
      showModal(modal);
    });
    $("#sportsForm")?.addEventListener("submit", saveSportsFromForm);
    ["sportsSearch", "topSearch"].forEach((id) => $("#" + id)?.addEventListener("input", syncSportsSearch));
    ["sportsStatusFilter", "sportsNameFilter"].forEach((id) => $("#" + id)?.addEventListener("change", renderSports));
    $("#sportsTableBody")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      if (button.dataset.action === "edit-sports") editSports(button.dataset.id, modal);
      if (button.dataset.action === "cancel-sports") setRecordStatus(KEYS.sports, button.dataset.id, "Cancelled", renderSports);
    });
    $("#sportsTableBody")?.addEventListener("change", (event) => {
      const select = event.target.closest("select[data-action='status-sports']");
      if (select) setRecordStatus(KEYS.sports, select.dataset.id, select.value, renderSports);
    });
    renderSports();
  }

  function syncSportsSearch(event) {
    const valueText = event.target.id === "topSearch" || event.target.id === "sportsSearch" ? event.target.value : value("sportsSearch");
    setValue("sportsSearch", valueText);
    setValue("topSearch", valueText);
    renderSports();
  }

  function saveSportsFromForm(event) {
    event.preventDefault();
    const booking = { id: value("sportsEditId") || nextId("SPB"), member: value("sportsMember"), sport: value("sportsName"), date: value("sportsDate"), time: value("sportsTime"), coach: value("sportsCoach"), status: value("sportsStatus") };
    upsert(KEYS.sports, booking);
    hideModal(getModal("sportsModal"));
    renderSports();
    toast("Sports booking saved.");
  }

  function editSports(id, modal) {
    const booking = getSports().find((item) => item.id === id);
    if (!booking) return;
    setText("sportsModalTitle", `Edit ${booking.id}`);
    setValue("sportsEditId", booking.id);
    setValue("sportsMember", booking.member);
    setValue("sportsName", booking.sport);
    setValue("sportsDate", booking.date);
    setValue("sportsTime", booking.time);
    setValue("sportsCoach", booking.coach);
    setValue("sportsStatus", booking.status);
    showModal(modal);
  }

  function renderSports() {
    const body = $("#sportsTableBody");
    if (!body) return;
    const query = value("sportsSearch").toLowerCase();
    const status = value("sportsStatusFilter") || "All";
    const sport = value("sportsNameFilter") || "All";
    const rows = getSports().filter((item) => `${item.id} ${item.member} ${item.sport} ${item.coach}`.toLowerCase().includes(query) && (status === "All" || item.status === status) && (sport === "All" || item.sport === sport));
    body.innerHTML = rows.length ? rows.map((item) => `
      <tr><td><strong>${html(item.id)}</strong></td><td>${html(item.member)}</td><td>${html(item.sport)}</td><td>${html(formatDate(item.date))}</td><td>${html(item.time)}</td><td>${html(item.coach)}</td><td><select class="form-select form-select-sm" data-action="status-sports" data-id="${attr(item.id)}">${["Pending", "Confirmed", "Completed", "Cancelled"].map((status) => `<option${status === item.status ? " selected" : ""}>${status}</option>`).join("")}</select></td><td><div class="d-flex gap-2"><button class="btn btn-sm btn-outline-gold" type="button" data-action="edit-sports" data-id="${attr(item.id)}"><i class="bi bi-pencil-square"></i></button><button class="btn btn-sm btn-light" type="button" data-action="cancel-sports" data-id="${attr(item.id)}"><i class="bi bi-x-circle"></i></button></div></td></tr>
    `).join("") : emptyRow(8, "No sports bookings found", "Add a booking to fill this table.");
  }

  function initCourts() {
    const modal = getModal("courtModal");
    $("#openCourtModal")?.addEventListener("click", () => {
      $("#courtForm")?.reset();
      setText("courtModalTitle", "Add Court Booking");
      setValue("courtEditId", "");
      setValue("courtDate", localDate());
      setValue("courtStatus", "Reserved");
      showModal(modal);
    });
    $("#courtForm")?.addEventListener("submit", saveCourtFromForm);
    $("#topSearch")?.addEventListener("input", renderCourts);
    document.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      if (button.dataset.action === "edit-court") editCourt(button.dataset.id, modal);
      if (button.dataset.action === "cancel-court") setRecordStatus(KEYS.courts, button.dataset.id, "Available", renderCourts);
    });
    renderCourts();
  }

  function saveCourtFromForm(event) {
    event.preventDefault();
    const court = { id: value("courtEditId") || nextId("CRT"), member: value("courtMember"), courtType: value("courtType"), courtNumber: value("courtNumber"), date: value("courtDate"), time: value("courtTime"), duration: value("courtDuration"), status: value("courtStatus") };
    upsert(KEYS.courts, court);
    hideModal(getModal("courtModal"));
    renderCourts();
    toast("Court booking saved.");
  }

  function editCourt(id, modal) {
    const court = getCourts().find((item) => item.id === id);
    if (!court) return;
    setText("courtModalTitle", `Edit ${court.courtNumber}`);
    setValue("courtEditId", court.id);
    setValue("courtMember", court.member);
    setValue("courtType", court.courtType);
    setValue("courtNumber", court.courtNumber);
    setValue("courtDate", court.date);
    setValue("courtTime", court.time);
    setValue("courtDuration", court.duration);
    setValue("courtStatus", court.status);
    showModal(modal);
  }

  function renderCourts() {
    const query = value("topSearch").toLowerCase();
    const courts = getCourts().filter((item) => `${item.member} ${item.courtType} ${item.courtNumber} ${item.status}`.toLowerCase().includes(query));
    const grid = $("#courtAvailability");
    const calendar = $("#courtCalendar");
    if (grid) grid.innerHTML = courts.length ? courts.map((court) => `
      <article class="data-card"><div class="d-flex justify-content-between align-items-start mb-3"><div><h3>${html(court.courtNumber)}</h3><div class="muted">${html(court.courtType)}</div></div>${badge(court.status)}</div><p class="mb-1"><strong>${html(court.member || "Open slot")}</strong></p><p class="muted mb-0">${html(formatDate(court.date))} | ${html(court.time)}</p><div class="card-actions"><button class="btn btn-sm btn-outline-gold" type="button" data-action="edit-court" data-id="${attr(court.id)}"><i class="bi bi-pencil-square"></i></button><button class="btn btn-sm btn-light" type="button" data-action="cancel-court" data-id="${attr(court.id)}"><i class="bi bi-x-circle"></i></button></div></article>
    `).join("") : emptyState("No courts found", "Add a court booking to continue.");
    if (calendar) calendar.innerHTML = courts.length ? courts.map((court) => `<div class="booking-lane"><div><strong>${html(court.courtNumber)} - ${html(court.courtType)}</strong><div class="muted">${html(court.duration)} | ${html(court.member || "Open")}</div></div>${badge(court.status)}</div>`).join("") : emptyState("No calendar items", "Court bookings will appear here.");
  }

  function initSwimming() {
    const modal = getModal("swimmingModal");
    $("#openSwimmingModal")?.addEventListener("click", () => {
      $("#swimmingForm")?.reset();
      setText("swimmingModalTitle", "Add Swimming Session");
      setValue("swimmingEditId", "");
      setValue("swimmingDate", localDate());
      setValue("swimmingStatus", "Pending");
      showModal(modal);
    });
    $("#swimmingForm")?.addEventListener("submit", saveSwimmingFromForm);
    $("#topSearch")?.addEventListener("input", renderSwimming);
    $("#swimmingGrid")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      if (button.dataset.action === "edit-swimming") editSwimming(button.dataset.id, modal);
      if (button.dataset.action === "cancel-swimming") setRecordStatus(KEYS.swimming, button.dataset.id, "Cancelled", renderSwimming);
    });
    renderSwimming();
  }

  function saveSwimmingFromForm(event) {
    event.preventDefault();
    const session = { id: value("swimmingEditId") || nextId("SWM"), member: value("swimmingMember"), type: value("swimmingType"), date: value("swimmingDate"), time: value("swimmingTime"), instructor: value("swimmingInstructor"), status: value("swimmingStatus") };
    upsert(KEYS.swimming, session);
    hideModal(getModal("swimmingModal"));
    renderSwimming();
    toast("Swimming session saved.");
  }

  function editSwimming(id, modal) {
    const session = getSwimming().find((item) => item.id === id);
    if (!session) return;
    setText("swimmingModalTitle", `Edit ${session.id}`);
    setValue("swimmingEditId", session.id);
    setValue("swimmingMember", session.member);
    setValue("swimmingType", session.type);
    setValue("swimmingDate", session.date);
    setValue("swimmingTime", session.time);
    setValue("swimmingInstructor", session.instructor);
    setValue("swimmingStatus", session.status);
    showModal(modal);
  }

  function renderSwimming() {
    const query = value("topSearch").toLowerCase();
    const sessions = getSwimming().filter((item) => `${item.member} ${item.type} ${item.instructor} ${item.status}`.toLowerCase().includes(query));
    const grid = $("#swimmingGrid");
    const schedule = $("#poolSchedule");
    if (grid) grid.innerHTML = sessions.length ? sessions.map((session) => `
      <article class="data-card"><div class="d-flex justify-content-between align-items-start mb-3"><div><h3>${html(session.member)}</h3><div class="muted">${html(session.type)}</div></div>${badge(session.status)}</div><p class="mb-1"><i class="bi bi-calendar me-2"></i>${html(formatDate(session.date))} | ${html(session.time)}</p><p class="muted mb-0"><i class="bi bi-person-badge me-2"></i>${html(session.instructor)}</p><div class="card-actions"><button class="btn btn-sm btn-outline-gold" type="button" data-action="edit-swimming" data-id="${attr(session.id)}"><i class="bi bi-pencil-square"></i></button><button class="btn btn-sm btn-light" type="button" data-action="cancel-swimming" data-id="${attr(session.id)}"><i class="bi bi-x-circle"></i></button></div></article>
    `).join("") : emptyState("No swimming sessions", "Add a swimming session to begin.");
    if (schedule) schedule.innerHTML = sessions.slice(0, 6).map((session) => `<div class="schedule-row"><div><strong>${html(session.time)}</strong><div class="muted">${html(session.type)}</div></div>${badge(session.status)}</div>`).join("") || emptyState("No pool schedule", "Sessions will appear here.");
  }

  function initRestaurant() {
    const modal = getModal("restaurantModal");
    let items = [];
    const renderSelected = () => {
      const list = $("#restaurantItemsList");
      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      setText("restaurantTotal", money(total));
      if (!list) return;
      list.innerHTML = items.length ? items.map((item) => `<div class="order-item-row"><div><strong>${html(item.name)}</strong><div class="muted">${html(money(item.price))} each</div></div><span>x${html(item.quantity)}</span><button class="btn btn-sm btn-light" type="button" data-remove-food="${attr(item.name)}"><i class="bi bi-x-lg"></i></button></div>`).join("") : emptyState("No food items", "Add food items to calculate total.");
    };

    $("#openRestaurantModal")?.addEventListener("click", () => {
      $("#restaurantForm")?.reset();
      items = [];
      populateFoodSelect();
      renderSelected();
      showModal(modal);
    });
    $("#addRestaurantItem")?.addEventListener("click", () => {
      const food = FOOD_ITEMS.find((item) => item.id === value("restaurantFood"));
      if (!food) return;
      const qty = Math.max(1, parseInt(value("restaurantQty"), 10) || 1);
      const found = items.find((item) => item.name === food.name);
      if (found) found.quantity += qty;
      else items.push({ name: food.name, price: food.price, quantity: qty });
      renderSelected();
    });
    $("#restaurantItemsList")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove-food]");
      if (!button) return;
      items = items.filter((item) => item.name !== button.dataset.removeFood);
      renderSelected();
    });
    $("#restaurantForm")?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!items.length) {
        toast("Add at least one food item.", "danger");
        return;
      }
      const order = { id: nextId("ORD"), customer: value("restaurantCustomer"), table: number(value("restaurantTable")), items, amount: items.reduce((sum, item) => sum + item.price * item.quantity, 0), status: "New Order", paymentStatus: value("restaurantPayment"), notes: value("restaurantNotes"), createdAt: new Date().toISOString() };
      save(KEYS.restaurant, [order, ...getRestaurant()]);
      hideModal(modal);
      renderRestaurant();
      toast("Restaurant order saved.");
    });
    $("#restaurantTableBody")?.addEventListener("change", (event) => {
      const select = event.target.closest("select[data-field]");
      if (!select) return;
      updateField(KEYS.restaurant, select.dataset.id, select.dataset.field, select.value);
      renderRestaurant();
      toast("Order updated.");
    });
    $("#restaurantTableBody")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action='cancel-order']");
      if (!button) return;
      setRecordStatus(KEYS.restaurant, button.dataset.id, "Cancelled", renderRestaurant);
    });
    $("#topSearch")?.addEventListener("input", renderRestaurant);
    populateFoodSelect();
    renderSelected();
    renderRestaurant();
  }

  function renderRestaurant() {
    const body = $("#restaurantTableBody");
    if (!body) return;
    const query = value("topSearch").toLowerCase();
    const orders = getRestaurant().filter((order) => `${order.id} ${order.customer} ${order.table} ${order.status} ${order.paymentStatus}`.toLowerCase().includes(query));
    body.innerHTML = orders.length ? orders.map((order) => `
      <tr><td><strong>${html(order.id)}</strong></td><td>${html(order.customer)}</td><td>Table ${html(order.table)}</td><td>${html(order.items.map((item) => `${item.name} x${item.quantity}`).join(", "))}</td><td>${html(money(order.amount))}</td><td><select class="form-select form-select-sm" data-id="${attr(order.id)}" data-field="status">${["New Order", "Preparing", "Ready", "Served", "Cancelled"].map((status) => `<option${status === order.status ? " selected" : ""}>${status}</option>`).join("")}</select></td><td><select class="form-select form-select-sm" data-id="${attr(order.id)}" data-field="paymentStatus">${["Pending", "Paid", "Partial"].map((status) => `<option${status === order.paymentStatus ? " selected" : ""}>${status}</option>`).join("")}</select></td><td><button class="btn btn-sm btn-light" type="button" data-action="cancel-order" data-id="${attr(order.id)}"><i class="bi bi-x-circle"></i></button></td></tr>
    `).join("") : emptyRow(8, "No restaurant orders", "Create a new order to start dining service.");
  }

  function initEvents() {
    const modal = getModal("eventModal");
    $("#openEventModal")?.addEventListener("click", () => {
      $("#eventForm")?.reset();
      setText("eventModalTitle", "Add Event");
      setValue("eventEditId", "");
      setValue("eventDate", localDate());
      setValue("eventStatus", "Upcoming");
      showModal(modal);
    });
    $("#eventForm")?.addEventListener("submit", saveEventFromForm);
    $("#topSearch")?.addEventListener("input", renderEvents);
    $("#eventsGrid")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      if (button.dataset.action === "edit-event") editEvent(button.dataset.id, modal);
      if (button.dataset.action === "delete-event") deleteItem(KEYS.events, button.dataset.id, renderEvents, "Event deleted.");
    });
    renderEvents();
  }

  function saveEventFromForm(event) {
    event.preventDefault();
    const record = { id: value("eventEditId") || nextId("EVT"), title: value("eventTitle"), date: value("eventDate"), time: value("eventTime"), location: value("eventLocation"), description: value("eventDescription"), image: value("eventImage") || PLACEHOLDER, status: value("eventStatus") };
    upsert(KEYS.events, record);
    hideModal(getModal("eventModal"));
    renderEvents();
    toast("Event saved.");
  }

  function editEvent(id, modal) {
    const event = getEvents().find((item) => item.id === id);
    if (!event) return;
    setText("eventModalTitle", `Edit ${event.title}`);
    setValue("eventEditId", event.id);
    setValue("eventTitle", event.title);
    setValue("eventDate", event.date);
    setValue("eventTime", event.time);
    setValue("eventLocation", event.location);
    setValue("eventDescription", event.description);
    setValue("eventImage", event.image);
    setValue("eventStatus", event.status);
    showModal(modal);
  }

  function renderEvents() {
    const grid = $("#eventsGrid");
    const list = $("#upcomingEventsList");
    const query = value("topSearch").toLowerCase();
    const events = getEvents().filter((event) => `${event.title} ${event.location} ${event.status}`.toLowerCase().includes(query));
    if (grid) {
      grid.innerHTML = events.length ? events.map((event) => imageCard(event, "event", true)).join("") : emptyState("No events found", "Add a club event.");
      imageFallbacks(grid);
    }
    if (list) list.innerHTML = getEvents().filter((event) => event.status === "Upcoming").slice(0, 5).map((event) => `<div class="booking-lane"><div><strong>${html(event.title)}</strong><div class="muted">${html(formatDate(event.date))} | ${html(event.location)}</div></div>${badge(event.status)}</div>`).join("") || emptyState("No upcoming events", "Upcoming events will appear here.");
  }

  function initGallery() {
    const modal = getModal("galleryModal");
    let activeFilter = "All";
    $("#openGalleryModal")?.addEventListener("click", () => {
      $("#galleryForm")?.reset();
      setText("galleryModalTitle", "Add Gallery Image");
      setValue("galleryEditId", "");
      showModal(modal);
    });
    $("#galleryForm")?.addEventListener("submit", saveGalleryFromForm);
    $("#gallerySearch")?.addEventListener("input", () => renderGallery(activeFilter));
    $("#topSearch")?.addEventListener("input", () => {
      setValue("gallerySearch", value("topSearch"));
      renderGallery(activeFilter);
    });
    $$("[data-gallery-filter]").forEach((button) => button.addEventListener("click", () => {
      activeFilter = button.dataset.galleryFilter;
      $$("[data-gallery-filter]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderGallery(activeFilter);
    }));
    $("#galleryGrid")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      if (button.dataset.action === "edit-gallery") editGallery(button.dataset.id, modal);
      if (button.dataset.action === "delete-gallery") deleteItem(KEYS.gallery, button.dataset.id, () => renderGallery(activeFilter), "Gallery image deleted.");
    });
    renderGallery(activeFilter);
  }

  function saveGalleryFromForm(event) {
    event.preventDefault();
    const item = { id: value("galleryEditId") || nextId("GAL"), title: value("galleryTitle"), category: value("galleryCategory"), image: value("galleryImage") || PLACEHOLDER, description: value("galleryDescription") };
    upsert(KEYS.gallery, item);
    hideModal(getModal("galleryModal"));
    renderGallery(getActiveGalleryFilter());
    toast("Gallery image saved.");
  }

  function editGallery(id, modal) {
    const item = getGallery().find((record) => record.id === id);
    if (!item) return;
    setText("galleryModalTitle", `Edit ${item.title}`);
    setValue("galleryEditId", item.id);
    setValue("galleryTitle", item.title);
    setValue("galleryCategory", item.category);
    setValue("galleryImage", item.image);
    setValue("galleryDescription", item.description);
    showModal(modal);
  }

  function renderGallery(filter = "All") {
    const grid = $("#galleryGrid");
    if (!grid) return;
    const query = value("gallerySearch").toLowerCase();
    const items = getGallery().filter((item) => (filter === "All" || item.category === filter) && `${item.title} ${item.category} ${item.description}`.toLowerCase().includes(query));
    grid.innerHTML = items.length ? items.map((item) => imageCard(item, "gallery", true)).join("") : emptyState("No gallery items", "Add a gallery image or choose another category.");
    imageFallbacks(grid);
  }

  function getActiveGalleryFilter() {
    return $("[data-gallery-filter].active")?.dataset.galleryFilter || "All";
  }

  function initPayments() {
    const modal = getModal("paymentModal");
    $("#openPaymentModal")?.addEventListener("click", () => {
      $("#paymentForm")?.reset();
      setValue("paymentDate", localDate());
      setValue("paymentStatus", "Paid");
      showModal(modal);
    });
    $("#paymentForm")?.addEventListener("submit", savePaymentFromForm);
    $("#paymentsTableBody")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action='receipt']");
      if (!button) return;
      renderReceipt(button.dataset.id);
    });
    $("#printReceipt")?.addEventListener("click", () => {
      window.print();
      toast("Receipt sent to print.");
    });
    $("#topSearch")?.addEventListener("input", renderPayments);
    renderPayments();
    const first = getPayments()[0];
    if (first) renderReceipt(first.id);
  }

  function savePaymentFromForm(event) {
    event.preventDefault();
    const payment = { id: nextId("PAY"), member: value("paymentMember"), type: value("paymentType"), amount: number(value("paymentAmount")), date: value("paymentDate"), method: value("paymentMethod"), status: value("paymentStatus") };
    save(KEYS.payments, [payment, ...getPayments()]);
    hideModal(getModal("paymentModal"));
    renderPayments();
    renderReceipt(payment.id);
    toast("Payment saved.");
  }

  function renderPayments() {
    const body = $("#paymentsTableBody");
    if (!body) return;
    const query = value("topSearch").toLowerCase();
    const payments = getPayments().filter((item) => `${item.id} ${item.member} ${item.type} ${item.method} ${item.status}`.toLowerCase().includes(query));
    body.innerHTML = payments.length ? payments.map((item) => `<tr><td><strong>${html(item.id)}</strong></td><td>${html(item.member)}</td><td>${html(item.type)}</td><td>${html(money(item.amount))}</td><td>${badge(item.status)}</td><td><button class="btn btn-sm btn-outline-gold" type="button" data-action="receipt" data-id="${attr(item.id)}"><i class="bi bi-receipt me-1"></i>Receipt</button></td></tr>`).join("") : emptyRow(6, "No payments found", "Saved payments will appear here.");
  }

  function renderReceipt(id) {
    const settings = getSettings();
    const payment = getPayments().find((item) => item.id === id);
    setText("receiptClubName", settings.clubName);
    setText("receiptClubAddress", settings.address);
    if (!payment) {
      setText("receiptDetails", "");
      setText("receiptAmount", money(0));
      return;
    }
    const details = $("#receiptDetails");
    if (details) details.innerHTML = `<div class="booking-lane"><span>Receipt No.</span><strong>${html(payment.id)}</strong></div><div class="booking-lane"><span>Member</span><strong>${html(payment.member)}</strong></div><div class="booking-lane"><span>Type</span><strong>${html(payment.type)}</strong></div><div class="booking-lane"><span>Date</span><strong>${html(formatDate(payment.date))}</strong></div><div class="booking-lane"><span>Method</span><strong>${html(payment.method)}</strong></div><div class="booking-lane"><span>Status</span>${badge(payment.status)}</div>`;
    setText("receiptAmount", money(payment.amount));
  }

  function initReports() {
    const today = localDate();
    setValue("reportEnd", today);
    setValue("reportStart", daysOffset(-30));
    $("#applyReportFilter")?.addEventListener("click", renderReports);
    $("#exportReport")?.addEventListener("click", () => toast("Export design generated for frontend demo.", "info"));
    renderReports();
  }

  function renderReports() {
    const payments = filterByDate(getPayments(), "date");
    const members = getMembers();
    const sports = filterByDate(getSports(), "date");
    const courts = filterByDate(getCourts(), "date");
    const swimming = filterByDate(getSwimming(), "date");
    const restaurant = getRestaurant();
    const restaurantSales = restaurant.filter((item) => item.paymentStatus === "Paid").reduce((sum, item) => sum + number(item.amount), 0);
    const totalRevenue = payments.filter((item) => item.status === "Paid").reduce((sum, item) => sum + number(item.amount), 0) + restaurantSales;
    const pendingAmount = payments.filter((item) => item.status === "Pending").reduce((sum, item) => sum + number(item.amount), 0);

    setText("reportRevenue", money(totalRevenue));
    setText("reportMembers", members.length);
    setText("reportActiveMembers", members.filter((item) => item.status === "Active").length);
    setText("reportBookings", sports.length + courts.length + swimming.length);
    setText("reportRestaurantSales", money(restaurantSales));
    setText("reportPendingPayments", money(pendingAmount));

    setReportRows("revenueReport", [["Payments", payments.length, totalRevenue], ["Restaurant", restaurant.length, restaurantSales], ["Pending", payments.filter((item) => item.status === "Pending").length, pendingAmount]]);
    setReportRows("membershipReport", Object.entries(countBy(members, "status")).map(([label, count]) => [label, count, count]));
    setReportRows("sportsReport", Object.entries(countBy(sports, "sport")).map(([label, count]) => [label, count, count]));
    setReportRows("courtReport", Object.entries(countBy(courts, "status")).map(([label, count]) => [label, count, count]));
    setReportRows("restaurantReport", Object.entries(countBy(restaurant, "status")).map(([label, count]) => [label, count, count]));
    setReportRows("paymentReport", Object.entries(countBy(payments, "status")).map(([label, count]) => [label, count, count]));
    toast("Reports refreshed.", "info");
  }

  function setReportRows(id, rows) {
    const container = $("#" + id);
    if (!container) return;
    const max = Math.max(...rows.map((row) => number(row[2])), 1);
    container.innerHTML = rows.length ? rows.map(([label, count, amount]) => progressRow(label, count, max, amount > 100 ? money(amount) : `${amount}`)).join("") : emptyState("No report data", "Data in this date range will appear here.");
  }

  function initSettings() {
    const settings = getSettings();
    setValue("settingClubName", settings.clubName);
    setValue("settingPhone", settings.phone);
    setValue("settingEmail", settings.email);
    setValue("settingAddress", settings.address);
    setValue("settingGst", settings.gst);
    setValue("settingLogo", settings.logo);
    setValue("settingCurrency", settings.currency);
    setValue("settingTax", settings.tax);
    setValue("settingTheme", settings.theme);
    setValue("settingDuration", settings.defaultDuration);
    setValue("settingAdminName", settings.adminName);
    setValue("settingAdminEmail", settings.adminEmail);
    setValue("settingPassword", settings.password);
    $("#settingsForm")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const nextSettings = { clubName: value("settingClubName"), phone: value("settingPhone"), email: value("settingEmail"), address: value("settingAddress"), gst: value("settingGst"), logo: value("settingLogo"), currency: value("settingCurrency"), tax: number(value("settingTax")), theme: value("settingTheme"), defaultDuration: value("settingDuration"), adminName: value("settingAdminName"), adminEmail: value("settingAdminEmail"), password: value("settingPassword") };
      save(KEYS.settings, nextSettings);
      applyTheme();
      toast("Settings saved.");
    });
  }

  function populatePlanSelect(id) {
    const select = $("#" + id);
    if (!select) return;
    select.innerHTML = getPlans().filter((plan) => plan.status === "Active").map((plan) => `<option>${html(plan.name)}</option>`).join("");
  }

  function populateFoodSelect() {
    const select = $("#restaurantFood");
    if (!select) return;
    select.innerHTML = FOOD_ITEMS.map((item) => `<option value="${attr(item.id)}">${html(item.name)} - ${html(money(item.price))}</option>`).join("");
  }

  function imageCard(item, type, editable = false) {
    const title = item.title || item.name;
    const subtitle = item.category || item.location || "";
    const meta = item.date ? `${formatDate(item.date)} ${item.time ? "| " + item.time : ""}` : subtitle;
    const editAction = type === "event" ? "edit-event" : "edit-gallery";
    const deleteAction = type === "event" ? "delete-event" : "delete-gallery";
    return `
      <article class="image-card"><img src="${attr(item.image || PLACEHOLDER)}" alt="${attr(title)}" data-fallback-image><div class="image-card-body"><div class="d-flex justify-content-between align-items-start gap-2"><div><h3 class="fs-5 fw-bold mb-1">${html(title)}</h3><div class="muted">${html(meta)}</div></div>${item.status ? badge(item.status) : `<span class="pill">${html(item.category || "")}</span>`}</div><p class="muted mt-2 mb-0">${html(item.description || "")}</p>${editable ? `<div class="card-actions"><button class="btn btn-sm btn-outline-gold" type="button" data-action="${editAction}" data-id="${attr(item.id)}"><i class="bi bi-pencil-square"></i></button><button class="btn btn-sm btn-light" type="button" data-action="${deleteAction}" data-id="${attr(item.id)}"><i class="bi bi-trash"></i></button></div>` : ""}</div></article>
    `;
  }

  function progressRow(label, count, total, valueText) {
    const pct = Math.max(6, Math.round((number(count) / Math.max(number(total), 1)) * 100));
    const widthClass = pct >= 90 ? "w-100" : pct >= 70 ? "w-75" : pct >= 40 ? "w-50" : "w-25";
    return `<div class="report-row"><div class="flex-grow-1"><div class="d-flex justify-content-between mb-2"><strong>${html(label)}</strong><span>${html(valueText || count)}</span></div><div class="progress"><div class="progress-bar ${widthClass}" role="progressbar" aria-label="${attr(label)}" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"></div></div></div></div>`;
  }

  function countBy(items, key) {
    return items.reduce((acc, item) => {
      const value = item[key] || "Unknown";
      acc[value] = (acc[value] || 0) + 1;
      return acc;
    }, {});
  }

  function filterByDate(items, field) {
    const start = value("reportStart");
    const end = value("reportEnd");
    return items.filter((item) => (!start || item[field] >= start) && (!end || item[field] <= end));
  }

  function setRecordStatus(key, id, status, callback) {
    const records = load(key).map((item) => item.id === id ? { ...item, status } : item);
    save(key, records);
    callback();
    toast(`Status updated to ${status}.`);
  }

  function updateField(key, id, field, fieldValue) {
    save(key, load(key).map((item) => item.id === id ? { ...item, [field]: fieldValue } : item));
  }

  function upsert(key, record) {
    const records = load(key);
    const index = records.findIndex((item) => item.id === record.id);
    if (index >= 0) records[index] = record;
    else records.unshift(record);
    save(key, records);
  }

  function deleteItem(key, id, callback, message) {
    if (!window.confirm("Delete this record?")) return;
    save(key, load(key).filter((item) => item.id !== id));
    callback();
    toast(message, "warning");
  }

  function getSettings() { return load(KEYS.settings, defaultSettings); }
  function getMembers() { return load(KEYS.members, []); }
  function getPlans() { return load(KEYS.plans, []); }
  function getSports() { return load(KEYS.sports, []); }
  function getCourts() { return load(KEYS.courts, []); }
  function getSwimming() { return load(KEYS.swimming, []); }
  function getRestaurant() { return load(KEYS.restaurant, []); }
  function getEvents() { return load(KEYS.events, []); }
  function getGallery() { return load(KEYS.gallery, []); }
  function getPayments() { return load(KEYS.payments, []); }

  function load(key, fallback = []) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  function applyTheme() {
    document.documentElement.dataset.theme = getSettings().theme || "light";
  }

  function money(amount) {
    const currency = getSettings().currency || "\u20B9";
    return `${currency}${number(amount).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
  }

  function badge(status) {
    return `<span class="status-badge status-${String(status || "").toLowerCase().replace(/\s+/g, "-")}">${html(status)}</span>`;
  }

  function emptyState(title, message) {
    return `<div class="empty-state"><i class="bi bi-inbox"></i><strong>${html(title)}</strong><div>${html(message)}</div></div>`;
  }

  function emptyRow(colspan, title, message) {
    return `<tr><td colspan="${colspan}">${emptyState(title, message)}</td></tr>`;
  }

  function toast(message, type = "success") {
    let container = $(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container position-fixed bottom-0 end-0 p-3";
      document.body.appendChild(container);
    }
    const safeType = ["success", "warning", "danger", "info"].includes(type) ? type : "success";
    const toastEl = document.createElement("div");
    toastEl.className = `toast align-items-center text-bg-${safeType} border-0`;
    toastEl.innerHTML = `<div class="d-flex"><div class="toast-body"><i class="bi bi-check-circle me-2"></i>${html(message)}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    container.appendChild(toastEl);
    if (window.bootstrap?.Toast) {
      const instance = new window.bootstrap.Toast(toastEl, { delay: 2600 });
      toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
      instance.show();
    } else {
      setTimeout(() => toastEl.remove(), 2600);
    }
  }

  function getModal(id) {
    const element = document.getElementById(id);
    return element && window.bootstrap?.Modal ? window.bootstrap.Modal.getOrCreateInstance(element) : null;
  }

  function showModal(modal) { if (modal) modal.show(); }
  function hideModal(modal) { if (modal) modal.hide(); }

  function imageFallbacks(root) {
    $$("img[data-fallback-image]", root).forEach((image) => image.addEventListener("error", () => {
      image.src = PLACEHOLDER;
    }, { once: true }));
  }

  function setText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
  }

  function setValue(id, text) {
    const element = document.getElementById(id);
    if (element) element.value = text;
  }

  function value(id) {
    const element = document.getElementById(id);
    return element ? element.value.trim() : "";
  }

  function html(text) {
    return String(text ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" }[char]));
  }

  function attr(text) {
    return html(text);
  }

  function number(value) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function lines(text) {
    return text.split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
  }

  function nextId(prefix) {
    return `${prefix}-${Date.now().toString().slice(-6)}`;
  }

  function localDate(date = new Date()) {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  function daysOffset(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return localDate(date);
  }

  function formatDate(value) {
    if (!value) return "-";
    return new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }

  function isThisMonth(value) {
    const date = new Date(value);
    const now = new Date();
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  }

}());
