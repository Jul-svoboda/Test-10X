import { CourseCard } from "../components/CourseCard.js";
import { courses } from "../data";

export function renderCourses(state) {
  const grid = document.querySelector(".courses__grid");

  const filtered = state.courses.filter((course) => {
    const matchesCategory =
      state.category === "all" ||
      course.category.toLowerCase() === state.category;

    const searchText = [course.title, course.author, course.category]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchText.includes(state.query);

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = filtered.map((course) => CourseCard(course)).join("");
}
