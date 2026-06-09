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

function addShipment() {

    let id = document.getElementById("id").value;
    let customer = document.getElementById("customer").value;
    let status = document.getElementById("status").value;
    let destination = document.getElementById("destination").value;

    if (!id || !customer || !status || !destination) {

        document.getElementById("validationMsg").innerText =
            "Please fill all fields";

        return;
    }

    document.getElementById("validationMsg").innerText = "";

    if (editMode) {

        let shipment = shipments.find(s => s.id === editId);

        shipment.id = id;
        shipment.customer = customer;
        shipment.status = status;
        shipment.destination = destination;

        document.getElementById("msg").innerText =
            "✔ Shipment Updated";

    } else {

        shipments.push({
            id,
            customer,
            status,
            destination
        });

        document.getElementById("msg").innerText =
            "✔ Shipment Saved";
    }

    saveData();
    displayShipments();
    updateDashboard();

    // Clear form
    document.getElementById("id").value = "";
    document.getElementById("customer").value = "";
    document.getElementById("status").value = "";
    document.getElementById("destination").value = "";

    // Reset edit mode
    editMode = false;
    editId = null;

    document.getElementById("editStatus").innerText = "";
    document.getElementById("submitBtn").innerText = "Add Shipment";
}
// TRACK SHIPMENT
function trackShipment() {

    let input = document.getElementById("trackInput").value;
    let result = document.getElementById("result");

    let found = shipments.find(s => s.id === input);

    if (found) {
        result.innerHTML = `
            <p>✔ ID: ${found.id}</p>
            <p>Customer: ${found.customer}</p>
            <p>Status: ${found.status}</p>
            <p>Destination: ${found.destination}</p>
        `;
    } else {
        result.innerHTML = "❌ Not found";
    }
}

function updateDashboard() {

    let total = shipments.length;

    let pending = shipments.filter(s =>
        s.status.toLowerCase().includes("pending")
    ).length;

    let inTransit = shipments.filter(s =>
        s.status.toLowerCase().includes("transit")
    ).length;

    let delivered = shipments.filter(s =>
        s.status.toLowerCase().includes("delivered")
    ).length;

    document.getElementById("total").innerText = total;
    document.getElementById("pending").innerText = pending;
    document.getElementById("inTransit").innerText = inTransit;
    document.getElementById("delivered").innerText = delivered;
}




function displayShipments() {

    let tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    if (shipments.length === 0) {
    tableBody.innerHTML = `
    <tr>
        <td colspan="5">
            no shipments yet 🚚
        </td>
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
                <td>${shipment.destination}</td>
                <td>
                    <button onclick="editShipment('${shipment.id}')">Edit</button>
                    <button onclick="deleteShipment('${shipment.id}')">Delete</button>
                </td>
            </tr>
        `;
    });
}

function editShipment(id) {

    let shipment = shipments.find(s => s.id === id);

    document.getElementById("id").value = shipment.id;
    document.getElementById("customer").value = shipment.customer;
    document.getElementById("status").value = shipment.status;
    document.getElementById("destination").value = shipment.destination;

    editMode = true;
    editId = id;

    // UI INDICATOR
    document.getElementById("editStatus").innerText = "✏️ You are editing a shipment...";
    document.getElementById("submitBtn").innerText = "Update Shipment";
}


function deleteShipment(id) {
    if (!confirm("Delete this shipment?"))  {
        return;
    }
    shipments = shipments.filter(
        shipment => shipment.id !== id
    );

    saveData();
    displayShipments();
    updateDashboard();

    document.getElementById("msg").innerText =
         "✔ Shipment Deleted";
}


function getStatusClass(status) {

    status = status.toLowerCase();

    if (status.includes("pending")) {
        return "pending";
    }

    if (status.includes("transit")) {
        return "transit";
    }

    if (status.includes("delivered")) {
        return "delivered";
    }

    return "";
}

function animateCount(id, target) {
    let element = document.getElementById(id);
    let start = 0;

    let interval = setInterval(() => {
        start++;
        element.innerText = start;

        if (start >= target) {
            clearInterval(interval);
        }
    }, 50);
}

function searchShipment() {

    let value = document.getElementById("searchInput").value.toLowerCase();

    let filtered = shipments.filter(shipment => 
        shipment.id.toLowerCase().includes(value) ||
        shipment.customer.toLowerCase().includes(value)
    );

    displayFilteredShipments(filtered);
}

function displayFilteredShipments(data) {

    let tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    data.forEach(shipment => {

        tableBody.innerHTML += `
            <tr>
                <td>${shipment.id}</td>
                <td>${shipment.customer}</td>
                <td>${shipment.status}</td>
                <td>${shipment.destination}</td>
                <td>
                    <button onclick="editShipment('${shipment.id}')">Edit</button>
                    <button onclick="deleteShipment('${shipment.id}')">Delete</button>
                </td>
            </tr>
        `;
    });
}

