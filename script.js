const form = document.querySelector("signup-form");
const emailInput = form.querySelector("input");
const button = frameElement.querySelector("button");

const successMessage = document.createElement("p");
successMessage.textContent = "Thank You ! You will receive notification when we launch";
successMessage.style.margintop = "1rem";
successMessage.style.fontSize = "0.85rem";
successMessage.style.color = "3a2a1a";
successMessage.style.opacity = "0";
successMessage.style.transition = "opacity 0.4s ease";

form.appendChild(successMessage);

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (!email || !email.includes("@")) {

        button.textContent = "Invalid email";
        button.style.background = "#b03a2e";

        setTimeout(() => {
            button.textContent = "Notify Me";
            button.style.background = "";

        }, 1500);
        return;
    }
    button.textContent = " Added";
    button.style.background = "#2e7d32";
    button.disabled = true;
    successMessage.style.opacity = "1";
    setTimeout(() => {
        emailInput.value = "";
    }, 300);


});




