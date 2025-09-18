// src/data.js
const authors = [
  "John Doe","Jane Smith","Alice Johnson","Bob Williams","Emma Davis",
  "Michael Brown","Olivia Wilson","Sophia Miller","Liam Anderson","Noah Thomas",
  "Mason Jackson","Isabella White","Ethan Harris","Ava Martin","William Thompson",
  "Mia Garcia","James Martinez","Charlotte Robinson","Benjamin Clark","Amelia Lewis"
];

const titles = [
  "React for Beginners","Advanced React","Learning JavaScript","CSS Secrets",
  "HTML & You","Node.js Guide","Fullstack Development","UI/UX Basics",
  "Python Essentials","Data Structures","Algorithms Unlocked","React Native Guide",
  "Design Patterns","Advanced CSS","JavaScript Deep Dive","Web Accessibility",
  "Frontend Best Practices","APIs for Beginners","GraphQL Essentials","Tailwind CSS Guide"
];

const genres = ["Programming","Design","Data Science","DevOps"];
const statusOptions = ["Available","Issued"];

// Export 50 dummy books (no _id, CrudCrud will provide)
export const dummyBooks = Array.from({ length: 50 }).map(() => ({
  title: titles[Math.floor(Math.random() * titles.length)],
  author: authors[Math.floor(Math.random() * authors.length)],
  genre: genres[Math.floor(Math.random() * genres.length)],
  publishedYear: 2010 + Math.floor(Math.random() * 15),
  status: statusOptions[Math.floor(Math.random() * statusOptions.length)],
}));
