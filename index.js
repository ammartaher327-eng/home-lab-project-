const express = require('express');
const app = express();
let latest = { cpu: 0, ram: 0 };
const lim = 10000


app.use(express.json());
app.use(express.static('public'));  


app.post("/api/stats", (req, res) => {
    latest = { cpu: req.body.cpu, ram: req.body.ram , time: Date.now()};
    
    res.json({ok: true});
}
);

app.get("/api/status", (req, res) => {
    let online = (Date.now() - latest.time) < lim;
    
    res.json({cpu: latest.cpu, ram: latest.ram, online: online});
});


  



app.listen(3000,"0.0.0.0",  () => {
    console.log("Server is running on port 3000");
});     
