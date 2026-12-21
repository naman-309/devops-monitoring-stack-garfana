import express from "express";
// import doSomeHeavTask from "./heavyTask.js";
import client from "prom-client"
import { doSomeHeavTask } from "./heavyTask.js";
const app = express();
const PORT = process.env.PORT || 8000;
// make  clirt  set for prom 

const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ register: client.register })



app.get("/", (req, res) => {
    return res.json({
        message: "Hello from nkkr express server"
    });
});


app.get("/slow", async (req, res) => {
    try {
        const timeTaken = await doSomeHeavTask();
        return res.json({
            status: "Success",
            message: `Heavy task completed in ${timeTaken}ms`
        });
    } catch (error) {
        return res.status(500).json({
            status: "Error",
            error: "Internal Server Error"
        });
    }
});

app.get("/metrics", async (req, res) => {
    res.setHeader("Content-Type", client.register.contentType);
    const metrics = await client.register.metrics();
    res.send(metrics)

})

app.listen(PORT, () => {
    console.log(`Express server is running at http://localhost:${PORT}`);
});
