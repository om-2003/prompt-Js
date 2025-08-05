alert("Welcome User!");

var a = prompt("Enter your name");
console.log("Hello " + a);

alert(
  "" +
    a +
    " You are registering for the application of license. We need some of your details for the verification."
);

var b = prompt("Enter your age");

if (b >= 18 && b <= 80) {
  console.log("Your age matches the criteria✅");
} else {
  console.log(
    "❌Regret to inform you that you are not eligible applying for the license"
  );
  throw new Error("You are not eligible due to age restrictions.");
}

var c = confirm("Please confirm that you are the citizen of India");

if (c) {
  console.log("You are Indian");
} else {
  console.log("Sorry! Only citizens of India can apply.");
  throw new Error("Application terminated - Non-Indian Citizen."); //execution stops here if not Indian
}

var d = prompt("Enter your State");
console.log(d);

var e = prompt("Enter your City of residence");
console.log(e + ", " + d);

alert("Now, Aadhar Verification");

var aadhar = prompt(
  "Enter your Aadhar number which is linked to your bank account."
);

// Check if input is exactly 12 digits and only contains numbers
if (/^\d{12}$/.test(aadhar)) {
  console.log("Your verified Aadhar number is " + aadhar);
} else {
  console.log("Please enter a valid 12-digit Aadhar number.");
  throw new Error("Invalid Aaddhar number.");
}

alert(
  "Final declaration. I hereby confirm all the rules and code of conduct ensured by the Government of India."
);

var f = confirm("Do you agree to the terms and conditions?");
if (f) {
  console.log(
    "Dear " +
      a +
      " you are successfully registered for the application of the license."
  );
  console.log("After the verification process, will contact you soon!");
} else {
  console.log(
    "Oops! Something went wrong. Unfortunately, the process couldn't be completed at the moment. Please try again later."
  );
}
