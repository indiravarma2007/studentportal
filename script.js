function validateForm() {
  let valid = true;
  document.querySelectorAll(".error").forEach(e => e.textContent = "");

  const fname = document.getElementById("first_name").value.trim();
  const lname = document.getElementById("last_name").value.trim();
  const uid = document.getElementById("user_id").value.trim();
  const pass = document.getElementById("password").value;
  const email = document.getElementById("email").value.trim();
  const age = document.getElementById("age").value;
  const subjects = document.querySelectorAll('input[name="subject"]:checked');
  const gender = document.querySelector('input[name="gender"]:checked');

  if (!fname.match(/^[A-Za-z]+$/)) {
    document.getElementById("fnameErr").textContent = "Enter a valid first name";
    valid = false;
  }

  if (!lname.match(/^[A-Za-z]+$/)) {
    document.getElementById("lnameErr").textContent = "Enter a valid last name";
    valid = false;
  }

  if (uid.length < 5) {
    document.getElementById("uidErr").textContent = "User ID must be at least 5 characters";
    valid = false;
  }

  if (pass.length < 6 || !/[0-9]/.test(pass) || !/[!@#$%^&*]/.test(pass)) {
    document.getElementById("passErr").textContent = "Password must have 6+ chars, a number & special symbol";
    valid = false;
  }

  if (!email.match(/^[^ ]+@[^ ]+\.[a-z]{2,3}$/)) {
    document.getElementById("emailErr").textContent = "Invalid email address";
    valid = false;
  }

  if (age < 10 || age > 100 || age === "") {
    document.getElementById("ageErr").textContent = "Enter valid age between 10–100";
    valid = false;
  }

  if (subjects.length === 0) {
    document.getElementById("subjectErr").textContent = "Select at least one subject";
    valid = false;
  }

  if (!gender) {
    document.getElementById("genderErr").textContent = "Select gender";
    valid = false;
  }

  return valid;
}
