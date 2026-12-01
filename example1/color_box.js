define(function () {
    "use strict";

    return function createColorBox() {
        const container = document.createElement("div");

        container.style.cssText = `
            position: fixed;
            top: 100px;
            right: 25px;
            width: 260px;
            padding: 16px;
            background: white;
            border: 1px solid #ccc;
            z-index: 999999;
            font-family: Arial;
        `;

        const heading = document.createElement("h3");
        heading.textContent = "Color Controller";

        const box = document.createElement("div");
        box.style.cssText =
            "height:120px;background:#000000;margin:12px 0;";

        const input = document.createElement("input");
        input.value = "#000000";
        input.placeholder = "#FF0000";

        const message = document.createElement("p");

        input.addEventListener("input", () => {
            const color = input.value.trim();

            if (/^#[0-9a-fA-F]{6}$/.test(color)) {
                box.style.backgroundColor = color;
                message.textContent = "Color updated: " + color;
            } else {
                message.textContent = "Invalid hex color";
            }
        });

        container.append(heading, box, input, message);
        document.body.appendChild(container);

        return () => container.remove();
    };
});