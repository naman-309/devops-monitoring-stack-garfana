import express from "express";
// import doSomeHeavTask from "./heavyTask.js";
import client from "prom-client"
import responseTime from "response-time";
import { doSomeHeavTask } from "./heavyTask.js";
const app = express();
const PORT = process.env.PORT || 8000;
// make  clirt  set for prom 

const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ register: client.register })

// Custom Histogram metric (API response time track karne ke liye)
const reqResTime = new client.Histogram({
    name: "http_express_req_res_time",
    help: "This tells how much time is taken by req and res",
    labelNames: ["method", "route", "status_code"],
    buckets: [1, 50, 100, 200, 400, 500, 800, 1000, 2000],
});

// Middleware jo har request ka time measure karke Prometheus ko dega
app.use(
    responseTime((req, res, time) => {
        reqResTime
            .labels({
                method: req.method,
                route: req.url,
                status_code: res.statusCode,
            })
            .observe(time);
    })
);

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

app.listen(8000, "0.0.0.0", () => {
    console.log("Server running on port 8000");
});