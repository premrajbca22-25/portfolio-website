document.addEventListener("DOMContentLoaded", function () {

  console.log("DOM fully loaded");

  const form = document.getElementById("contact-form");

  if (!form) {
    console.log("Form not found!");
    return;
  }

  console.log("Form found");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    console.log("Form intercepted");

    const data = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      projectType: document.getElementById("subject").value,
      message: document.getElementById("message").value,
    };

    try {
      const response = await fetch("/api/sendEmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      alert(result.message);

    } catch (error) {
      alert("Something went wrong");
    }
  });

});
