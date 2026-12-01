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

            const select = document.createElement("select");
            select.innerHTML = `
                <option value="smooth">Smooth line</option>
                <option value="line">Line</option>
            `;

            const status = document.createElement("span");
            status.style.marginLeft = "10px";

            panel.append(label, select, status);
            document.body.appendChild(panel);
            this.panel = panel;

            if (!smoothChart || !lineChart) {
                status.textContent =
                    `Chart not found: ${!smoothChart ? "Smooth line" : "Line"}`;
                return;
            }

            const showSelectedChart = () => {
                try {
                    const showSmooth = select.value === "smooth";

                    smoothChart.setDisplay(showSmooth);
                    lineChart.setDisplay(!showSmooth);

                    status.textContent =
                        "Showing " + (showSmooth ? "Smooth line" : "Line");
                } catch (error) {
                    status.textContent = error.message || String(error);
                    console.error("[Chart selector]", error);
                }
            };

            select.addEventListener("change", showSelectedChart);

            // Start with the Smooth line chart visible.
            select.value = "smooth";
            showSelectedChart();
        }

        destroy() {
            this.panel?.remove();
        }
    }

    return PageModule;
});