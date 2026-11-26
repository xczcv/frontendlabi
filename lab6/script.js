const button = document.getElementById("load");
const statusLine = document.getElementById("status");
const people = document.getElementById("people");
function card(user) {
  const node = document.createElement("article");
  const photo = document.createElement("img");
  photo.src = user.picture.large;
  photo.alt = user.name.first + " " + user.name.last;
  const heading = document.createElement("h2");
  heading.textContent = photo.alt;
  node.append(photo, heading);
  for (const line of [
    "Місто: " + user.location.city,
    "Індекс: " + user.location.postcode,
    "Мобільний: " + user.cell,
  ]) {
    const item = document.createElement("p");
    item.textContent = line;
    node.append(item);
  }
  return node;
}
button.addEventListener("click", async () => {
  button.disabled = true;
  statusLine.textContent = "Завантаження…";
  try {
    const response = await fetch("https://randomuser.me/api/?results=3", {
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    if (!response.ok) throw new Error(String(response.status));
    const data = await response.json();
    if (!Array.isArray(data.results) || !data.results.length)
      throw new Error("empty");
    people.replaceChildren(...data.results.map(card));
    statusLine.textContent = "Завантажено карток: " + data.results.length;
  } catch {
    statusLine.textContent = "Не вдалося отримати дані. Спробуй ще раз.";
  } finally {
    button.disabled = false;
  }
});
