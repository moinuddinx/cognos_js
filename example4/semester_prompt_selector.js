// Cognos PageModule for a value prompt on the Semester data item.
// Add a value prompt named "semester_prompt" with parameter Semester, then
// reference this module from the page. The report XML currently has no prompt.
define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            this.prompt = oPage.getControlByName("semester_prompt");
            if (!this.prompt || typeof this.prompt.getValues !== "function" ||
                typeof this.prompt.setValues !== "function") {
                console.warn(
                    '[Semester selector] Add a value prompt named "semester_prompt".'
                );
                return;
            }

            this.root = document.createElement("div");
            this.root.setAttribute("aria-label", "Semester selection");
            this.select = document.createElement("select");
            this.applyButton = document.createElement("button");
            this.applyButton.type = "button";
            this.applyButton.textContent = "Apply semester";
            this.status = document.createElement("span");
            this.status.setAttribute("aria-live", "polite");

            this.populateOptions();
            this.applySelection = () => this.applySelectedSemester();
            this.applyButton.addEventListener("click", this.applySelection);
            this.root.append(this.select, this.applyButton, this.status);
            document.body.appendChild(this.root);
        }

        populateOptions() {
            const values = this.prompt.getValues(true);
            this.select.replaceChildren();

            values.forEach(value => {
                const option = document.createElement("option");
                option.value = String(value.use);
                option.textContent = String(value.display ?? value.use);
                this.select.appendChild(option);
            });

            const selected = this.prompt.getValues();
            if (selected.length) this.select.value = String(selected[0].use);

            if (!values.length) {
                this.status.textContent = "No semester options are available.";
                this.applyButton.disabled = true;
            }
        }

        applySelectedSemester() {
            const option = this.select.selectedOptions[0];
            if (!option) return;

            this.prompt.setValues([{
                use: option.value,
                display: option.textContent
            }]);
            this.status.textContent =
                "Selected " + option.textContent + ". Submit the report prompt to refresh the chart.";
        }

        destroy() {
            this.applyButton?.removeEventListener("click", this.applySelection);
            this.root?.remove();
        }
    }

    return PageModule;
});
