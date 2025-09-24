let scanHistory = []; // Top of script.js

function checkMedicine() {
    const fileInput = document.getElementById('upload');
    const resultDiv = document.getElementById('result');
    const scannerDiv = document.getElementById('scanner');
    const progressBarDiv = document.getElementById('progressBar');
    const progressBar = progressBarDiv.querySelector('.progress-bar');

    resultDiv.innerHTML = "";

    if (!fileInput.files.length) {
        resultDiv.innerHTML = "<p class='text-warning fw-bold'>Please upload an image first.</p>";
        return;
    }

    // Show scanner & progress bar
    scannerDiv.style.display = "block";
    progressBarDiv.style.display = "block";
    progressBar.style.width = "0%";

    let width = 0;
    const progressInterval = setInterval(() => {
        if (width >= 100) {
            clearInterval(progressInterval);
        } else {
            width += 5; // Increase progress
            progressBar.style.width = width + "%";
        }
    }, 75); // 75ms * 20 steps ≈ 1.5s total

    setTimeout(() => {  // simulate scanning delay
        scannerDiv.style.display = "none";
        progressBarDiv.style.display = "none";

        const uploadedFile = fileInput.files[0].name.toLowerCase();

        // Determine status text, medicineName, expiryText
        let statusText = "";
        let medicineName = "";
        let expiryText = "";

        if (uploadedFile.includes("paracetamol")) {
            medicineName = "Paracetamol 500mg";
            expiryText = "31-Dec-2025";
            const expiryDate = new Date("2025-12-31");
            const today = new Date();

            if (today > expiryDate) {
                statusText = "Expired";
            } else {
                statusText = "Genuine Medicine";
            }
        } else {
            medicineName = "Unknown";
            expiryText = "N/A";
            statusText = "Fake Medicine";
        }

        // Create colored badge
        let statusHTML = "";
        if (statusText === "Genuine") {
            statusHTML = `<span class="badge bg-success">${statusText}</span>`;
        } else if (statusText === "Expired") {
            statusHTML = `<span class="badge bg-danger">${statusText}</span>`;
        } else {
            statusHTML = `<span class="badge bg-warning text-dark">${statusText}</span>`;
        }

        // Show result
        resultDiv.innerHTML = `<p>${statusHTML}</p>`;
        if (medicineName !== "Unknown") {
            resultDiv.innerHTML += `<p>Name: ${medicineName}</p>`;
            resultDiv.innerHTML += `<p>Expiry Date: ${expiryText}</p>`;
            resultDiv.innerHTML += "<p>Manufacturer: ABC Pharma</p>";
        }

        // Add to history
        scanHistory.push({ medicineName, statusText, expiryText });
        updateHistoryTable();

    }, 1500); // match the progress bar timing
}

// Update history table
function updateHistoryTable() {
    const tableBody = document.querySelector("#historyTable tbody");
    tableBody.innerHTML = "";

    scanHistory.forEach((item, index) => {
        // Add colored badge in history too
        let badge = "";
        if (item.statusText === "Genuine") {
            badge = `<span class="badge bg-success">${item.statusText}</span>`;
        } else if (item.statusText === "Expired") {
            badge = `<span class="badge bg-danger">${item.statusText}</span>`;
        } else {
            badge = `<span class="badge bg-warning text-dark">${item.statusText}</span>`;
        }

        const row = `<tr>
            <td>${index + 1}</td>
            <td>${item.medicineName}</td>
            <td>${badge}</td>
            <td>${item.expiryText}</td>
        </tr>`;
        tableBody.innerHTML += row;
    });
}

// Download CSV report
function downloadReport() {
    if (scanHistory.length === 0) {
        alert("No scan history to download.");
        return;
    }

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Medicine,Status,Expiry Date\n";

    scanHistory.forEach(item => {
        csvContent += `${item.medicineName},${item.statusText},${item.expiryText}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "scan_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
function previewImage(event) {
    const preview = document.getElementById('preview');
    preview.src = URL.createObjectURL(event.target.files[0]);
}
