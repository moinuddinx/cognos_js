define(function () {
    "use strict";

    return function () {
        var panel;

        return {
            load: function (oPage) {
                console.log("Sales Page Module loaded!");

                panel = document.createElement("div");
                panel.id = "sales-js-panel";

                panel.style.cssText = `
                    position: fixed;
                    right: 25px;
                    bottom: 25px;
                    padding: 18px;
                    background: white;
                    border: 2px solid #0f62fe;
                    border-radius: 8px;
                    z-index: 99999;
                    font-family: Arial;
                    box-shadow: 0 2px 8px #999;
                `;

                panel.innerHTML = `
                    <strong>Sales JavaScript Test</strong>
                    <p>AMD module successfully loaded!</p>
                    <button id="sales-test-btn">
                        Test Interaction
                    </button>
                    <p id="sales-result">Waiting...</p>
                `;

                document.body.appendChild(panel);

                panel.querySelector("#sales-test-btn")
                    .addEventListener("click", function () {
                        panel.querySelector("#sales-result").textContent =
                            "Button clicked successfully!";
                    });
            },

            destroy: function (oPage) {
                if (panel) {
                    panel.remove();
                    panel = null;
                }
            }
        };
    };
});
