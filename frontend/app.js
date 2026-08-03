async function updateMeter() {

    const meterId = document.getElementById("meterId").value;
    const energy = document.getElementById("energy").value;
    const tamper = document.getElementById("tamper").checked;

    const response = await fetch("http://localhost:3000/update", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            meterId,
            energy,
            tamper
        })
    });

    const data = await response.json();

    document.getElementById("outMeter").innerText = data.data.meterId;
    document.getElementById("outEnergy").innerText = data.data.energy;
    document.getElementById("outTamper").innerText =
        data.data.tamper ? "YES" : "NO";
    document.getElementById("outTime").innerText =
        data.data.timestamp;
}