import { renderCourses, renderCategories } from "./src/js/render";
import { courses, categories, state } from "./src/js/data";
import "./src/scss/style.scss";

state.courses = courses;

function update() {
  renderCourses(state);
}

const categoriesList = document.querySelector(".categories");

categoriesList.addEventListener("click", (e) => {
  const btn = e.target.closest(".category");
  if (!btn) return;

  state.category = btn.dataset.category;
  console.log(btn.dataset.category, state.category);
  update();
});

const searchInput = document.querySelector(".search__input");

searchInput.addEventListener("input", (e) => {
  state.query = e.target.value.trim().toLowerCase();
  update();
});

update();
