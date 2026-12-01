define(function () {
    "use strict";

    return function createColorBox(oPage) {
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
        heading.textContent = "Prompt Color Preview";

        const box = document.createElement("div");
        box.style.cssText = `
            height: 120px;
            margin: 12px 0;
            background-color: #000000;
            border: 1px solid #999;
        `;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Apply Cognos prompt color";

        const message = document.createElement("p");
        message.textContent = "Enter a color in the Cognos prompt, then click Apply.";

        button.addEventListener("click", () => {
            try {
                const prompt = oPage
                    .getAllPromptControls()
                    .find(control => control.parameter === "input_color");

                if (!prompt) {
                    message.textContent = 'Prompt parameter "input_color" was not found.';
                    return;
                }

                const values = prompt.getValues();
                const color = values?.[0]?.use;

                if (!color || !/^#[0-9a-fA-F]{6}$/.test(color)) {
                    message.textContent = "Enter a valid color such as #aabbcc in the Cognos prompt.";
                    return;
                }

                box.style.backgroundColor = color;
                message.textContent = "Box color updated to " + color;
            } catch (error) {
                message.textContent = "Could not read the Cognos prompt value.";
                console.error("[Prompt Color Preview]", error);
            }
        });

        container.append(heading, box, button, message);
        document.body.appendChild(container);

        return function cleanupColorBox() {
            container.remove();
        };
    };
});