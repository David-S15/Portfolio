// Footer year updates itself.
document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the section you're reading in the top bar.
const links = document.querySelectorAll(".bar__nav a");
const sections = [...links].map(a => document.querySelector(a.getAttribute("href")));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(a => a.removeAttribute("aria-current"));
    const active = document.querySelector(`.bar__nav a[href="#${entry.target.id}"]`);
    if (active) active.setAttribute("aria-current", "true");
  });
}, { rootMargin: "-45% 0px -50% 0px" });

sections.forEach(s => s && observer.observe(s));

// Reminder while editing: lists placeholders that still need real content.
const todos = document.querySelectorAll("mark.todo, a.todo-link");
if (todos.length) console.warn(`${todos.length} placeholder(s) still to fill in. Search index.html for "todo".`);
