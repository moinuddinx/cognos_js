
define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            const smoothChart = oPage.getControlByName("Smooth line");
            const lineChart = oPage.getControlByName("Line");

            if (!smoothChart || !lineChart) {
                console.error("Could not find both chart controls.");
                return;
            }

            const container = document.createElement("div");

            container.style.cssText = `
                padding: 12px;
                margin-bottom: 12px;
                font-family: Arial, sans-serif;
            `;

            const label = document.createElement("label");
            label.textContent = "Select chart: ";
            label.style.marginRight = "10px";

            const dropdown = document.createElement("select");

            dropdown.innerHTML = `
                <option value="smooth">Smooth Line</option>
                <option value="line">Line</option>
            `;

            dropdown.style.cssText = `
                padding: 8px;
                min-width: 160px;
            `;

            function updateChart() {
                const selected = dropdown.value;

                smoothChart.setDisplay(selected === "smooth");
                lineChart.setDisplay(selected === "line");
            }

            dropdown.addEventListener("change", updateChart);

            container.append(label, dropdown);

            document.body.prepend(container);

            // Initially show Smooth Line only.
            updateChart();

            this.container = container;
        }

        destroy() {
            this.container?.remove();
        }
    }

    return PageModule;
});
