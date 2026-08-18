import express from "express";
import { client } from "@repo/db/client";
const app = express();
app.use(express.json());

app.get("/",(req,res) => {
    res.send("Hi There");
})
app.post("/signup", async (req,res) => {
    const username = req.body.username;
    const password = req.body.password;
    const user = await client.user.create({
        data: {
            username: username,
            password: password
        }
    })
    res.json({
        message: "Signup sucessful",
        id: user.id
    })
})
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`HTTP server listening on port ${PORT}`);
});