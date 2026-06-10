import { CourseCategory } from "../components/CourseCategory.js";
import { categories } from "../data/categories.js";

export const renderCategories = (categories) => {
  const categoriesList = document.querySelector(".categories");
  categoriesList.innerHTML = categories
    .map((c) => CourseCategory({ name: c.name, count: c.count }))
    .join("");
};

renderCategories(categories);
