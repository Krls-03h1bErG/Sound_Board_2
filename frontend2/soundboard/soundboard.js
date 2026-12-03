const API_ORIGIN = "https://6afcab10892984c4494bd9fb.mockapi.io";
const API_URL = `${API_ORIGIN}`;

const soundboardId = new URLSearchParams(window.location.search).get("id");

async function loadbutton() {
  if (!soundboardId) {
    window.location.href = "view_soundboard.html";
    return;
  }

  const [buttonResponse, buttonsResponse] = await Promise.all([
    fetch(`${API_URL}/Soundboard/${soundboardId}`),
    fetch(`${API_URL}/Button`),
  ]);
  const Soundboard = await buttonResponse.json();
  const Button = await buttonsResponse.json();

  document.getElementById("button_name").textContent = Soundboard.name;
  document.getElementById("edit_button").href = `edit_soundboard.html?id=${soundboardId}`;
  document.getElementById("button_logo").src = Soundboard.image;
  document.getElementById("button_logo").alt = Soundboard.name;

  const members = Button
    .filter((button) => Soundboard.buttons.map(String).includes(button.id))
    .sort((a, b) => a.name.localeCompare(b.name));

  document.getElementById("button_members").innerHTML = members.length
    ? members
        .map(
          (button) => `<li class="collection-item">
            <a class="button_member" href="../students/student.html?id=${button.id}">
              <img src="${button.avatar}" alt="">
              <span>${button.name}</span>
            </a>
          </li>`
        )
        .join("")
    : `<li class="collection-item">No buttons in this soundboard yet</li>`;
}

window.addEventListener("load", loadbutton);
