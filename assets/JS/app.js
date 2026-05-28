const cl = console.log;

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("emailInput");
const passInput = document.getElementById("passInput");

cl(loginForm);

function onEventhandelar(eve) {
  eve.preventDefault();
  let user = emailInput.value;
  let pass = passInput.value;

  logIn(user, pass);
}

function logIn(user1, pass1) {
  setTimeout(() => {
    if (user1 == "user" && pass1 == "123") {
      Swal.fire({
        title: "Log in Successful",
        icon: "success",
        timer: 2000,
      });
    } else {
      Swal.fire({
        title: "Enter correct user ID",
        icon: "error",
        timer: 2000,
      });
    }
  }, 500);

  loginForm.reset();
}

loginForm.addEventListener("submit", onEventhandelar);
