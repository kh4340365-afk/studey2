const translations = {
  en: {
    langBtn: "العربية",
    dir: "ltr",
    lang: "en",
    util_new:
      "<strong>New</strong> 42 courses added this week &middot; Free previews every Friday",
    util_teams: "For teams",
    util_teach: "Become an instructor",
    util_help: "Help",
    search_placeholder: "Search 1,284 courses, instructors, topics",
    nav_learning: "My learning",
    nav_cart: "Cart",
    hero_badge: "Online • At Our Centres • Hybrid | Dubai & Abu Dhabi",
    hero_title:
      "Your Career Future Starts Here:<br />Learn Online, In-Centre, or Hybrid",
    hero_desc:
      "The UAE's leading platform for professional skills development with live course data and continuous support.",
    cta_catalog: "Explore Catalog →",
    cta_visit: "Book a Visit",
    hero_rating: "4.9/5 (15,000+ students)",
    chip_seats: "4 seats left",
    live_label: "Live Now",
    cohort_label: "Jan Cohort • Room 2",
    attendance_label: "Attendance Rate",
    chip_cert: "QR Verified Certificate",
    mode1_title: "Online Learning",
    mode1_desc: "Interactive live classes with lifetime access to recordings.",
    mode2_title: "At Our Centres",
    mode2_desc:
      "Equipped centres in Dubai and Abu Dhabi with in-person guidance.",
    mode3_title: "Hybrid Learning",
    mode3_desc:
      "Combine in-person sessions with digital flexibility in one cohort.",
    rafiq_msg: "Hi, I'm Rafiq, your AI assistant. How can I help you today?",
    sort_label: "Sort",
    filters_title: "Filters",
    clear_all: "Clear all",
    add_to_cart: "Add to cart",
    added: "Added",
    tracks_title: "Popular tracks",
    tracks_all: "All 18 tracks →",
    reviews_title: "What students say",
    reviews_all: "Read 38,204 reviews →",
    cta_title: "One library. Every course. $19 a month.",
    cta_sub:
      "Cancel whenever. Keep every certificate you have earned, and download the notes for any course you finished.",
    cta_trial: "Start the 7-day trial",
    cta_single: "Buy a single course",
    cta_note: "No card needed for the trial",
    cart_empty: "Your cart is empty.",
    cart_subtotal: "Subtotal",
    cart_checkout: "Confirm purchase & pay",
    cart_notice: "Checkout isn't connected yet. No payment has been taken.",
    cart_remove: "Remove",
    footer_blurb:
      "A catalogue of practical courses in code, design and data. All courses, instructors and figures on this page are placeholder content.",
  },
  ar: {
    langBtn: "English",
    dir: "rtl",
    lang: "ar",
    util_new:
      "<strong>جديد</strong> 42 دورة أُضيفت هذا الأسبوع &middot; معاينات مجانية كل جمعة",
    util_teams: "للشركات والفرق",
    util_teach: "كن مدرباً",
    util_help: "المساعدة",
    search_placeholder: "ابحث في 1,284 دورة، مدرب، أو موضوع",
    nav_learning: "تعلّمي",
    nav_cart: "السلة",
    hero_badge: "أونلاين • في مراكزنا • هجين | دبي وأبوظبي",
    hero_title:
      "مستقبلك المهني يبدأ من هنا:<br />تعلّم أونلاين، في مراكزنا، أو هجين",
    hero_desc:
      "المنصة الرائدة في دولة الإمارات لتطوير المهارات المهنية وإعداد الكوادر لسوق العمل ببيانات حية ومتابعة مستمرة.",
    cta_catalog: "استكشف الدورات ←",
    cta_visit: "احجز زيارة لمركزنا",
    hero_rating: "4.9/5 (أكثر من 15,000 طالب)",
    chip_seats: "متبقي 4 مقاعد",
    live_label: "مباشر Live",
    cohort_label: "دفعة يناير • قاعة 2",
    attendance_label: "نسبة الحضور",
    chip_cert: "شهادة معتمدة QR",
    mode1_title: "تعلّم أونلاين",
    mode1_desc: "فصول تفاعلية مباشرة وتسجيلات متاحة مدى الحياة.",
    mode2_title: "في مراكزنا",
    mode2_desc: "مراكزنا المجهزة في دبي وأبوظبي مع متابعة مباشرة.",
    mode3_title: "التعليم الهجين",
    mode3_desc: "اجمع بين الحضور الميداني والتفاعل الرقمي في نفس الدفعة.",
    rafiq_msg: "مرحباً، أنا رفيق مساعدك الذكي. كيف يمكنني مساعدتك اليوم؟",
    sort_label: "ترتيب",
    filters_title: "التصفية",
    clear_all: "مسح الكل",
    add_to_cart: "أضف للسلة",
    added: "تمت الإضافة",
    tracks_title: "المسارات الشائعة",
    tracks_all: "كل الـ 18 مسار ←",
    reviews_title: "آراء الطلاب",
    reviews_all: "اقرأ 38,204 تقييم ←",
    cta_title: "مكتبة واحدة. كل الدورات. $19 شهرياً.",
    cta_sub:
      "ألغِ الاشتراك في أي وقت. احتفظ بكل الشهادات التي حصلت عليها، وحمّل الملاحظات لأي دورة أنهيتها.",
    cta_trial: "ابدأ التجربة المجانية 7 أيام",
    cta_single: "اشترِ دورة واحدة",
    cta_note: "لا يتطلب بطاقة بنكية للتجربة",
    cart_empty: "سلة التسوق فارغة.",
    cart_subtotal: "الإجمالي الفرعي",
    cart_checkout: "تأكيد الشراء والدفع",
    cart_notice: "بوابة الدفع غير متصلة حالياً. لم يتم خصم أي مبلغ.",
    cart_remove: "حذف",
    footer_blurb:
      "كتالوج للدورات العملية في البرمجة والتصميم والبيانات. جميع الدورات والمدربين والأرقام في هذه الصفحة محتوى تجريبي.",
  },
};

let currentLang = localStorage.getItem("siteLang") || "en";
const langBtn = document.getElementById("langBtn");

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("siteLang", lang);
  const t = translations[lang];

  document.documentElement.lang = t.lang;
  document.documentElement.dir = t.dir;

  if (langBtn) langBtn.textContent = t.langBtn;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.innerHTML = t[key];
  });

  const searchInput = document.querySelector(".search__field input");
  if (searchInput) searchInput.placeholder = t.search_placeholder;

  const map = [
    [".utility__note", t.util_new, true],
    [".sort__label", t.sort_label],
    [".filters__clear", t.clear_all],
    ["#tracks .section-title", t.tracks_title],
    ["#tracks .section-link", t.tracks_all],
    [".reviews .section-title", t.reviews_title],
    [".reviews .section-link", t.reviews_all],
    [".cta__title", t.cta_title],
    [".cta__sub", t.cta_sub],
    [".btn--solid", t.cta_trial],
    [".btn--ghost", t.cta_single],
    [".cta__note", t.cta_note],
    ["#cart-empty", t.cart_empty],
    [".cart-dialog__foot span", t.cart_subtotal],
    ["#cart-checkout", t.cart_checkout],
    [".footer__blurb", t.footer_blurb],
    [".rafiq-bubble span", t.rafiq_msg],
  ];

  map.forEach(([selector, text, isHTML]) => {
    const el = document.querySelector(selector);
    if (el && text) {
      if (isHTML) el.innerHTML = text;
      else el.textContent = text;
    }
  });

  const myLearningLink = document.querySelector(".nav__links > a");
  if (myLearningLink) myLearningLink.textContent = t.nav_learning;

  const cartBtnText = document.querySelector(".nav__cart");
  if (cartBtnText && cartBtnText.firstChild) {
    cartBtnText.firstChild.textContent = t.nav_cart;
  }

  document.querySelectorAll(".btn-cart").forEach((btn) => {
    btn.textContent = btn.classList.contains("is-added")
      ? t.added
      : t.add_to_cart;
  });

  if (typeof updateCart === "function") updateCart();
}

if (langBtn) {
  langBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "ar" : "en");
  });
}

/* ---------- الفلاتر ---------- */
const filterPanel = document.querySelector(".filters");
const cards = [...document.querySelectorAll(".card[data-category]")];

if (filterPanel) {
  const categoryBoxes = [
    ...filterPanel.querySelectorAll('input[name="category"]'),
  ];
  const allCategoriesBox = filterPanel.querySelector(
    'input[name="category"][value="all"]',
  );
  const clearButton = document.getElementById("clear-all");
  const sidebarCount = document.getElementById("filter-total");
  const emptyMessage = document.getElementById("grid-empty");
  const emptyReset = document.getElementById("empty-reset");
  const grid = document.getElementById("course-grid");
  const submitButton = document.querySelector(".filters__submit");

  const GROUPS = [
    "category",
    "level",
    "duration",
    "rating",
    "price",
    "language",
    "format",
  ];

  function readSelections() {
    const selections = {};
    GROUPS.forEach((groupName) => {
      const checked = [
        ...filterPanel.querySelectorAll(
          'input[name="' + groupName + '"]:checked',
        ),
      ];
      selections[groupName] =
        groupName === "category"
          ? checked.filter((i) => i.value !== "all").map((i) => i.value)
          : groupName === "rating"
            ? checked.length
              ? Number(checked[0].value)
              : null
            : checked.map((i) => i.value);
    });
    return selections;
  }

  function matchesDuration(hours, bucket) {
    if (bucket === "short") return hours <= 4;
    if (bucket === "medium") return hours > 4 && hours <= 12;
    return hours > 12;
  }

  function matchesOption(card, groupName, value) {
    if (groupName === "category") return card.dataset.category === value;
    if (groupName === "level")
      return (
        card.dataset.level === "all" ||
        card.dataset.level.split(",").includes(value)
      );
    if (groupName === "duration")
      return matchesDuration(Number(card.dataset.hours), value);
    if (groupName === "rating")
      return Number(card.dataset.rating) >= Number(value);
    return card.dataset[groupName] === value;
  }

  function cardMatches(card, selections) {
    return GROUPS.every((groupName) => {
      const selected = selections[groupName];
      if (groupName === "rating")
        return selected === null || matchesOption(card, groupName, selected);
      return (
        selected.length === 0 ||
        selected.some((v) => matchesOption(card, groupName, v))
      );
    });
  }

  function applyFilters() {
    const selections = readSelections();
    const visibleCards = cards.filter((card) => cardMatches(card, selections));
    const visibleSet = new Set(visibleCards);
    cards.forEach((card) => {
      card.hidden = !visibleSet.has(card);
    });
    if (emptyMessage) emptyMessage.hidden = visibleCards.length !== 0;
    if (sidebarCount)
      sidebarCount.textContent = visibleCards.length.toLocaleString("en-US");
  }

  filterPanel.addEventListener("change", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    if (input.name === "category" && allCategoriesBox) {
      if (input === allCategoriesBox && input.checked) {
        categoryBoxes.forEach((b) => {
          if (b !== allCategoriesBox) b.checked = false;
        });
      } else if (input.checked) {
        allCategoriesBox.checked = false;
      } else if (readSelections().category.length === 0) {
        allCategoriesBox.checked = true;
      }
    }
    applyFilters();
  });

  function resetAll() {
    filterPanel
      .querySelectorAll('input[type="checkbox"], input[type="radio"]')
      .forEach((i) => {
        i.checked = false;
      });
    if (allCategoriesBox) allCategoriesBox.checked = true;
    applyFilters();
  }

  if (clearButton) clearButton.addEventListener("click", resetAll);
  if (emptyReset) emptyReset.addEventListener("click", resetAll);
  if (submitButton && grid) {
    submitButton.addEventListener("click", () => {
      applyFilters();
      grid.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  applyFilters();
}

/* ---------- السلة (Cart) ---------- */
const cartButton = document.querySelector(".nav__cart");
const cartBadge = document.querySelector(".cart__count");
const cartDialog = document.getElementById("cart-dialog");
const cartDialogCount = document.getElementById("cart-dialog-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartCloseButton = document.querySelector(".cart-dialog__close");
const cartCheckoutButton = document.getElementById("cart-checkout");
const checkoutNotice = document.getElementById("checkout-notice");
let cartItems = [];

function updateCart() {
  const t = translations[currentLang];
  if (cartBadge)
    cartBadge.textContent = cartItems.length.toLocaleString("en-US");
  if (cartDialogCount)
    cartDialogCount.textContent = cartItems.length.toLocaleString("en-US");
  if (cartItemsContainer) cartItemsContainer.replaceChildren();

  const subtotal = cartItems.reduce((sum, card) => {
    const price = card.querySelector(".price__now").textContent;
    return sum + Number(price.replace(/[^\d.]/g, ""));
  }, 0);

  if (cartItemsContainer) {
    cartItems.forEach((card) => {
      const item = document.createElement("article");
      item.className = "cart-item";
      item.innerHTML = `
        <div class="cart-item__details">
          <p class="cart-item__title">${card.querySelector(".card__title").textContent.trim()}</p>
          <p class="cart-item__price">${card.querySelector(".price__now").textContent.trim()}</p>
        </div>
        <button class="cart-item__remove" type="button">${t.cart_remove}</button>
      `;
      item.querySelector(".cart-item__remove").addEventListener("click", () => {
        cartItems = cartItems.filter((c) => c !== card);
        updateCart();
      });
      cartItemsContainer.append(item);
    });
  }

  if (cartEmpty) cartEmpty.hidden = cartItems.length !== 0;
  if (cartCheckoutButton) cartCheckoutButton.disabled = cartItems.length === 0;
  if (cartSubtotal) {
    cartSubtotal.textContent = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(subtotal);
  }

  cards.forEach((card) => {
    const button = card.querySelector(".btn-cart");
    if (!button) return;
    const isAdded = cartItems.includes(card);
    button.disabled = isAdded;
    button.classList.toggle("is-added", isAdded);
    button.textContent = isAdded ? t.added : t.add_to_cart;
  });
}

cards.forEach((card) => {
  const btn = card.querySelector(".btn-cart");
  if (btn)
    btn.addEventListener("click", () => {
      if (!cartItems.includes(card)) {
        cartItems.push(card);
        updateCart();
      }
    });
});

if (cartButton && cartDialog)
  cartButton.addEventListener("click", () => {
    if (!cartDialog.open) cartDialog.showModal();
  });
if (cartCloseButton && cartDialog)
  cartCloseButton.addEventListener("click", () => cartDialog.close());
if (cartCheckoutButton && checkoutNotice) {
  cartCheckoutButton.addEventListener("click", () => {
    if (cartItems.length === 0) return;
    checkoutNotice.textContent = translations[currentLang].cart_notice;
    checkoutNotice.hidden = false;
  });
}
if (cartDialog)
  cartDialog.addEventListener("click", (e) => {
    if (e.target === cartDialog) cartDialog.close();
  });

/* ---------- قائمة البروفايل ---------- */
const profileTrigger = document.getElementById("profile-menu-trigger");
const profileDropdown = document.getElementById("profile-dropdown");
if (profileTrigger && profileDropdown) {
  profileTrigger.addEventListener("click", () => {
    const isHidden = profileDropdown.hidden;
    profileDropdown.hidden = !isHidden;
    profileTrigger.setAttribute("aria-expanded", String(isHidden));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".profile-menu")) profileDropdown.hidden = true;
  });
}

applyLanguage(currentLang);
