import { courses } from "./courses.js";

export const categories = [
  { name: "All", count: courses.length },
  {
    name: "Marketing",
    count: courses.filter(
      (course) => course.category.toLowerCase() === "marketing",
    ).length,
  },
  {
    name: "Management",
    count: courses.filter(
      (course) => course.category.toLowerCase() === "management",
    ).length,
  },
  {
    name: "HR & Recruiting",
    count: courses.filter(
      (course) =>
        course.category.toLowerCase().split(" & ").join("-") ===
        "hr-recruiting",
    ).length,
  },
  {
    name: "Design",
    count: courses.filter(
      (course) => course.category.toLowerCase() === "design",
    ).length,
  },
  {
    name: "Development",
    count: courses.filter(
      (course) => course.category.toLowerCase() === "development",
    ).length,
  },
];
