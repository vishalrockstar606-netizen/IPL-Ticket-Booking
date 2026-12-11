
// Reusable Toast Notification
function showToast(message) {
    const toast = document.createElement("div");

    toast.className = "toast";
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(function () {
        toast.remove();
    }, 3000);
}

// Smooth Scroll to Booking Form
document.addEventListener("DOMContentLoaded", function () {

    const bookButtons = document.querySelectorAll('a[href="#booking"]');

    bookButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const bookingForm = document.getElementById("booking");

            if (bookingForm) {
                bookingForm.scrollIntoView({
                    behavior: "smooth"
                });

                showToast("Ready to book your IPL tickets!");
            }

        });

    });

});
