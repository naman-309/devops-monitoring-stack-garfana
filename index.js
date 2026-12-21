import express from "express";
import doSomeHeavTask from "./heavyTask.js";

const app = express();
const PORT = process.env.PORT || 8000;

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

app.listen(PORT, () => {
    console.log(`Express server is running at http://localhost:${PORT}`);
});
