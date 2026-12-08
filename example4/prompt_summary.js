// PageModule example for example4's enrollment report.
// Add a prompt named "semester_prompt" to the report and set its parameter
// to Semester, then reference this module in the page's Page module property.
define(function () {
    "use strict";
 

    
    class PageModule {
        load(oPage) {
            this.prompt = oPage.getControlByName("semester_prompt");
            this.root = document.createElement("aside");
            this.root.setAttribute("aria-live", "polite");
            Object.assign(this.root.style, {
                position: "fixed",
                right: "16px",
                bottom: "16px",
                zIndex: "999999",
                maxWidth: "320px",
                padding: "12px 16px",
                background: "#fff",
                border: "1px solid #bbb",
                borderRadius: "6px",
                boxShadow: "0 2px 8px rgba(0,0,0,.2)",
                font: "14px Arial, sans-serif"
            });

            this.refresh = () => {
                this.output.textContent = this.describeSelection();
            };

            this.output = document.createElement("p");
            this.button = document.createElement("button");
            this.button.type = "button";
            this.button.textContent = "Refresh selection";
            this.button.addEventListener("click", this.refresh);
            this.root.append(this.output, this.button);
            document.body.appendChild(this.root);
            this.refresh();
        }

        describeSelection() {
            if (!this.prompt) {
                return 'Add a Cognos prompt named "semester_prompt" to show the selected semester.';
            }

            if (typeof this.prompt.getValues !== "function") {
                return 'The "semester_prompt" control does not expose getValues().';
            }

            const selected = this.prompt.getValues().map(value => value.display || value.use);
            return selected.length
                ? "Semester: " + selected.join(", ")
                : "Semester: all semesters (no selection)";
        }

        show() {
            this.refresh();
        }

        destroy() {
            this.button?.removeEventListener("click", this.refresh);
            this.root?.remove();
        }
    }

    return PageModule;
});
