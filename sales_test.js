
define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            console.log("[Cognos JS] Page module loaded", oPage);

            // Create a visible diagnostic panel.
            const panel = document.createElement("div");
            panel.id = "cognos-js-test-panel";

            Object.assign(panel.style, {
                position: "fixed",
                right: "20px",
                bottom: "20px",
                width: "360px",
                maxHeight: "250px",
                overflow: "auto",
                padding: "14px",
                background: "#202124",
                color: "#ffffff",
                font: "13px monospace",
                border: "1px solid #777",
                borderRadius: "8px",
                zIndex: "999999",
                whiteSpace: "pre-wrap",
                boxShadow: "0 3px 12px rgba(0,0,0,.4)"
            });

            panel.textContent =
                "Cognos JS test loaded.\nClick an element in the chart.";

            document.body.appendChild(panel);

            this.panel = panel;

            // Capture clicks without preventing Cognos interactions.
            this.handleClick = (event) => {
                if (panel.contains(event.target)) return;

                const target = event.target;
                const details = [];

                details.push("CLICK DETECTED");
                details.push("----------------");
                details.push("Element: " + target.tagName);
                details.push("ID: " + (target.id || "(none)"));
                details.push("Class: " +
                    (typeof target.className === "string"
                        ? target.className
                        : "(non-string)"));

                details.push(
                    "Text: " +
                    ((target.textContent || "").trim().slice(0, 150) ||
                        "(none)")
                );

                details.push("\nAttributes:");

                if (target.attributes) {
                    Array.from(target.attributes).forEach((attr) => {
                        details.push(attr.name + " = " + attr.value);
                    });
                }

                // Inspect parent elements too, because chart data
                // may be attached to an ancestor rather than the target.
                details.push("\nParent elements:");

                let parent = target.parentElement;
                let depth = 0;

                while (parent && depth < 5) {
                    details.push(
                        parent.tagName +
                        " | id=" + (parent.id || "-") +
                        " | class=" +
                        (typeof parent.className === "string"
                            ? parent.className
                            : "-")
                    );

                    parent = parent.parentElement;
                    depth++;
                }

                panel.textContent = details.join("\n");

                console.log("[Cognos JS] Chart click:", {
                    target: target,
                    pageX: event.pageX,
                    pageY: event.pageY
                });
            };

            document.addEventListener("click", this.handleClick, true);
        }

        show(oPage) {
            console.log("[Cognos JS] Page shown");
        }

        hide(oPage) {
            console.log("[Cognos JS] Page hidden");
        }

        destroy(oPage) {
            document.removeEventListener(
                "click",
                this.handleClick,
                true
            );

            if (this.panel) {
                this.panel.remove();
            }

            console.log("[Cognos JS] Page module destroyed");
        }
    }

    return PageModule;
});
