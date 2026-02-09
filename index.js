const form = document.getElementById("appForm");
const container = document.getElementById("cardContainer");

let applications = JSON.parse(localStorage.getItem("placementData")) || [];

document.addEventListener("DOMContentLoaded", () => {
    render();
    updateSummary();
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const app = {
        id: Date.now().toString(),
        company: document.getElementById("company").value,
        role: document.getElementById("role").value,
        stage: document.getElementById("stage").value,  // FIXED
        result: document.getElementById("result").value,
        date: document.getElementById("date").value
    };

    applications.push(app);
    save();
    render();
    updateSummary();
    form.reset();
});

container.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-btn")) {
        const id = e.target.dataset.id;
        applications = applications.filter(app => app.id !== id);
        save();
        render();
        updateSummary();
    }
});

function render() {
    container.innerHTML = "";

    applications.forEach(app => {
        const card = document.createElement("div");
        card.className = "app-card";

        card.innerHTML = `
            <h3>${app.company}</h3>
            <p><strong>Role:</strong> ${app.role}</p>
            <p><strong>Stage:</strong> ${app.stage}</p>
            <p><strong>Date:</strong> ${app.date}</p>
            <span class="status-tag ${app.result.toLowerCase()}">${app.result}</span>
            <button class="delete-btn" data-id="${app.id}">Delete</button>
        `;

        container.appendChild(card);
    });
}

function updateSummary() {
    document.getElementById("totalCount").textContent = applications.length;
    document.getElementById("interviewCount").textContent =
        applications.filter(a => a.stage === "Interview").length;
    document.getElementById("offerCount").textContent =
        applications.filter(a => a.stage === "Offer").length;
    document.getElementById("rejectCount").textContent =
        applications.filter(a => a.result === "Rejected").length;
}

function save() {
    localStorage.setItem("placementData", JSON.stringify(applications));
}
