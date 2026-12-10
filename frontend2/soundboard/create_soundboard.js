const API_ORIGIN = "https://6afcab10892984c4494bd9fb.mockapi.io";
const API_URL = `${API_ORIGIN}`;

const form = document.getElementById("soundboard_form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = form.name.value.trim();
  const newSoundboard = {
    name,
    image:
      form.image.value.trim() ||
      `https://picsum.photos/seed/${encodeURIComponent(name)}/420/2731`,
    Buttons: [],
  };

  const response = await fetch(`${API_URL}/Soundboard`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newSoundboard),
  });

  if (!response.ok) {
    throw new Error(`Creating soundboard failed with status ${response.status}`);
  }

  window.location.href = "view_soundboard.html";
});
