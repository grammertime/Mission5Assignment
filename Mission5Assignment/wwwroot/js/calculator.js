$(document).ready(function () {
    $("#btnCalculate").click(function () {
        // 1. Get the number of hours
        var hours = $("#txtHours").val();

        // 2. Get the hourly rate (parsing the text to a float)
        var rate = parseFloat($("#txtRate").val());

        // 3. Validation: Ensure it is a positive number
        if (hours <= 0) {
            alert("Please enter a valid, positive number of hours.");
            $("#txtTotal").val(""); // Clear the total box
            return; // Stop the function here
        }

        // 4. Calculate Total
        var total = hours * rate;

        // 5. Output the total (formatted to 2 decimal places with a $)
        $("#txtTotal").val("$" + total.toFixed(2));
    });
});