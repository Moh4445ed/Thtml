

const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// استقبال الطلبات من المتجر
app.post('/checkout', (req, res) => {
    const data = req.body;
    console.log("New Order for Mohamed Hassan:", data);
    
    res.json({
        status: "success",
        message: "Order Received Successfully by MH Backend!"
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
