// PageModule example for hiding/showing example4's dual-axis chart.
// In Report Authoring, set the chart control's Name to "enrollment_chart",
// then reference this module in the page's Page module property.
define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            this.chart = oPage.getControlByName("enrollment_chart");
            this.button = document.createElement("button");
            this.button.type = "button";
            this.button.textContent = "Hide enrollment chart";
            this.button.setAttribute("aria-pressed", "true");
            Object.assign(this.button.style, {
                position: "fixed",
                top: "16px",
                right: "16px",
                zIndex: "999999",
                padding: "8px 12px"
            });

            this.handleClick = () => this.toggleChart();
            this.button.addEventListener("click", this.handleClick);
            document.body.appendChild(this.button);

            if (!this.chart || typeof this.chart.setDisplay !== "function" ||
                typeof this.chart.getDisplay !== "function") {
                this.button.disabled = true;
                this.button.textContent = 'Name the chart control "enrollment_chart"';
                console.warn(
                    '[Chart visibility] Could not find a displayable control named "enrollment_chart".'
                );
            } else {
                this.updateButton(this.chart.getDisplay());
            }
        }

        toggleChart() {
            const showing = this.chart.getDisplay();
            this.chart.setDisplay(!showing);
            this.updateButton(!showing);
        }

        updateButton(showing) {
            this.button.textContent = showing
                ? "Hide enrollment chart"
                : "Show enrollment chart";
            this.button.setAttribute("aria-pressed", String(showing));
        }

        destroy() {
            this.button?.removeEventListener("click", this.handleClick);
            this.button?.remove();
        }
    }

    return PageModule;
});
