export function CourseCard({ id, title, author, price, category, image }) {
  return `
    <article class="course-card" data-id="${id}" data-category="${category.toLowerCase().split(" & ").join("-")}">
      <div class="course-card__image">
        <img
          src="${image}"
          alt="${title}"
          class="course-card__img"
        >
      </div>

      <div class="course-card__body">

        <div class="course-card__category course-card__category--${category.toLowerCase().split(" & ").join("-")}">
          ${category}
        </div>

        <p class="course-card__title">
          ${title}
        </p>

        <div class="course-card__footer">
          <div class="course-card__price">
            $${price}
          </div>
          <div class="course-card__divider"></div>
          <div class="course-card__author">
            by ${author}
          </div>
        </div>

      </div>

    </article>
  `;
}
