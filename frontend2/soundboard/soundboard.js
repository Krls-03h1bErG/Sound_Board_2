const API_ORIGIN = "https://6afcab10892984c4494bd9fb.mockapi.io";
const API_URL = `${API_ORIGIN}`;

const soundboardId = new URLSearchParams(window.location.search).get("id");

async function loadClub() {
  if (!soundboardId) {
    window.location.href = "view_soundboard.html";
    return;
  }

  const [clubResponse, usersResponse] = await Promise.all([
    fetch(`${API_URL}/Soundboard/${soundboardId}`),
    fetch(`${API_URL}/Button`),
  ]);
  const Soundboard = await clubResponse.json();
  const Button = await usersResponse.json();

  document.getElementById("club_name").textContent = Soundboard.name;
  document.getElementById("edit_club").href = `edit_soundboard.html?id=${soundboardId}`;
  document.getElementById("club_logo").src = Soundboard.thumbnail;
  document.getElementById("club_logo").alt = Soundboard.name;

  const members = Button
    .filter((user) => Soundboard.users.map(String).includes(user.id))
    .sort((a, b) => a.name.localeCompare(b.name));

  document.getElementById("club_members").innerHTML = members.length
    ? members
        .map(
          (user) => `<li class="collection-item">
            <a class="club_member" href="../students/student.html?id=${user.id}">
              <img src="${user.avatar}" alt="">
              <span>${user.name}</span>
            </a>
          </li>`
        )
        .join("")
    : `<li class="collection-item">No buttons in this soundboard yet</li>`;
}

window.addEventListener("load", loadClub);
