  const API_ORIGIN = "https://6afcab10892984c4494bd9fb.mockapi.io";
  const API_URL = `${API_ORIGIN}`;

const form = document.getElementById("button_form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const sound = form.sound.value.trim();
  const newButton = {
    sound,
    button_color: form.button_color.value,
    text_color: form.text_color.value,
  };

  const response = await fetch(`${API_URL}/Button`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newButton),
  });

  if (!response.ok) {
    throw new Error(`Creating button failed with status ${response.status}`);
  }

  window.location.href = "list_button.html";
});

