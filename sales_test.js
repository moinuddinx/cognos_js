
define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            console.log("Sales Page Module loaded!");

            const panel = document.createElement("div");

            panel.id = "sales-js-panel";
            panel.style.cssText = `
                position: fixed;
                right: 25px;
                bottom: 25px;
                padding: 18px;
                background: white;
                border: 2px solid #0f62fe;
                border-radius: 8px;
                z-index: 999999;
                font-family: Arial;
            `;

            panel.innerHTML = `
                <strong>Sales JavaScript Test</strong>
                <p>AMD module successfully loaded!</p>
                <button id="sales-test-btn">Test Interaction</button>
                <p id="sales-result">Waiting...</p>
            `;

            document.body.appendChild(panel);

            panel.querySelector("#sales-test-btn")
                .addEventListener("click", () => {
                    panel.querySelector("#sales-result").textContent =
                        "Button clicked successfully!";
                });

            this.panel = panel;
        }

        destroy(oPage) {
            this.panel?.remove();
            this.panel = null;
        }
    }

    return PageModule;
});
