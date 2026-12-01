
define(function () {
    "use strict";

    class PageModule {
        load() {
            const panel = document.createElement("div");

            Object.assign(panel.style, {
                position: "fixed",
                right: "15px",
                bottom: "15px",
                width: "420px",
                maxHeight: "450px",
                overflow: "auto",
                padding: "12px",
                background: "#202124",
                color: "#fff",
                zIndex: "999999",
                font: "12px monospace",
                whiteSpace: "pre-wrap",
                borderRadius: "8px"
            });

            panel.textContent = "Cognos chart inspector ready.";
            document.body.appendChild(panel);
            this.panel = panel;

            this.inspect = (event) => {
                if (panel.contains(event.target)) return;

                let element = event.target;
                const details = [];

                details.push("=== CLICKED ELEMENT ===");
                details.push("Tag: " + element.tagName);
                details.push("Text: " + (element.textContent || "").trim());

                details.push("\n=== ELEMENT ATTRIBUTES ===");

                let current = element;

                for (let i = 0; current && i < 6; i++) {
                    details.push("\n[" + current.tagName + "]");

                    Array.from(current.attributes || []).forEach(attr => {
                        details.push(attr.name + ": " + attr.value);
                    });

                    current = current.parentElement;
                }

                // Find nearest SVG chart.
                const svg = element.closest("svg");

                if (svg) {
                    details.push("\n=== SVG CHART ===");
                    details.push("ViewBox: " + svg.getAttribute("viewBox"));
                    details.push("Width: " + svg.getAttribute("width"));
                    details.push("Height: " + svg.getAttribute("height"));

                    const nodes = svg.querySelectorAll(
                        "path, circle, rect, text, line, polyline"
                    );

                    details.push("\n=== CHART ELEMENTS ===");
                    details.push("Total elements: " + nodes.length);

                    Array.from(nodes).slice(0, 150).forEach((node, index) => {
                        const attrs = Array.from(node.attributes || [])
                            .map(a => a.name + "=" + a.value)
                            .join(" ");

                        const text = (node.textContent || "").trim();

                        details.push(
                            index + ". " + node.tagName +
                            " | " + attrs +
                            (text ? " | text=" + text : "")
                        );
                    });
                } else {
                    details.push("\nNo SVG ancestor found.");
                }

                // Search chart-related labels and legends.
                details.push("\n=== VISIBLE CHART TEXT ===");

                const textNodes = document.querySelectorAll(
                    "svg text, [class*='legend'], [class*='axis']"
                );

                Array.from(textNodes).slice(0, 100).forEach(node => {
                    const text = (node.textContent || "").trim();
                    if (text) details.push(text);
                });

                this.panel.textContent = details.join("\n");
                console.log("[Cognos Chart Inspector]", details);
            };

            document.addEventListener("click", this.inspect, true);
        }

        destroy() {
            document.removeEventListener("click", this.inspect, true);
            this.panel?.remove();
        }
    }

    return PageModule;
});
