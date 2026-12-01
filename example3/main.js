define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            this.page = oPage;

            const panel = document.createElement("div");
            panel.style.cssText = `
                position: fixed;
                top: 20px;
                right: 25px;
                z-index: 999999;
                width: 480px;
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

            [
                ["Smooth line", "Smooth line"],
                ["Line", "Line"]
            ].forEach(([value, text]) => {
                const option = document.createElement("option");
                option.value = value;
                option.textContent = text;
                this.select.appendChild(option);
            });

            this.output = document.createElement("pre");
            this.output.style.cssText = `
                margin: 10px 0 0;
                max-height: 240px;
                overflow: auto;
                white-space: pre-wrap;
                font: 12px monospace;
            `;

            panel.append(label, this.select, this.output);
            document.body.appendChild(panel);
            this.panel = panel;

            this.select.addEventListener("change", this.handleChange = () => {
                this.switchChart();
            });

            this.switchChart();
        }

        getControls(method, name) {
            try {
                return Array.from(this.page[method](name) || []);
            } catch (error) {
                return [];
            }
        }

        switchChart() {
            const smoothMatches = this.getControls("getControlsByName", "Smooth line");
            const lineMatches = this.getControls("getControlsByName", "Line");

            const vizControls = [
                ...this.getControls("getControlsByNodeName", "viz"),
                ...this.getControls("getControlsByNodeName", "vizControl")
            ];

            const smoothChart = smoothMatches.find(Boolean) ||
                vizControls.find(control => control?.name === "Smooth line");

            const lineChart = lineMatches.find(Boolean) ||
                vizControls.find(control => control?.name === "Line");

            const describe = control => control ? {
                name: control.name,
                nodeName: control.nodeName,
                setDisplay: typeof control.setDisplay,
                setVisible: typeof control.setVisible,
                hasElement: Boolean(control.element)
            } : null;

            if (!smoothChart || !lineChart) {
                this.output.textContent =
                    "Chart lookup failed.\n\n" +
                    `Smooth line matches: ${smoothMatches.length}\n` +
                    `Line matches: ${lineMatches.length}\n\n` +
                    "Smooth line control:\n" +
                    JSON.stringify(describe(smoothChart), null, 2) +
                    "\n\nLine control:\n" +
                    JSON.stringify(describe(lineChart), null, 2) +
                    "\n\nVisualization controls found:\n" +
                    (vizControls.length
                        ? JSON.stringify(vizControls.map(describe), null, 2)
                        : "None for node names 'viz' or 'vizControl'.");
                return;
            }

            try {
                const showSmooth = this.select.value === "Smooth line";

                if (typeof smoothChart.setDisplay !== "function") {
                    throw new Error(
                        `Smooth line has no setDisplay method. Found: ${typeof smoothChart.setDisplay}`
                    );
                }

                if (typeof lineChart.setDisplay !== "function") {
                    throw new Error(
                        `Line has no setDisplay method. Found: ${typeof lineChart.setDisplay}`
                    );
                }

                smoothChart.setDisplay(showSmooth);
                lineChart.setDisplay(!showSmooth);

                this.output.textContent =
                    `Showing: ${showSmooth ? "Smooth line" : "Line"}\n\n` +
                    "Smooth line control:\n" +
                    JSON.stringify(describe(smoothChart), null, 2) +
                    "\n\nLine control:\n" +
                    JSON.stringify(describe(lineChart), null, 2);
            } catch (error) {
                this.output.textContent =
                    "Chart switch failed:\n\n" +
                    (error.stack || error.message || String(error));

                console.error("[Cognos chart selector]", error);
            }
        }

        destroy() {
            if (this.select && this.handleChange) {
                this.select.removeEventListener("change", this.handleChange);
            }

            this.panel?.remove();
        }
    }

    return PageModule;
});