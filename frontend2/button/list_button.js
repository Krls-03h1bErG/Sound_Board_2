
const API_ORIGIN = "https://6afcab10892984c4494bd9fb.mockapi.io";
const API_URL = `${API_ORIGIN}`;

const buttonList = document.getElementById("button_list");
const statusMessage = document.getElementById("status_message");

async function loadButtons() {
  const response = await fetch(`${API_URL}/Button`);
  if (!response.ok) {
    throw new Error(`Loading buttons failed with status ${response.status}`);
  }

  const buttons = await response.json();
  if (!Array.isArray(buttons)) {
    throw new Error("The button response is not a list");
  }

  buttonList.replaceChildren();
  buttons
    .slice()
    .sort((a, b) => a.sound.localeCompare(b.sound))
    .forEach((button) => {
      const card = document.createElement("article");
      card.className = "club_card";
      card.style.background = button.button_color || "";
      card.style.color = button.text_color || "";

      const sound = document.createElement("h3");
      sound.textContent = button.sound;
      card.append(sound);
      buttonList.append(card);
    });
}

window.addEventListener("load", async () => {
  try {
    await loadButtons();
  } catch (error) {
    console.error(error);
    statusMessage.textContent = "Could not load buttons. Please try again.";
  }
});
