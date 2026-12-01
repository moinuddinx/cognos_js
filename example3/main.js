define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            this.oPage = oPage;
            this.buildSelector();
        }

        buildSelector() {
            const panel = document.createElement("div");

            panel.style.cssText = [
                "position:fixed",
                "top:24px",
                "right:24px",
                "z-index:999999",
                "padding:12px 16px",
                "background:#fff",
                "border:1px solid #bbb",
                "border-radius:6px",
                "box-shadow:0 2px 8px rgba(0,0,0,.2)",
                "font:14px Arial,sans-serif"
            ].join(";");

            const label = document.createElement("label");
            label.textContent = "Chart type: ";

            const select = document.createElement("select");
            select.innerHTML =
                '<option value="smooth">Smooth line</option>' +
                '<option value="line">Line</option>';

            const status = document.createElement("span");
            status.style.cssText = "margin-left:12px;color:#333";

            label.appendChild(select);
            panel.append(label, status);
            document.body.appendChild(panel);

            this.panel = panel;
            this.select = select;
            this.status = status;

            select.addEventListener("change", () => {
                this.showChart(select.value);
            });

            // Start with the smooth line chart.
            this.showChart("smooth");
        }

        showChart(chartType) {
            try {
                const lineBlock =
                    this.oPage.getControlByName("line_chart_block");
                const smoothBlock =
                    this.oPage.getControlByName("smooth_line_block");

                if (!lineBlock || !smoothBlock) {
                    const missing = [];
                    if (!lineBlock) missing.push("line_chart_block");
                    if (!smoothBlock) missing.push("smooth_line_block");

                    throw new Error(
                        "Could not find Block control(s): " + missing.join(", ") +
                        ". Check the Block names in the report."
                    );
                }

                if (
                    typeof lineBlock.setDisplay !== "function" ||
                    typeof smoothBlock.setDisplay !== "function"
                ) {
                    throw new Error(
                        "The named controls were found, but setDisplay() is unavailable. " +
                        "Confirm both are Cognos Block controls."
                    );
                }

                const showSmooth = chartType === "smooth";

                smoothBlock.setDisplay(showSmooth);
                lineBlock.setDisplay(!showSmooth);

                this.status.textContent =
                    "Showing " + (showSmooth ? "Smooth line" : "Line");
                this.status.style.color = "#176b2c";
            } catch (error) {
                this.status.textContent = error.message || String(error);
                this.status.style.color = "#b00020";
                console.error("[Chart switcher]", error);
            }
        }

        destroy() {
            this.panel?.remove();
        }
    }

    return PageModule;
});