/*
  Рендер сетки портфолио из SITE_PROJECTS (projects-data.js)
  + фильтры по категориям + сортировка (цена / алфавит / популярность)
*/

document.addEventListener("DOMContentLoaded", function () {
  var grid = document.getElementById("projects-grid");
  if (!grid || typeof SITE_PROJECTS === "undefined") return;

  var filtersBox = document.getElementById("filters");
  var sortSelect = document.getElementById("sort");

  var CATEGORY_LABELS = {
    all: "Все",
    landing: "Лендинги",
    multi: "Многостраничные",
    shop: "Магазины",
    service: "Услуги и правки"
  };

  var state = { category: "all", sort: "popular" };

  /* при обновлении курса (fx.js тянет свежий fx.json) — перерисовать цены */
  document.addEventListener("fx-update", function () { render(); });

  function esc(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function priceValue(project) {
    if (!project.price) return Infinity;
    var num = parseFloat(String(project.price).replace(/[^\d.]/g, ""));
    return isNaN(num) ? Infinity : num;
  }

  function sortedList(list) {
    var arr = list.slice();
    if (state.sort === "price-asc") {
      arr.sort(function (a, b) { return priceValue(a) - priceValue(b); });
    } else if (state.sort === "price-desc") {
      arr.sort(function (a, b) { return priceValue(b) - priceValue(a); });
    } else if (state.sort === "alpha") {
      arr.sort(function (a, b) {
        return String(a.title).localeCompare(String(b.title), "ru");
      });
    }
    return arr;
  }

  function cardHTML(project) {
    var tags = (project.tags || [])
      .map(function (tag) {
        return '<span class="tag">' + esc(tag) + "</span>";
      })
      .join("");

    return (
      '<article class="card work-card reveal" data-category="' +
      esc(project.category) +
      '">' +
      '<div class="work-preview">' +
      (project.img
        ? '<img class="work-photo" src="' + esc(project.img) + '" alt="' + esc(project.title) + '" loading="lazy">'
        : '<span>' + esc(project.icon || "🌐") + "</span>") +
      "</div>" +
      '<div class="work-body">' +
      '<h3 class="work-title">' +
      esc(project.title) +
      "</h3>" +
      '<p class="work-desc">' +
      esc(project.desc) +
      "</p>" +
      '<div class="tags">' +
      tags +
      "</div>" +
      (project.price
        ? '<p class="work-price">Стоимость: <span>' + esc(priceFull(project.price)) + "</span></p>"
        : "") +
      '<div class="work-actions">' +
      (project.url
        ? '<a class="btn btn-primary btn-sm" href="' +
          esc(project.url) +
          '" target="_blank" rel="noopener">Посмотреть сайт вживую</a>'
        : "") +
      '<a class="btn btn-ghost btn-sm" href="contact.html?type=' +
      encodeURIComponent(project.category) +
      '&project=' +
      encodeURIComponent(project.id) +
      '">Заказать такой же</a>' +
      "</div></div></article>"
    );
  }

  function render() {
    var list =
      state.category === "all"
        ? SITE_PROJECTS
        : SITE_PROJECTS.filter(function (p) {
            return p.category === state.category;
          });

    list = sortedList(list);

    grid.innerHTML = list.length
      ? list.map(cardHTML).join("")
      : '<p style="color: var(--text-dim)">В этой категории пока нет проектов.</p>';

    grid.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("visible");
    });
  }

  if (filtersBox) {
    var buttons = filtersBox.querySelectorAll(".filter-btn");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        state.category = btn.dataset.category;
        render();
      });
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      state.sort = sortSelect.value;
      render();
    });
  }

  render();
});
