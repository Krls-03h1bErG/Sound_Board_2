  const API_ORIGIN = "https://6afcab10892984c4494bd9fb.mockapi.io";
  const API_URL = `${API_ORIGIN}`;

const form = document.getElementById("Button_form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = form.name.value.trim();
  const newButton = {
    name,
    email: form.email.value.trim(),
    avatar:
      form.avatar.value.trim() ||
      `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name)}`,
  };

  await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newButton),
  });
  window.location.href = "list_button.html";
});

