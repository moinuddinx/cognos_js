// PageModule example for the Course_Code field in example4.
// Add a prompt named "course_code_prompt" with parameter Course_Code, then
// reference this module from the prompt page or report page.
define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            const prompt = oPage.getControlByName("course_code_prompt");

            if (!prompt) {
                console.warn(
                    '[Course code validator] Add a prompt named "course_code_prompt".'
                );
                return;
            }

            if (typeof prompt.setValidator !== "function") {
                console.warn(
                    "[Course code validator] This prompt does not support setValidator()."
                );
                return;
            }

            // Permit common course identifiers such as BIO101 and CS-205.
            // Adapt the expression if the source Course_Code values use another format.
            prompt.setValidator(values =>
                values.every(value => /^[A-Za-z0-9_-]+$/.test(String(value.use ?? "")))
            );
        }
    }

    return PageModule;
});
