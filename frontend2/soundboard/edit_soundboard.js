const API_ORIGIN = "https://6afcab10892984c4494bd9fb.mockapi.io";
const API_URL = `${API_ORIGIN}`;

const soundboardId = new URLSearchParams(window.location.search).get("id");
const form = document.getElementById("soundboard_form");
const nameInput = document.getElementById("name");
const imageInput = document.getElementById("image");
const deleteButton = document.getElementById("delete_button");
const buttonSelect = document.getElementById("button_select");
const addButton = document.getElementById("add_button");
const memberList = document.getElementById("member_list");
const statusMessage = document.getElementById("status_message");

let allButtons = [];
let soundboardButtons = [];

function showError(message, error) {
  console.error(error);
  statusMessage.textContent = message;
}

async function checkResponse(response, action) {
  if (!response.ok) {
    throw new Error(`${action} failed with status ${response.status}`);
  }
  return response;
}

function renderButtons() {
  memberList.replaceChildren();

  soundboardButtons.forEach((id) => {
    const button = allButtons.find((item) => String(item.id) === String(id));
    const item = document.createElement("li");
    const info = document.createElement("span");
    info.className = "member_info";

    if (button?.avatar) {
      const avatar = document.createElement("img");
      avatar.className = "member_avatar";
      avatar.src = button.avatar;
      avatar.alt = "";
      info.append(avatar);
    }

    const sound = document.createElement("span");
    sound.textContent = button?.sound ?? `Button ${id}`;
    info.append(sound);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove_user_button";
    removeButton.dataset.id = String(id);
    removeButton.textContent = "Remove";

    item.append(info, removeButton);
    memberList.append(item);
  });

  buttonSelect.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select a button";
  placeholder.disabled = true;
  placeholder.selected = true;
  buttonSelect.append(placeholder);

  const availableButtons = allButtons
    .slice()
    .sort((a, b) => a.sound.localeCompare(b.sound));
  availableButtons.forEach((button) => {
    const option = document.createElement("option");
    const alreadyAdded = soundboardButtons.includes(String(button.id));
    option.value = String(button.id);
    option.textContent = alreadyAdded
      ? `${button.sound} (already added)`
      : button.sound;
    option.disabled = alreadyAdded;
    buttonSelect.append(option);
  });

  addButton.disabled = !availableButtons.some(
    (button) => !soundboardButtons.includes(String(button.id))
  );
}

async function loadSoundboard() {
  if (!soundboardId) {
    window.location.href = "view_soundboard.html";
    return;
  }

  const [soundboardResponse, buttonsResponse] = await Promise.all([
    fetch(`${API_URL}/Soundboard/${soundboardId}`),
    fetch(`${API_URL}/Button`),
  ]);
  await checkResponse(soundboardResponse, "Loading soundboard");
  await checkResponse(buttonsResponse, "Loading buttons");

  const soundboard = await soundboardResponse.json();
  allButtons = await buttonsResponse.json();
  if (!Array.isArray(allButtons)) {
    throw new Error("The button response is not a list");
  }

  nameInput.value = soundboard.name ?? "";
  imageInput.value = soundboard.image ?? "";
  soundboardButtons = Array.isArray(soundboard.Buttons)
    ? soundboard.Buttons.map(String)
    : [];
  renderButtons();
}

async function saveButtons(buttons) {
  const response = await fetch(`${API_URL}/Soundboard/${soundboardId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ Buttons: buttons }),
  });
  await checkResponse(response, "Saving soundboard buttons");
}

addButton.addEventListener("click", async () => {
  if (!buttonSelect.value) return;

  const updatedButtons = [...soundboardButtons, buttonSelect.value];
  try {
    await saveButtons(updatedButtons);
    soundboardButtons = updatedButtons;
    statusMessage.textContent = "";
    renderButtons();
  } catch (error) {
    showError("Could not add the button. Please try again.", error);
  }
});

memberList.addEventListener("click", async (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest(".remove_user_button");
  if (!button) return;

  const updatedButtons = soundboardButtons.filter(
    (id) => String(id) !== button.dataset.id
  );
  try {
    await saveButtons(updatedButtons);
    soundboardButtons = updatedButtons;
    statusMessage.textContent = "";
    renderButtons();
  } catch (error) {
    showError("Could not remove the button. Please try again.", error);
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    const response = await fetch(`${API_URL}/Soundboard/${soundboardId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: nameInput.value.trim(),
        image: imageInput.value.trim(),
        Buttons: soundboardButtons,
      }),
    });
    await checkResponse(response, "Saving soundboard");
    window.location.href = "view_soundboard.html";
  } catch (error) {
    showError("Could not save the soundboard. Please try again.", error);
  }
});

deleteButton.addEventListener("click", async () => {
  if (!confirm("Delete this soundboard?")) return;

  try {
    const response = await fetch(`${API_URL}/Soundboard/${soundboardId}`, {
      method: "DELETE",
    });
    await checkResponse(response, "Deleting soundboard");
    window.location.href = "view_soundboard.html";
  } catch (error) {
    showError("Could not delete the soundboard. Please try again.", error);
  }
});

window.addEventListener("load", async () => {
  try {
    await loadSoundboard();
  } catch (error) {
    showError("Could not load the soundboard. Please try again.", error);
  }
});
