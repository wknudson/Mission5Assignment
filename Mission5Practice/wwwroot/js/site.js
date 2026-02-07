// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
$(document).ready(function () {
    $("#btnCalculate").click(function () {
        // 1. Get values from the input boxes
        // parseFloat converts the string input to a number
        var hours = parseFloat($("#hours").val());
        var rate = parseFloat($("#rate").val());

        // 2. Validation: check if it's a positive number
        if (isNaN(hours) || hours <= 0) {
            $("#error-msg").fadeIn(); // Show error
            $("#total").val("");      // Clear previous total
        } else {
            $("#error-msg").fadeOut(); // Hide error

            // 3. Perform calculation
            var total = hours * rate;

            // 4. Output the result formatted to 2 decimal places
            $("#total").val(total.toFixed(2));
        }
    });
});