const form = document.querySelector("form");
const letters = "[А-ЯІЇЄҐа-яіїєґ]";
const rules = {
  name: new RegExp("^" + letters + "{6} " + letters + "\\." + letters + "\\.$"),
  phone: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
  card: /^[А-ЯІЇЄҐ]{2} №\d{6}$/,
  birth: /^\d{2}\.\d{2}\.\d{4}$/,
  email: /^[a-z]{6}@[a-z]{5}\.com$/,
};
function realDate(value) {
  const [day, month, year] = value.split(".").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day &&
    date <= new Date()
  );
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstError;
  const entries = [];
  for (const [key, pattern] of Object.entries(rules)) {
    const field = form.elements.namedItem(key);
    const value = field.value.trim();
    const valid = pattern.test(value) && (key !== "birth" || realDate(value));
    field.setAttribute("aria-invalid", String(!valid));
    if (!valid && !firstError) firstError = field;
    entries.push([field.labels[0].textContent, value]);
  }
  const status = document.getElementById("status");
  if (firstError) {
    status.textContent = "Перевір виділені поля за зразками.";
    firstError.focus();
    return;
  }
  const result = window.open("", "_blank", "width=460,height=430");
  if (!result) {
    status.textContent = "Дозволь відкриття вікна з результатом.";
    return;
  }
  result.opener = null;
  const doc = result.document;
  doc.documentElement.lang = "uk";
  doc.title = "Перевірені дані";
  const heading = doc.createElement("h1");
  heading.textContent = doc.title;
  doc.body.append(heading);
  for (const [name, value] of entries) {
    const line = doc.createElement("p");
    line.textContent = name + ": " + value;
    doc.body.append(line);
  }
  status.textContent = "Дані перевірено.";
});
const cells = document.querySelectorAll("td");
const target = cells[8];
const color = document.getElementById("paint");
target.addEventListener("mouseenter", () => {
  target.style.backgroundColor =
    "hsl(" + Math.floor(Math.random() * 360) + " 70% 75%)";
});
target.addEventListener("click", () => {
  target.style.backgroundColor = color.value;
});
target.addEventListener("dblclick", () => {
  for (let index = 8; index < cells.length; index += 12)
    cells[index].style.backgroundColor = color.value;
});
