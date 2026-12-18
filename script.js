// Backend URL. Change this to your live backend URL after deploying.
const API_URL = "http://127.0.0.1:8000";

const form = document.getElementById("customer-form");
const message = document.getElementById("form-message");
const submitBtn = document.getElementById("submit-btn");

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

function clearErrors() {
  form.querySelectorAll("input").forEach((input) => input.classList.remove("invalid"));
}

function validate(data) {
  const errors = [];

  if (data.name.length < 2) errors.push("name");
  if (!/^[6-9]\d{9}$/.test(data.phone)) errors.push("phone");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push("email");
  if (!data.district) errors.push("district");
  if (!data.state) errors.push("state");

  return errors;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors();

  const data = {
    name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    email: form.email.value.trim(),
    district: form.district.value.trim(),
    state: form.state.value.trim(),
  };

  const errors = validate(data);
  if (errors.length > 0) {
    errors.forEach((field) => form[field].classList.add("invalid"));
    form[errors[0]].focus();
    showMessage("Please check the highlighted fields. Phone must be a 10-digit number.", "error");
    return;
  }

  submitBtn.disabled = true;
  showMessage("Saving your details...", "");

  try {
    const response = await fetch(`${API_URL}/register/customer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    form.reset();
    showMessage("Thank you. You are registered and our team will contact you.", "ok");
  } catch (error) {
    console.error(error);
    showMessage("Could not register right now. Check that the backend is running and try again.", "error");
  } finally {
    submitBtn.disabled = false;
  }
});