// Cognos CustomControlModule modeled on the AppBar pattern.
// Add a Custom Control to the report, point Module path to this file, then
// configure Views with labels and the names of the report controls to show.
// Example configuration:
// {
//   "Views": [
//     { "Label": "Credits", "Control": "credits_view", "Selected": true },
//     { "Label": "Grade points", "Control": "grade_points_view" }
//   ],
//   "Orientation": "horizontal"
// }
// Each target should be a Block (or other displayable Cognos control). The
// example4 report currently has one visualization; author the named views first.
define(function () {
    "use strict";

    class CardViewSwitcher {
        draw(oControlHost) {
            this.container = oControlHost.container;
            this.page = oControlHost.page;
            const config = oControlHost.configuration || {};
            this.config = config;
            const views = Array.isArray(config.Views) ? config.Views : [];

            if (!this.container || !this.page) {
                console.error("[Card view switcher] Cognos control host is incomplete.");
                return;
            }

            this.targets = views.map(view => ({
                label: String(view.Label || view.Control || "View"),
                name: String(view.Control || ""),
                selected: Boolean(view.Selected)
            }));

            
            const missingName = this.targets.findIndex(view => !view.name);
            if (!this.targets.length || missingName !== -1) {
                this.showMessage("Configure Views with a Label and Control name.");
                return;
            }

            this.controls = this.targets.map(view =>
                this.page.getControlByName(view.name)
            );

            const invalidIndex = this.controls.findIndex(control =>
                !control || typeof control.setDisplay !== "function"
            );
            if (invalidIndex !== -1) {
                this.showMessage(
                    'Cannot find a displayable Cognos control named "' +
                    this.targets[invalidIndex].name + '".'
                );
                return;
            }

            this.selectedIndex = this.targets.findIndex(view => view.selected);
            if (this.selectedIndex < 0) this.selectedIndex = 0;

            this.container.replaceChildren();
            this.container.classList.add("cognos-view-switcher");
            this.container.setAttribute("role", "group");
            this.container.setAttribute("aria-label", "Report view selector");
            Object.assign(this.container.style, {
                display: "flex",
                gap: "8px",
                padding: "8px",
                background: config["Background color"] || "#323232",
                flexDirection:
                    config.Orientation === "vertical" ? "column" : "row",
                justifyContent: config.Align || "flex-start"
            });
            this.container.classList.add(
                config.Orientation === "vertical" ? "vertical" : "horizontal"
            );

            this.buttons = this.targets.map((view, index) => {
                const button = document.createElement("button");
                button.type = "button";
                button.textContent = view.label;
                button.className = "cognos-view-switcher-button";
                Object.assign(button.style, {
                    padding: "8px 12px",
                    border: "0",
                    borderBottom: "3px solid transparent",
                    background: "transparent",
                    color: config.Fill || "#b8c0c0",
                    cursor: "pointer",
                    font: "inherit"
                });
                button.addEventListener("click", () => this.select(index));
                this.container.appendChild(button);
                return button;
            });

            this.select(this.selectedIndex);
        }

        select(index) {
            this.controls.forEach((control, i) => {
                control.setDisplay(i === index);
                this.buttons[i].classList.toggle("selected", i === index);
                this.buttons[i].setAttribute("aria-pressed", String(i === index));
                this.buttons[i].style.color = i === index
                    ? (this.config["Selection fill"] || "#fff")
                    : (this.config.Fill || "#b8c0c0");
                this.buttons[i].style.borderBottomColor = i === index
                    ? (this.config["Selection border color"] || "#5aa700")
                    : "transparent";
                this.buttons[i].style.backgroundColor = i === index
                    ? (this.config["Selection background color"] || "#2e2e2e")
                    : "transparent";
            });
            this.selectedIndex = index;
        }

        showMessage(message) {
            this.container.replaceChildren();
            const note = document.createElement("p");
            note.textContent = message;
            this.container.appendChild(note);
            console.warn("[Card view switcher] " + message);
        }

        destroy() {
            this.container?.replaceChildren();
            this.buttons = [];
            this.controls = [];
        }
    }

    return CardViewSwitcher;
});
