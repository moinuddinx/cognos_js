define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            const smoothChart = oPage.getControlByName("Smooth line");
            const lineChart = oPage.getControlByName("Line");

            const panel = document.createElement("div");
            panel.style.cssText = `
                position: fixed;
                top: 20px;
                right: 25px;
                z-index: 999999;
                padding: 12px 16px;
                background: white;
                border: 1px solid #ccc;
                border-radius: 6px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
                font: 14px Arial, sans-serif;
            `;

            const label = document.createElement("label");
            label.textContent = "Chart type: ";
            label.htmlFor = "chart-type-selector";

            const select = document.createElement("select");
            select.id = "chart-type-selector";

            [
                { value: "smooth", text: "Smooth line" },
                { value: "line", text: "Line" }
            ].forEach(optionData => {
                const option = document.createElement("option");
                option.value = optionData.value;
                option.textContent = optionData.text;
                select.appendChild(option);
            });

            const status = document.createElement("span");
            status.style.marginLeft = "10px";

            select.addEventListener("change", () => {
                try {
                    const showSmooth = select.value === "smooth";

                    smoothChart.setVisible(showSmooth);
                    lineChart.setVisible(!showSmooth);

                    status.textContent = "Showing " +
                        (showSmooth ? "Smooth line" : "Line");
                } catch (error) {
                    status.textContent = "Could not switch charts";
                    console.error("[Chart selector]", error);
                }
            });

            panel.append(label, select, status);
            document.body.appendChild(panel);
            this.panel = panel;

            if (!smoothChart || !lineChart) {
                status.textContent = "Chart control not found";
                return;
            }

            select.value = "smooth";
            smoothChart.setVisible(true);
            lineChart.setVisible(false);
            status.textContent = "Showing Smooth line";
        }

        destroy() {
            this.panel?.remove();
        }
    }

    return PageModule;
});