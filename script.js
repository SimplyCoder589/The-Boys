(function () {
  emailjs.init("cv0m_rqGVpYQ17Nty");
})();

document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const messageBox = document.getElementById("message");
  messageBox.textContent = "Sending...";
  messageBox.className = "";

  emailjs.send("service_17brfja", "template_6kbn8z4", {
    name: document.getElementById("name").value,
    user_email: document.getElementById("email").value,
    user_message: document.getElementById("user_message").value
  })
  .then(function () {
    messageBox.textContent = "✅ Registration successful! this message go to Balaji.";
    messageBox.className = "success";
    document.getElementById("registerForm").reset();
  }, function () {
    messageBox.textContent = "❌ Something went wrong. Try again.";
    messageBox.className = "error";
  });
});
