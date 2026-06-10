export const CourseCategory = ({ name, count }) => {
  return `
    <button class="category" data-category="${name.toLowerCase()}">
      ${name}
      <p class="category__count">${count}</p>
    </button>
  `;
};
