define(function () {
    "use strict";

    return function createColorBox() {
        const container = document.createElement("div");

        container.style.cssText = `
            position: fixed;
            top: 100px;
            right: 25px;
            width: 280px;
            padding: 16px;
            background: white;
            border: 1px solid #ccc;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            z-index: 999999;
            font-family: Arial, sans-serif;
        `;

        const heading = document.createElement("h3");
        heading.textContent = "Color Controller";

        const box = document.createElement("div");
        box.style.cssText = `
            height: 120px;
            margin: 12px 0;
            background-color: #000000;
            border: 1px solid #999;
        `;

        const pickerLabel = document.createElement("label");
        pickerLabel.textContent = "Choose a color: ";
        pickerLabel.style.display = "block";

        const picker = document.createElement("input");
        picker.type = "color";
        picker.value = "#000000";

        const hexLabel = document.createElement("label");
        hexLabel.textContent = " Hex value: ";
        hexLabel.style.display = "block";
        hexLabel.style.marginTop = "10px";

        const hexInput = document.createElement("input");
        hexInput.type = "text";
        hexInput.value = "#000000";
        hexInput.maxLength = 7;
        hexInput.placeholder = "#RRGGBB";

        const message = document.createElement("p");

        function updateColor(color) {
            box.style.backgroundColor = color;
            picker.value = color;
            hexInput.value = color;
            message.textContent = "Current color: " + color;
        }

        picker.addEventListener("input", () => {
            updateColor(picker.value);
        });

        hexInput.addEventListener("input", () => {
            const color = hexInput.value.trim();

            if (/^#[0-9a-fA-F]{6}$/.test(color)) {
                updateColor(color);
            } else {
                message.textContent = "Enter a hex color like #ff0000.";
            }
        });

        pickerLabel.appendChild(picker);
        hexLabel.appendChild(hexInput);
        container.append(heading, box, pickerLabel, hexLabel, message);
        document.body.appendChild(container);

        return function cleanupColorBox() {
            container.remove();
        };
    };
});