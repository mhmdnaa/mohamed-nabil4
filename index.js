var setSidebar = document.querySelector("#settings-sidebar");
var portfolioFilters = Array.from(document.querySelectorAll("#portfolio-filters button"));
var portfolioGridItem = Array.from(document.querySelectorAll("#portfolio-grid .portfolio-item "));
var portfolioGrid = document.getElementById("portfolio-grid");
var testimonialsCcarousel = Array.from(document.querySelectorAll("#testimonials-carousel .testimonial-card"));
var setToggle = document.querySelector("#settings-toggle");
var closeSet = document.querySelector("#close-settings");
var darkMode = document.querySelector("#theme-toggle-button");
var themeColors = document.querySelector("#theme-colors-grid");
var bodyEl = document.body;
var Font1 = document.getElementById("Font1");
var Font2 = document.getElementById("Font2");
var Font3 = document.getElementById("Font3");
var html = document.documentElement;
var heroSection = document.getElementById("hero-section");
var scrollToTop = document.getElementById("scroll-to-top");
var carousel = document.getElementById("testimonials-carousel");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var cards = carousel.children;
var index = 0;
var themeButtons = document.querySelectorAll("#theme-colors-grid button");
var mobileMenuBtn = document.querySelector("#mobile-menu");
var linkes = document.querySelector("#linkes");
var linkesprop = document.querySelector(".nav-links ");
var linkes_2 = Array.from(document.querySelectorAll(".nav-links a"));



mobileMenuBtn.addEventListener("click", () => {
  linkes.classList.toggle("open");
});

linkes.addEventListener("click", (e) => {
  if (e.target.nodeName === "A" && linkes.classList.contains("open")) {
    linkes.classList.remove("open");
  }
});


window.addEventListener("scroll", function () {
  var heightHeroSec = heroSection.offsetHeight;
  if (window.scrollY > heightHeroSec) {
    scrollToTop.classList.remove("invisible", "opacity-0");
  } else {
    scrollToTop.classList.add("invisible", "opacity-0");
  }
});

scrollToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
})

testimonialsCcarousel.forEach(function (testimonial, index) {
  testimonial.addEventListener("click", function () {
    console.log("ddd");
  });
});

portfolioFilters.forEach(function (button, index) {
  button.addEventListener("click", function () {
    portfolioFilters.forEach((btn) => {
      btn.classList.remove("bg-linear-to-r", "from-primary", "to-secondary");
    });
    button.classList.add("bg-linear-to-r", "from-primary", "to-secondary");
    var dataFilter = button.getAttribute("data-filter");
    displayFilter(dataFilter);
  });
});

function displayFilter(dataFilter) {
  var portfolios = ``;
  for (let i = 0; i < portfolioGridItem.length; i++) {
    var dataCategory = portfolioGridItem[i].getAttribute("data-category");
    if (dataFilter === "all" || dataCategory === dataFilter) {
      portfolios += portfolioGridItem[i].outerHTML;
    }
  }
  portfolioGrid.innerHTML = portfolios;
}

function openSidbar() {
  setSidebar.classList.add("translate-x-0");
  setSidebar.classList.remove("translate-x-full");
  setToggle.style.right = `20rem`;
}

function close() {
  setSidebar.classList.remove("translate-x-0");
  setSidebar.classList.add("translate-x-full");
  setToggle.style.right = `0rem`;
}

function DarkMode() {
  html.classList.toggle("dark");
}

closeSet.addEventListener("click", close);
setToggle.addEventListener("click", openSidbar);
darkMode.addEventListener("click", DarkMode);
Font1.addEventListener("click", function () {
  bodyEl.style.fontFamily = "Alexandria, sans-serif";
});
Font2.addEventListener("click", function () {
  bodyEl.style.fontFamily = "Tajawal, sans-serif";
});
Font3.addEventListener("click", function () {
  bodyEl.style.fontFamily = " Cairo, sans-serif";
});

themeColors.addEventListener("click", function (e) {
  if (!e.target.dataset.primary) return;

  var colorPrimary = e.target.dataset.primary;
  var colorSecondary = e.target.dataset.secondary;

  html.style.setProperty("--color-primary", colorPrimary);
  html.style.setProperty("--color-secondary", colorSecondary);

  themeButtons.forEach((btn) => {
    btn.classList.remove(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900"
    );
  });

  e.target.classList.add(
    "ring-2",
    "ring-primary",
    "ring-offset-2",
    "ring-offset-white",
    "dark:ring-offset-slate-900"
  );
});



function cardWidth() {
  return cards[0].offsetWidth;
}

function visibleCards() {
  var containerWidth = carousel.parentElement.offsetWidth;
  return Math.round(containerWidth / cardWidth());
}

function maxIndex() {
  return cards.length - visibleCards();
}

function updatePosition() {
  carousel.style.transform = `translateX(${index * cardWidth()}px)`;
  updateIndicators();
}

function updateIndicators() {
  indicators.forEach((dot, i) => {
    dot.classList.remove(
      "bg-slate-400",
      "bg-white",
      "bg-accent",
      "dark:bg-slate-600"
    );

    if (i === index) {
      dot.classList.add("bg-accent", "scale-125");
      dot.setAttribute("aria-selected", "true");
    } else {
      dot.classList.add("bg-slate-400", "dark:bg-slate-600");
      dot.classList.remove("scale-125");
      dot.setAttribute("aria-selected", "false");
    }
  });
}

nextBtn.addEventListener("click", () => {
  if (index < maxIndex()) {
    index++;
    updatePosition();
  }
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
    updatePosition();
  }
});

indicators.forEach((dot) => {
  dot.addEventListener("click", () => {
    var targetIndex = parseInt(dot.dataset.index, 10);

    if (targetIndex <= maxIndex()) {
      index = targetIndex;
      updatePosition();
    }
  });
});

window.addEventListener("resize", () => {
  if (index > maxIndex()) index = maxIndex();
  updatePosition();
});

updateIndicators();
