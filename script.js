const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Clear previous messages
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  nameInput.classList.remove("invalid", "valid");
  emailInput.classList.remove("invalid", "valid");
  messageInput.classList.remove("invalid", "valid");

  let isValid = true;

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const messageValue = messageInput.value.trim();

  // Name validation
  if (nameValue === "") {
    nameError.textContent = "Name is required.";
    nameInput.classList.add("invalid");
    isValid = false;
  } else {
    nameInput.classList.add("valid");
  }

  // Email validation using regex
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValue === "") {
    emailError.textContent = "Email is required.";
    emailInput.classList.add("invalid");
    isValid = false;
  } else if (!emailPattern.test(emailValue)) {
    emailError.textContent = "Please enter a valid email address.";
    emailInput.classList.add("invalid");
    isValid = false;
  } else {
    emailInput.classList.add("valid");
  }

  // Message validation
  if (messageValue === "") {
    messageError.textContent = "Message is required.";
    messageInput.classList.add("invalid");
    isValid = false;
  } else if (messageValue.length < 10) {
    messageError.textContent = "Message should be at least 10 characters.";
    messageInput.classList.add("invalid");
    isValid = false;
  } else {
    messageInput.classList.add("valid");
  }

  // Success message
  if (isValid) {
    successMessage.textContent = "Form submitted successfully!";
    form.reset();

    // Remove success border colors after reset
    nameInput.classList.remove("valid");
    emailInput.classList.remove("valid");
    messageInput.classList.remove("valid");
  }
});