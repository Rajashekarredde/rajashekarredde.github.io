// Section marker in the side panel
const links = new Map([...document.querySelectorAll(".toc a")].map((a) => [a.hash.slice(1), a]));
const sections = [...links.keys()].map((id) => document.getElementById(id));
function markSection() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const current = atEnd ? sections.at(-1) : sections.findLast((s) => s.getBoundingClientRect().top < innerHeight * 0.4) ?? sections[0];
  for (const [id, a] of links) {
    if (id === current.id) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  }
}
addEventListener("scroll", markSection, { passive: true });
addEventListener("resize", markSection);
markSection();
