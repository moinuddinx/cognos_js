define(function () {
    "use strict";

    class PageModule {
        load() {
            this.panel = document.createElement("section");
            this.panel.setAttribute("aria-live", "polite");

            Object.assign(this.panel.style, {
                position: "fixed",
                right: "16px",
                bottom: "16px",
                width: "340px",
                maxHeight: "300px",
                overflow: "auto",
                padding: "16px",
                background: "#202124",
                color: "#fff",
                zIndex: "999999",
                font: "14px Arial, sans-serif",
                borderRadius: "8px",
                boxShadow: "0 4px 16px rgba(0,0,0,.35)"
            });

            document.body.appendChild(this.panel);
            this.showMessage("Chart details", "Click a chart point to inspect it.");

            this.handleClick = (event) => {
                if (this.panel.contains(event.target)) return;

                const svg = event.target.closest?.("svg");
                if (!svg) return;

                // Prefer an accessible point or mark over a line or grid element.
                const point = event.target.closest?.(
                    'circle, [role="graphics-symbol"], [aria-label], [data-value]'
                );
                const target = point && svg.contains(point) ? point : event.target;

                // Give Cognos a moment to render its native tooltip after the click.
                window.setTimeout(() => {
                    const tooltip = this.findVisibleTooltip();
                    const label =
                        target.getAttribute?.("aria-label") ||
                        target.querySelector?.("title")?.textContent?.trim() ||
                        target.getAttribute?.("title") ||
                        "";

                    this.showDetails({
                        label,
                        tooltip,
                        tag: target.tagName?.toLowerCase() || "element",
                        className:
                            typeof target.className === "string"
                                ? target.className
                                : target.getAttribute?.("class") || ""
                    });
                }, 150);
            };

            document.addEventListener("click", this.handleClick, true);
        }

        findVisibleTooltip() {
            const candidates = document.querySelectorAll(
                '[role="tooltip"], [class*="tooltip" i], [class*="popover" i]'
            );

            for (const element of candidates) {
                const text = (element.innerText || element.textContent || "")
                    .replace(/\s+/g, " ")
                    .trim();

                const rect = element.getBoundingClientRect();
                const style = window.getComputedStyle(element);
                const visible =
                    rect.width > 0 &&
                    rect.height > 0 &&
                    style.display !== "none" &&
                    style.visibility !== "hidden" &&
                    style.opacity !== "0";

                if (visible && text) return text;
            }

            return "";
        }

        showMessage(title, message) {
            this.panel.replaceChildren();

            const heading = document.createElement("strong");
            heading.textContent = title;
            heading.style.display = "block";
            heading.style.marginBottom = "10px";

            const body = document.createElement("div");
            body.textContent = message;

            this.panel.append(heading, body);
        }

        showDetails({ label, tooltip, tag, className }) {
            this.panel.replaceChildren();

            const heading = document.createElement("strong");
            heading.textContent = "Selected chart element";
            heading.style.display = "block";
            heading.style.marginBottom = "10px";
            this.panel.appendChild(heading);

            this.addRow("Tooltip", tooltip || "No visible tooltip found");
            this.addRow("Accessible label", label || "Not provided by the chart");
            this.addRow("Element", [tag, className].filter(Boolean).join(" "));
        }

        addRow(name, value) {
            const row = document.createElement("div");
            row.style.marginBottom = "8px";

            const label = document.createElement("strong");
            label.textContent = name + ": ";

            const content = document.createElement("span");
            content.textContent = value;

            row.append(label, content);
            this.panel.appendChild(row);
        }

        destroy() {
            if (this.handleClick) {
                document.removeEventListener("click", this.handleClick, true);
            }

            this.panel?.remove();
        }
    }

    return PageModule;
});