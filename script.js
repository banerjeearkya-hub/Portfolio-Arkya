function toggleTheme(){
  const body = document.body;
  body.dataset.theme =
    body.dataset.theme === "dark" ? "light" : "dark";
}

// Contact form validation
function validateForm(){
  const email = document.getElementById("email").value;
  const msg = document.getElementById("msg").value;
  const output = document.getElementById("formMsg");

  if(email === "" || msg === ""){
    output.innerText = "Please fill all fields ❌";
    output.style.color = "red";
    return false;
  }

  output.innerText = "Message sent successfully ✅";
  output.style.color = "lime";
  return false; // prevent refresh
}
window.onload = () => {
  document.getElementById("loader").style.display = "none";
};
