const express = require('express');
const app = express();

app.use(express.static("public"));


app.get("/api/status", (req, res) => {
    res.json({ cpu: Math.floor(Math.random() * 100), ram: Math.floor(Math.random() * 100) });
});


app.listen(3000,"0.0.0.0",  () => {
    console.log("Server is running on port 3000");
});     
