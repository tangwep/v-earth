const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

/*
    Demo Contract
    Later replace this with:

    const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ABI,
        signer
    );
*/

const blockchainStorage = {};

const contract = {

    async updateMeter(meterId, energy, tamper) {

        blockchainStorage[meterId] = {
            meterId,
            energy,
            tamper,
            timestamp: new Date().toISOString()
        };

        return blockchainStorage[meterId];
    },

    async getMeter(meterId) {

        return blockchainStorage[meterId];

    }

};


// ----------------------
// Update Meter
// ----------------------

app.post("/update", async (req, res) => {

    try {

        const { meterId, energy, tamper } = req.body;

        const result = await contract.updateMeter(
            meterId,
            energy,
            tamper
        );

        res.json({
            success: true,
            data: result
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});


// ----------------------
// Read Meter
// ----------------------

app.get("/meter/:id", async (req, res) => {

    try {

        const meter = await contract.getMeter(
            req.params.id
        );

        if (!meter) {

            return res.status(404).json({
                success: false,
                message: "Meter not found"
            });

        }

        res.json(meter);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});


app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});