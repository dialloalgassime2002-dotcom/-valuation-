const display = document.getElementById("display");
const buttonsContainer = document.getElementById("buttons");

for (let i = 0; i <= 10; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;

    btn.addEventListener("click", () => {
        display.textContent = i;

        document.querySelectorAll("button").forEach(button => {
            button.classList.remove("active");
        });

        btn.classList.add("active");
    });

    buttonsContainer.appendChild(btn);
}