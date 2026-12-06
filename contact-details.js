// 3.3: Booking step 2, name + e-mail + phone with validation

function createContactFields() {
    const fields = document.createDocumentFragment();
    fields.append(
        createField("booking-name", "name", "Name", "text", "name"),
        createField("booking-email", "email", "E-mail", "email", "email"),
        createField("booking-phone", "phone", "Phone", "tel", "tel")
    );
    return fields;
}

function createField(id, name, labelText, type, autocomplete) {
    const wrapper = document.createElement("div");
    wrapper.className = "contact-field";

    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText;

    const input = document.createElement("input");
    input.id = id;
    input.name = name;
    input.type = type;
    input.autocomplete = autocomplete;
    input.required = true;

    wrapper.append(label, input);
    return wrapper;
}

// returns true if all fields are ok, otherwise shows the errors
function validateContactDetails(form) {
    const nameInput = form.elements.name;
    const emailInput = form.elements.email;
    const phoneInput = form.elements.phone;
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[+\d][\d\s()-]{5,}$/;

    const nameOk = name !== "";
    const emailOk = emailPattern.test(email);
    const phoneOk = phonePattern.test(phone);

    showFieldError(nameInput, nameOk ? "" : "Please write your name.");
    showFieldError(emailInput, emailOk ? "" : "Please write a valid e-mail address.");
    showFieldError(phoneInput, phoneOk ? "" : "Please write a valid phone number.");

    if (!nameOk) {
        nameInput.focus();
    } else if (!emailOk) {
        emailInput.focus();
    } else if (!phoneOk) {
        phoneInput.focus();
    }

    return nameOk && emailOk && phoneOk;
}

// error text right under the input, empty message removes it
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

// remove the error when the user starts typing again
document.addEventListener("input", function (event) {
    const input = event.target;
    if (input.getAttribute && input.getAttribute("aria-invalid") === "true") {
        showFieldError(input, "");
    }
});
