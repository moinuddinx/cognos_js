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

            ["Smooth line", "Line"].forEach(name => {
                const option = document.createElement("option");
                option.value = name;
                option.textContent = name;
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

            this.handleChange = () => this.switchChart();
            this.select.addEventListener("change", this.handleChange);

            this.select.value = "Smooth line";
            this.switchChart();
        }

        getControlsByName(name) {
            try {
                return Array.from(this.page.getControlsByName(name) || []);
            } catch (error) {
                return [];
            }
        }

        getControlsByNodeName(nodeName) {
            try {
                return Array.from(
                    this.page.getControlsByNodeName(nodeName) || []
                );
            } catch (error) {
                return [];
            }
        }

        describe(control) {
            if (!control) return "No usable control object found.";

            return JSON.stringify({
                name: control.name,
                nodeName: control.nodeName,
                setDisplay: typeof control.setDisplay,
                setVisible: typeof control.setVisible,
                hasElement: Boolean(control.element),
                elementTag: control.element?.tagName || null
            }, null, 2);
        }

        findChart(name, nodeControls) {
            const namedControls = this.getControlsByName(name);
            const namedMatch = namedControls.find(Boolean);

            if (namedMatch) {
                return { control: namedMatch, matches: namedControls };
            }

            const nodeMatch = nodeControls.find(control =>
                control && control.name === name
            );

            return { control: nodeMatch, matches: namedControls };
        }

        setControlDisplay(control, visible) {
            if (typeof control.setDisplay === "function") {
                control.setDisplay(visible);
                return;
            }

            if (typeof control.setVisible === "function") {
                control.setVisible(visible);
                return;
            }

            if (control.element?.style) {
                control.element.style.display = visible ? "" : "none";
                return;
            }

            throw new Error(
                `Control "${control.name}" has no setDisplay(), setVisible(), or usable element.style.`
            );
        }

        switchChart() {
            const nodeControls = [
                ...this.getControlsByNodeName("viz"),
                ...this.getControlsByNodeName("vizControl")
            ];

            const smoothResult = this.findChart("Smooth line", nodeControls);
            const lineResult = this.findChart("Line", nodeControls);

            const smoothChart = smoothResult.control;
            const lineChart = lineResult.control;

            if (!smoothChart || !lineChart) {
                this.output.textContent =
                    "Could not resolve both chart controls.\n\n" +
                    `Smooth line matches: ${smoothResult.matches.length}\n` +
                    this.describe(smoothChart) +
                    "\n\n" +
                    `Line matches: ${lineResult.matches.length}\n` +
                    this.describe(lineChart) +
                    "\n\n" +
                    `Visualization controls found: ${nodeControls.length}\n` +
                    nodeControls.map(control => this.describe(control)).join("\n\n");
                return;
            }

            try {
                const showSmooth = this.select.value === "Smooth line";

                this.setControlDisplay(smoothChart, showSmooth);
                this.setControlDisplay(lineChart, !showSmooth);

                this.output.textContent =
                    `Showing: ${this.select.value}\n\n` +
                    "Smooth line:\n" + this.describe(smoothChart) +
                    "\n\nLine:\n" + this.describe(lineChart);
            } catch (error) {
                this.output.textContent =
                    "Chart switch failed:\n\n" +
                    (error.stack || error.message || String(error));

                console.error("[Cognos chart selector]", error);
            }
        }

        destroy() {
            this.select?.removeEventListener("change", this.handleChange);
            this.panel?.remove();
        }
    }

    return PageModule;
});