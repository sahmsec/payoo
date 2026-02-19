console.log('Hello World!');

document.getElementById('btn-click').addEventListener('click', function () {
    console.log('Button clicked!');
    //number input
    const numberInput = document.getElementById('number-input');
    const contactNumber = numberInput.value;
    console.log('Contact Number:', contactNumber);

    // pin input
    const pinInput = document.getElementById('pin-input');
    const pinNumber = pinInput.value;
    console.log('PIN Number:', pinNumber);

    if(contactNumber == "01234567890" && pinNumber == "1234") {
        // alert('Login successful!');
        // window.location.replace("./home.html");
        window.location.assign("./home.html");
    }
    else {
        alert('Invalid contact number or PIN. Please try again.');
    }
});

