// Select Billing Buttons
const toggleButtons = document.querySelectorAll(".toggle-btn");

// Select All Pricing Cards
const pricingCards = document.querySelectorAll(".pricing-card");


// Add Click Event to Buttons
toggleButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get Selected Billing Type
        const billingType = button.dataset.billing;


        // Update Active Button
        toggleButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");


        // Update Prices
        pricingCards.forEach(card => {

            const priceBox = card.querySelector(".price");

            const amount = priceBox.querySelector(".amount");

            const monthlyPrice = priceBox.dataset.monthly;

            const yearlyPrice = priceBox.dataset.yearly;


            if (billingType === "monthly") {

                amount.textContent = monthlyPrice;

            } else {

                amount.textContent = yearlyPrice;

            }


            // Update Billing Information
            const billingInfo = card.querySelector(".billing-info");

            if (billingType === "monthly") {

                billingInfo.textContent = "Billed monthly";

            } else {

                billingInfo.textContent = "Billed yearly";

            }

        });

    });

});