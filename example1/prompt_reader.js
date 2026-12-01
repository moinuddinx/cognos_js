define(function () {
    "use strict";

    return function createPromptReader(oPage) {
        const container = document.createElement("div");

        container.style.cssText = `
            position: fixed;
            top: 300px;
            right: 25px;
            width: 340px;
            padding: 16px;
            background: white;
            border: 1px solid #ccc;
            z-index: 999999;
            font-family: Arial;
        `;

        const heading = document.createElement("h3");
        heading.textContent = "Cognos Prompt Inspector";

        const button = document.createElement("button");
        button.textContent = "Read Prompt Values";

        const output = document.createElement("pre");
        output.style.cssText = "max-height:300px;overflow:auto;";

        button.addEventListener("click", () => {
            try {
                const controls = oPage.getAllPromptControls();

                const results = controls.map(control => ({
                    name: control.getName(),
                    values: control.getValues()
                }));

                output.textContent = JSON.stringify(results, null, 2);
                console.log("Cognos prompts:", results);
            } catch (error) {
                output.textContent = error.stack || error.message;
            }
        });

        container.append(heading, button, output);
        document.body.appendChild(container);

        return () => container.remove();
    };
});