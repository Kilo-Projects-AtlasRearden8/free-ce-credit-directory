import { COURSES, STATES, LICENSE_TYPES } from "./data.js";

export function filterCourses(courses, { state, license, query, cost } = {}) {
  return courses.filter((course) => {
    if (state && course.state !== state) return false;
    if (license && !course.licenseTypes.includes(license)) return false;
    if (cost && course.cost !== cost) return false;
    if (query) {
      const q = query.toLowerCase();
      const haystack = [
        course.title,
        course.provider,
        course.category,
        course.stateFull,
      ].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function renderStateOptions() {
  const select = document.getElementById("state-filter");
  if (!select) return;
  for (const { abbr, name } of STATES) {
    const option = document.createElement("option");
    option.value = abbr;
    option.textContent = `${name} (${abbr})`;
    select.appendChild(option);
  }
}

export function renderLicenseCheckboxes() {
  const container = document.getElementById("license-filters");
  if (!container) return;
  for (const type of LICENSE_TYPES) {
    const id = `license-${type}`;
    const label = document.createElement("label");
    label.textContent = type;
    label.style.marginRight = "12px";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = "license";
    input.value = type;
    input.id = id;
    label.prepend(input);
    container.appendChild(label);
  }
}

export function renderCostFilter() {
  const select = document.getElementById("cost-filter");
  if (!select) return;
  const option = document.createElement("option");
  option.value = "Free";
  option.textContent = "Free";
  select.appendChild(option);
}

export function renderCourses(courses) {
  const grid = document.getElementById("course-grid");
  const count = document.getElementById("result-count");
  if (!grid) return;
  grid.innerHTML = "";
  if (count) count.textContent = `${courses.length} course${
    courses.length === 1 ? "" : "s"
  }`;
  for (const course of courses) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${escapeHtml(course.title)}</h3>
      <p class="card-provider">${escapeHtml(course.provider)}</p>
      <ul class="card-meta">
        <li><strong>State:</strong> ${escapeHtml(course.stateFull)}</li>
        <li><strong>License types:</strong> ${course.licenseTypes.join(", ")}</li>
        <li><strong>Hours:</strong> ${course.hours}</li>
        <li><strong>Cost:</strong> <span class="cost-free">${escapeHtml(course.cost)}</span></li>
        <li><strong>Category:</strong> ${escapeHtml(course.category)}</li>
      </ul>
      <a class="button" href="${escapeHtml(course.link)}" target="_blank" rel="noopener noreferrer">Enroll (free)</a>
    `;
    grid.appendChild(card);
  }
}

export function setupFilters(initialCourses) {
  const stateSelect = document.getElementById("state-filter");
  const costSelect = document.getElementById("cost-filter");
  const queryInput = document.getElementById("search-input");
  const licenseInputs = document.querySelectorAll('input[name="license"]');
  const resetBtn = document.getElementById("reset-filters");

  function apply() {
    const state = stateSelect ? stateSelect.value : "";
    const cost = costSelect ? costSelect.value : "";
    const license = [];
    licenseInputs.forEach((input) => {
      if (input.checked) license.push(input.value);
    });
    const query = queryInput ? queryInput.value : "";
    const activeLicense = license.length > 0 ? license[0] : "";
    const filtered = filterCourses(initialCourses, {
      state,
      license: activeLicense,
      cost,
      query,
    });
    renderCourses(filtered);
  }

  if (stateSelect) stateSelect.addEventListener("change", apply);
  if (costSelect) costSelect.addEventListener("change", apply);
  if (queryInput) {
    queryInput.addEventListener("input", apply);
  }
  licenseInputs.forEach((input) => input.addEventListener("change", apply));
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (stateSelect) stateSelect.selectedIndex = 0;
      if (costSelect) costSelect.selectedIndex = 0;
      if (queryInput) queryInput.value = "";
      licenseInputs.forEach((input) => (input.checked = false));
      renderCourses(initialCourses);
    });
  }
}

export function init() {
  renderStateOptions();
  renderLicenseCheckboxes();
  renderCostFilter();
  renderCourses(COURSES);
  setupFilters(COURSES);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", init);
}
