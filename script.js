// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
    'use strict'

    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation')

    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            }

            form.classList.add('was-validated')
        }, false)
    })
})()


// To make the appointment form work
function forAppointmentForm() {
    // 1. use ID to get value from html
    var firstName = document.getElementById("firstName").value;
    var lastName = document.getElementById("lastName").value;
    var phone = document.getElementById("PhoneNum").value;
    var carModel = document.getElementById("carModel").value;
    var plate = document.getElementById("plateNumber").value;

    // 2. make sure first name is not empty
    if (firstName === "") {
        alert("Error: Please enter your first name.");
        return; // to stop the function
    }

    // 3. make sure last name is not empty
    if (lastName === "") {
        alert("Error: Please enter your last name.");
        return;
    }

    // 4. make sure address is not empty
    if (address === "") {
        alert("Error: Please enter your address.");
        return;
    }

    // 5. make sure phone number is not empty and valid
    if (phone === "") {
        alert("Error: We need your phone number to contact you.");
        return;
    }
    if (phone.length < 8) {
        alert("Error: Please enter a valid phone number (e.g., 012-3456789).");
        return;
    }

    // 6. make sure car model are not empty
    if (carModel === "") {
        alert("Error: Please provide your car model");
        return;
    }

    // 7. make sure car make is not empty
    if (carMake === "") {
        alert("Error: Please select your Car Make from the list.");
        return;
    }

    // 8. make sure car plate is not empty
    if (plate === "") {
        alert("Error: Please enter your car plate number.");
        return;
    }

    // 9. A message would pop up to say the appointment is booked
    alert("Success! Appointment booked for " + firstName + " " + lastName + " " + carModel + " (" + plate + ").");
}

// To make the search bar to search car parts
function filterParts() {
    // 1. to get the words searched on the earch bar
    var input = document.getElementById("partSearch");
    var filter = input.value.toUpperCase();

    // 2.Get card list
    var container = document.getElementById("partsList");
    var cards = container.getElementsByClassName("col");

    // 3. loop all card and hide cards that don't match
    for (var i = 0; i < cards.length; i++) {
        var cardText = cards[i].textContent || cards[i].innerText;

        if (cardText.toUpperCase().indexOf(filter) > -1) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// function to calculate the total price of car parts
function calculateTotal() {
    // 1. I'm setting a fix price for each item here
    var price1 = 250; // Battery
    var price2 = 180; // Oil
    var price3 = 30;  // Filter

    // REMOVED: var discount = 20;

    // 2. getting the quantity from what the user typed in
    var qty1 = document.getElementById("qty1").value;
    var qty2 = document.getElementById("qty2").value;
    var qty3 = document.getElementById("qty3").value;

    // 3. calculating 
    var finalAmount = (price1 * qty1) + (price2 * qty2) + (price3 * qty3);

    // to make sure the amount not go below zero
    if (finalAmount < 0) {
        finalAmount = 0;
    }

    // 4. to update the html
    document.getElementById("finalTotal").innerText = "RM " + finalAmount;
}

// function to validate the my cart checkout form
function validateCheckout() {
    // 1. To get an the value input by the customer
    var firstName = document.getElementById("firstName").value;
    var address = document.getElementById("address").value;
    var cardNum = document.getElementById("cc-number").value;

    // 2. to check each field if they are empty
    if (firstName === "") {
        alert("Error: Please enter your First Name.");
        return; // Stop the function
    }

    // 3. make sure last name is not empty
    if (lastName === "") {
        alert("Error: Please enter your last name.");
        return;
    }

    // 4. make sure address is not empty
    if (address === "") {
        alert("Error: We need a delivery address to ship your parts.");
        return;
    }

    // 5. make sure phone number is not empty
    if (phone === "") {
        alert("Error: We need your phone number to contact you.");
        return;
    }

    // 6. make sure credit card number is not empty
    if (cardNum === "") {
        alert("Error: Please enter your Credit Card details.");
        return;
    }

    if (postCode === "") {
        alert("Error: Please enter your Postcode.");
        return;
    }

    if (city === "") {
        alert("Error: Please enter your City.");
        return;
    }

    // A message is sent to show that nothing is wrong and the payment made by the custormer is success
    var finalPrice = document.getElementById("finalTotal").innerText;
    alert("Payment Successful! \nAmount: " + finalPrice + "\nThank you, " + firstName + "lastName" + ".");
}
// function showing which package is selected and redirect the customer to the appointmnet page
function selectPackage(packageName, price) {
    // 1. to show a confirmation message
    var message = "You have selected the " + packageName + " package.\nPrice: " + price + "\n\nDo you want to proceed to booking?";

    // 2. to ask the customer to confirm by typing yes or no
    if (confirm(message)) {
        // 3. to send the customer to the appointmnet page
        window.location.href = "Book Appointment.html";
    }

    // if the customer clicks no, nothign happens
} function bookService(serviceName) {
    // 1. To show which service is selected
    var message = "You have selected: " + serviceName + ".\n\nWould you like to go to the booking page now?";

    // 2. to ask the customer for confirmation
    if (confirm(message)) {
        // 3. to send the customer to the booking page
        window.location.href = "Book Appointment.html";
    }
}

// function to toggle the hidden history text
function toggleHistory() {
    // 1.To ge thet hiddent text by ID
    var moreText = document.getElementById("moreHistory");

    // 2. to check if it's currently hidden
    if (moreText.style.display === "none") {
        // If hidden, show it (block)
        moreText.style.display = "block";
    } else {
        // If showing, hide it again
        moreText.style.display = "none";
    }
}

// to show an alert message when the customer opens the home page
if (document.title === "Home") {

    window.onload = function () {
        alert("Welcome to AutoLuck! We are open today.");
    };
}

// to make sure the contact form is filled correctly
function validateContactForm() {
    // 1. getting values from html by ID
    var firstName = document.getElementById("firstName").value;
    var lastName = document.getElementById("lastName").value;
    var message = document.getElementById("message").value;

    // 2. to check if hte first name section is filled
    if (firstName === "") {
        alert("Error: Please enter your First Name.");
        return;
    }

    // 3. to check if the last name is filled
    if (lastName === "") {
        alert("Error: Please enter your Last Name.");
        return;
    }

    // 4. to check if hte message sction is filled
    if (message === "") {
        alert("Error: Please enter your message so we can help you.");
        return;
    }

    // 5. to check if the phone number is filled
    if (PhoneNum === "") {
        alert("Error: Please enter your phone number.");
        return;
    }

    // 6. a message is sent to show that the form is submitted successfully
    alert("Thank you for your message! It has been submitted successfully.");

    // 7. to clear the form after the form is submitted
    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}