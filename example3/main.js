define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            this.oPage = oPage;
            this.panel = document.createElement("div");
            this.panel.style.cssText = `
                position: fixed;
                top: 20px;
                right: 25px;
                z-index: 999999;
                width: 440px;
                padding: 14px;
                background: white;
                border: 1px solid #999;
                border-radius: 6px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
                font: 14px Arial, sans-serif;
            `;

            const label = document.createElement("label");
            label.textContent = "Chart type: ";

            this.select = document.createElement("select");
            this.select.innerHTML = `
                <option value="Smooth line">Smooth line</option>
                <option value="Line">Line</option>
            `;

            this.output = document.createElement("pre");
            this.output.style.cssText = `
                margin: 10px 0 0;
                max-height: 220px;
                overflow: auto;
                white-space: pre-wrap;
                font: 12px monospace;
            `;

            this.panel.append(label, this.select, this.output);
            document.body.appendChild(this.panel);

            this.inspectAndSwitch();

            this.handleChange = () => this.inspectAndSwitch();
            this.select.addEventListener("change", this.handleChange);
        }

        inspectAndSwitch() {
            try {
                const page = this.oPage;

                const smoothMatches = page.getControlsByName("Smooth line");
                const lineMatches = page.getControlsByName("Line");

                const visualizations = page.getControlsByNodeName("viz");

                const smoothChart = smoothMatches[0];
                const lineChart = lineMatches[0];

                const found = visualizations.map(control => ({
                    name: control.name,
                    nodeName: control.nodeName
                }));

                if (!smoothChart || !lineChart) {
                    this.output.textContent =
                        "Chart lookup failed.\n\n" +
                        `Smooth line matches: ${smoothMatches.length}\n` +
                        `Line matches: ${lineMatches.length}\n\n` +
                        "Visualizations exposed by Cognos:\n" +
                        (found.length
                            ? JSON.stringify(found, null, 2)
                            : "No controls found for node name 'viz'.");
                    return;
                }

                const selectedName = this.select.value;

                smoothChart.setDisplay(selectedName === "Smooth line");
                lineChart.setDisplay(selectedName === "Line");

                this.output.textContent =
                    `Showing: ${selectedName}\n\n` +
                    `Smooth line: ${smoothChart.name} (${smoothChart.nodeName})\n` +
                    `Line: ${lineChart.name} (${lineChart.nodeName})`;
            } catch (error) {
                this.output.textContent =
                    "Chart switch failed:\n\n" +
                    (error.stack || error.message || String(error));

                console.error("[Cognos chart switch]", error);
            }
        }

        destroy() {
            this.select?.removeEventListener("change", this.handleChange);
            this.panel?.remove();
        }
    }

    return PageModule;
});