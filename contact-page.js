// contact form – check the fields, then flip over to the thank you view

(function () {
  const form = document.getElementById("contact-form");
  const formPanel = document.getElementById("contact-form-panel");
  const thanksPanel = document.getElementById("contact-thanks");
  const againButton = document.getElementById("contact-again");

  // nothing to do if this script somehow loads on another page
  if (!form || !formPanel || !thanksPanel) {
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[+\d][\d\s()-]{5,}$/;

  // puts an error under the field, or clears it if message is empty
  function showFieldError(input, message) {
    let error = input.nextElementSibling;

    if (!error || !error.classList.contains("field-error")) {
      error = document.createElement("p");
      error.className = "field-error";
      error.id = `${input.id}-error`;
      input.insertAdjacentElement("afterend", error);
      input.setAttribute("aria-describedby", error.id);
    }

    error.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function clearFieldError(input) {
    showFieldError(input, "");
  }

  function validateForm() {
    const nameInput = form.elements.name;
    const emailInput = form.elements.email;
    const phoneInput = form.elements.phone;
    const messageInput = form.elements.message;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const message = messageInput.value.trim();

    const nameOk = name !== "";
    const emailOk = emailPattern.test(email);
    const phoneOk = phonePattern.test(phone);
    const messageOk = message.length >= 5;

    showFieldError(nameInput, nameOk ? "" : "Please write your name.");
    showFieldError(emailInput, emailOk ? "" : "Please write a valid email address.");
    showFieldError(phoneInput, phoneOk ? "" : "Please write a valid phone number.");
    showFieldError(
      messageInput,
      messageOk ? "" : "Please write a short message (at least 5 characters)."
    );

    // jump to the first broken field so it's obvious what to fix
    if (!nameOk) {
      nameInput.focus();
    } else if (!emailOk) {
      emailInput.focus();
    } else if (!phoneOk) {
      phoneInput.focus();
    } else if (!messageOk) {
      messageInput.focus();
    }

    return nameOk && emailOk && phoneOk && messageOk;
  }

  function showThanks() {
    formPanel.hidden = true;
    thanksPanel.hidden = false;
  }

  // bring the form back if they want to send another one
  function showFormAgain() {
    thanksPanel.hidden = true;
    formPanel.hidden = false;
    form.reset();
    ["name", "email", "phone", "message"].forEach(function (fieldName) {
      clearFieldError(form.elements[fieldName]);
    });
    form.elements.name.focus();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stay on the page, no real backend yet
    if (!validateForm()) {
      return;
    }
    showThanks();
  });

  // clear the red error as soon as they start typing again
  form.addEventListener("input", function (event) {
    const input = event.target;
    if (!(input instanceof HTMLElement)) {
      return;
    }
    if (!input.matches("input, textarea")) {
      return;
    }
    if (input.getAttribute("aria-invalid") === "true") {
      clearFieldError(input);
    }
  });

  againButton?.addEventListener("click", showFormAgain);
})();
