import "dotenv/config";
import express from "express";
import cors from "cors";
import swaggerUI from "swagger-ui-express"
import swaggerDoc from "./docs/swagger-autogen.json" with { type: "json" }
import { sync } from "./db.ts"
import appRoutes from "./routes/appRoutes.ts";

const port = Number(process.env.PORT || 8080);
const host = process.env.HOST || "localhost";
const isLocal = !host || host === "localhost" || host === "127.0.0.1";

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL
}))
app.use(express.json())
const swaggerConfig = {
  ...swaggerDoc,
  host: isLocal ? `localhost:${port}` : host,
  schemes: [isLocal ? "http" : "https"],
};

app.use("/docs", swaggerUI.serve, swaggerUI.setup(swaggerConfig));
appRoutes(app);


app.listen(port, async () => {
    if (process.env.SYNC === "true") {
        await sync();
    }
    console.log(`api jookseb aadressil ${host}:${port}`)
})