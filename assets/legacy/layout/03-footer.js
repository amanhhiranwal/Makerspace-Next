/*
 * Enquiry form behaviour (components/forms/EnquiryForm.jsx): step navigation and
 * validation, the custom dropdowns, submit to /enquiries and redirect to /thankyou.
 * Runs for the modal on every page and for the inline form on the contact page.
 */
document.addEventListener("DOMContentLoaded", function() {
    ["buildSpaceModal", "contact-form-section"].forEach(function(id) {
        const root = document.getElementById(id);
        if (root) initEnquiryForm(root, root.classList.contains("modal"));
    });
});

// `modalEl` is the form's container: the modal, or the contact page section.
function initEnquiryForm(modalEl, isModal) {

    let currentStep = 1;
    const totalSteps = 3;
    const form = modalEl.querySelector('form');
    const submitBtn = modalEl.querySelector('#submitBtn');

    function showStep(step) {
        modalEl.querySelectorAll('#stepper .step-circle').forEach((el, idx) => {
            let stepNum = idx + 1;
            el.classList.remove('active', 'completed');
            el.textContent = "";

            if (stepNum < step) {
                el.classList.add('completed');
            } else {
                el.textContent = stepNum;
                if (stepNum === step) el.classList.add('active');
            }
        });

        modalEl.querySelectorAll('#stepper .step-label').forEach((el, idx) => {
            el.classList.remove('active', 'completed');
            if (idx + 1 === step) el.classList.add('active');
            else if (idx + 1 < step) el.classList.add('completed');
        });

        modalEl.querySelectorAll('.step-form').forEach((el, idx) => {
            el.style.display = (idx + 1 === step) ? 'block' : 'none';
            el.classList.toggle('active', idx + 1 === step);
        });
    }

    function validateStep(step) {
        let stepForm = modalEl.querySelector(`.step-form[data-step="${step}"]`);
        if (!stepForm) return false;
        let inputs = stepForm.querySelectorAll("[required]");
        let isValid = true;

        inputs.forEach(input => {
            let container = input.closest('.custom-dropdown') || input.parentNode;
            let errorEl = container.querySelector(".error-msg");
            if (!errorEl) {
                errorEl = document.createElement("div");
                errorEl.classList.add("error-msg", "text-danger", "small", "mt-1");
                container.appendChild(errorEl);
            }

            let value = input.value.trim();

            if (!value) {
                isValid = false;
                input.classList.add("is-invalid");
                if (input.closest('.custom-dropdown')) {
                    input.closest('.custom-dropdown').querySelector('.dropdown-toggle')?.classList.add("border-danger");
                }
                errorEl.textContent = "This field is required.";
            } else if (step === 1 && input.name === "email" && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) {
                isValid = false;
                input.classList.add("is-invalid");
                errorEl.textContent = "Please enter a valid email address.";
            } else if (step === 1 && input.name === "phone" && !/^[+]?[\d\s\-()]{7,20}$/.test(value)) {
                isValid = false;
                input.classList.add("is-invalid");
                errorEl.textContent = "Please enter a valid phone number.";
            } else {
                input.classList.remove("is-invalid");
                if (input.closest('.custom-dropdown')) {
                    input.closest('.custom-dropdown').querySelector('.dropdown-toggle')?.classList.remove("border-danger");
                }
                errorEl.textContent = "";
            }
        });

        return isValid;
    }

    // Clear validation error on typing
    modalEl.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('is-invalid');
            let container = input.closest('.custom-dropdown') || input.parentNode;
            let errorEl = container.querySelector(".error-msg");
            if (errorEl) errorEl.textContent = "";
        });
    });

    // Next buttons
    modalEl.querySelectorAll('.next-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            if (currentStep < totalSteps && validateStep(currentStep)) {
                currentStep++;
                showStep(currentStep);
            }
        });
    });

    // Back buttons
    modalEl.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            if (currentStep > 1) {
                currentStep--;
                showStep(currentStep);
            }
        });
    });

    // Form submission
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            if (validateStep(currentStep)) saveEnquiry();
        });
    }

    // Direct click on submit button
    if (submitBtn) {
        submitBtn.addEventListener("click", function(e) {
            e.preventDefault();
            if (validateStep(currentStep)) saveEnquiry();
        });
    }

    async function saveEnquiry() {
        const formData = new FormData(form);
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Submitting...";
        }

        try {
            let response = await axios.post("/enquiries", formData);
            if (response.data && response.data.success) {
                const closeBtn = isModal && modalEl.querySelector('.btn-close');
                if (closeBtn) closeBtn.click();

                currentStep = 1;
                showStep(currentStep);
                form.reset();
                window.location.href = '/thankyou';
            } else {
                alert(response.data.message || "Submission failed");
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Get In Touch";
                }
            }
        } catch (error) {
            console.error("Error saving:", error);
            const msg = error.response?.data?.message || "Something went wrong while saving, please try again!";
            alert(msg);
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Get In Touch";
            }
        }
    }

    // Custom dropdown handling
    modalEl.querySelectorAll(".custom-dropdown").forEach(dropdown => {
        const toggle = dropdown.querySelector(".dropdown-toggle");
        const menu = dropdown.querySelector(".dropdown-menu");
        const placeholder = dropdown.querySelector(".dropdown-placeholder");
        const hiddenInput = dropdown.querySelector("input[type='hidden']");

        toggle.addEventListener("click", (e) => {
            e.stopPropagation();
            modalEl.querySelectorAll(".custom-dropdown.open").forEach(d => {
                if (d !== dropdown) d.classList.remove("open");
            });
            dropdown.classList.toggle("open");
        });

        menu.querySelectorAll("li").forEach(item => {
            item.addEventListener("click", (e) => {
                e.stopPropagation();
                placeholder.textContent = item.textContent;
                hiddenInput.value = item.dataset.value;
                hiddenInput.classList.remove("is-invalid");
                toggle.classList.remove("border-danger");
                const err = dropdown.querySelector(".error-msg");
                if (err) err.textContent = "";
                dropdown.classList.remove("open");
                dropdown.classList.add("has-value");
            });
        });
    });

    // Close dropdowns on outside click
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".custom-dropdown")) {
            modalEl.querySelectorAll(".custom-dropdown.open").forEach(d => d.classList.remove("open"));
        }
    });

    showStep(currentStep);

    modalEl.addEventListener('hidden.bs.modal', function() {
        currentStep = 1;
        showStep(currentStep);
        if (form) form.reset();
        modalEl.querySelectorAll('.custom-dropdown').forEach(d => {
            d.classList.remove('has-value', 'open');
            const placeholder = d.querySelector('.dropdown-placeholder');
            if (placeholder) placeholder.textContent = 'Select';
            const hiddenInput = d.querySelector("input[type='hidden']");
            if (hiddenInput) hiddenInput.value = '';
            const err = d.querySelector(".error-msg");
            if (err) err.textContent = '';
            d.querySelector('.dropdown-toggle')?.classList.remove("border-danger");
        });
        modalEl.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
        modalEl.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Get In Touch";
        }
    });
}
