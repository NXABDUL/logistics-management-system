let shipments = JSON.parse(localStorage.getItem("shipments")) || [];

let editMode = false;
let editId = null;

// SWITCH PAGES
function showPage(page) {

    document.getElementById("dashboard").style.display = "none";
    document.getElementById("track").style.display = "none";
    document.getElementById("manage").style.display = "none";

    document.getElementById(page).style.display = "block";
}

// SAVE DATA
function saveData() {
    localStorage.setItem("shipments", JSON.stringify(shipments));
}

// ADD / UPDATE SHIPMENT
function addShipment() {

    let id = document.getElementById("id").value;
    let customer = document.getElementById("customer").value;
    let status = document.getElementById("status").value;
    let destination = document.getElementById("destination").value;
    let date = document.getElementById("date").value;

    if (!id || !customer || !status || !date || !destination) {
        document.getElementById("validationMsg").innerText = "Please fill all fields";
        return;
    }

    document.getElementById("validationMsg").innerText = "";

    if (editMode) {

        let shipment = shipments.find(s => s.id === editId);

        if (!shipment) return;

        shipment.id = id;
        shipment.customer = customer;
        shipment.status = status;
        shipment.date = date;
        shipment.destination = destination;

        document.getElementById("msg").innerText = "✔ Shipment Updated";

    } else {

        shipments.push({
            id,
            customer,
            status,
            date,
            destination
        });

        document.getElementById("msg").innerText = "✔ Shipment Saved";
    }

    saveData();
    displayShipments();
    updateDashboard();

    document.getElementById("id").value = "";
    document.getElementById("customer").value = "";
    document.getElementById("status").value = "";
    document.getElementById("date").value = "";
    document.getElementById("destination").value = "";

    editMode = false;
    editId = null;

    document.getElementById("editStatus").innerText = "";
}

// TRACK SHIPMENT
function trackShipment() {

    let input = document.getElementById("trackInput").value;
    let result = document.getElementById("result");

    let found = shipments.find(s => s.id === input);

    if (!found) {
        result.innerHTML = "❌ Not found";
        return;
    }

    result.innerHTML = `
        <p>✔ ID: ${found.id}</p>
        <p>👤 Customer: ${found.customer}</p>
        <p>🚦 Status: ${found.status}</p>
        <p>📅 Date: ${found.date}</p>
        <p>📍 Destination: ${found.destination}</p>
    `;
}

// DASHBOARD
function updateDashboard() {

    let total = shipments.length;

    let pending = shipments.filter(s => s.status === "Pending").length;
    let inTransit = shipments.filter(s => s.status === "In Transit").length;
    let delivered = shipments.filter(s => s.status === "Delivered").length;

    animateCount("total", total);
    animateCount("pending", pending);
    animateCount("inTransit", inTransit);
    animateCount("delivered", delivered);
}

// DISPLAY SHIPMENTS
function displayShipments() {

    let tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    if (shipments.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6">🚚 No shipments yet</td>
            </tr>
        `;
        return;
    }

    shipments.forEach(shipment => {

        tableBody.innerHTML += `
            <tr>
                <td>${shipment.id}</td>
                <td>${shipment.customer}</td>
                <td>${shipment.status}</td>
                <td>${shipment.date}</td>
                <td>${shipment.destination}</td>
                <td>
                    <button onclick="editShipment('${shipment.id}')">Edit</button>
                    <button onclick="deleteShipment('${shipment.id}')">Delete</button>
                </td>
            </tr>
        `;
    });
}

// EDIT
function editShipment(id) {

    let shipment = shipments.find(s => s.id === id);
    if (!shipment) return;

    document.getElementById("id").value = shipment.id;
    document.getElementById("customer").value = shipment.customer;
    document.getElementById("status").value = shipment.status;
    document.getElementById("date").value = shipment.date;
    document.getElementById("destination").value = shipment.destination;

    editMode = true;
    editId = id;

    document.getElementById("editStatus").innerText = "✏️ Editing shipment...";
}

// DELETE
function deleteShipment(id) {

    if (!confirm("Delete this shipment?")) return;

    shipments = shipments.filter(s => s.id !== id);

    saveData();
    displayShipments();
    updateDashboard();

    document.getElementById("msg").innerText = "✔ Shipment Deleted";
}

// STATUS CLASS
function getStatusClass(status) {

    status = status.toLowerCase();

    if (status.includes("pending")) return "pending";
    if (status.includes("transit")) return "transit";
    if (status.includes("delivered")) return "delivered";

    return "";
}

// ANIMATION
function animateCount(id, target) {

    let el = document.getElementById(id);
    let count = 0;

    let interval = setInterval(() => {

        el.innerText = count;

        if (count >= target) {
            clearInterval(interval);
        }

        count++;

    }, 30);
}

// SEARCH
function searchShipment() {

    let value = document.getElementById("searchInput").value.toLowerCase();

    let filtered = shipments.filter(s =>
        s.id.toLowerCase().includes(value) ||
        s.customer.toLowerCase().includes(value)
    );

    displayFilteredShipments(filtered);
}

// FILTER DISPLAY
function displayFilteredShipments(data) {

    let tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    data.forEach(shipment => {

        tableBody.innerHTML += `
            <tr>
                <td>${shipment.id}</td>
                <td>${shipment.customer}</td>
                <td>${shipment.status}</td>
                <td>${shipment.date}</td>
                <td>${shipment.destination}</td>
                <td>
                    <button onclick="editShipment('${shipment.id}')">Edit</button>
                    <button onclick="deleteShipment('${shipment.id}')">Delete</button>
                </td>
            </tr>
        `;
    });
}

// INIT
displayShipments();
updateDashboard();

function toggleMenu() {
    document.querySelector(".sidebar").classList.toggle("active");
}


function exportData() {

    if (shipments.length === 0) {
        alert("No data to export");
        return;
    }

    let csv = "ID,Customer,Status,Date,Destination\n";

    shipments.forEach(s => {
        csv += `${s.id},${s.customer},${s.status},${s.date},${s.destination}\n`;
    });

    let blob = new Blob([csv], { type: "text/csv" });
    let url = window.URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "shipments.csv";
    a.click();

    window.URL.revokeObjectURL(url);
}