// Wait until the page fully loads
document.addEventListener("DOMContentLoaded", function () {

    // ===== HOBBY SECTION FUNCTIONALITY =====

    const hobbyInput = document.getElementById("hobbyInput");
    const addHobbyBtn = document.getElementById("addHobbyBtn");
    const hobbyList = document.getElementById("hobbyList");

    // Add new hobby item
    addHobbyBtn.addEventListener("click", function () {

        const newHobby = hobbyInput.value.trim();

        if (newHobby !== "") {

            const li = document.createElement("li");
            li.innerHTML = newHobby + ' <button class="deleteBtn">Delete</button>';

            hobbyList.appendChild(li);

            hobbyInput.value = "";
        }
    });

    // Delete hobby item (event delegation)
    hobbyList.addEventListener("click", function (e) {
        if (e.target.classList.contains("deleteBtn")) {
            e.target.parentElement.remove();
        }
    });

    // ===== CONTACT FORM FUNCTIONALITY =====

    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Form submitted successfully!");
        contactForm.reset();
    });

    // ===== DYNAMIC DATE & TIME =====

    function updateDateTime() {

        const now = new Date();

        const options = {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        };

        const formattedDate = now.toLocaleDateString("en-US", options);

        document.getElementById("dateTime").textContent = formattedDate;
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);

});