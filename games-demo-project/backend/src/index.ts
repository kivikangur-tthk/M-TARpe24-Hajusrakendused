import "dotenv/config";
import express from "express";
import cors from "cors";
import swaggerUI from "swagger-ui-express"
import swaggerDoc from "./docs/swagger-autogen.json" with { type: "json" }
import { sync } from "./db.ts"
import appRoutes from "./routes/appRoutes.ts";
import cookieParser from "cookie-parser";

const port = Number(process.env.PORT || 8080);
const host = process.env.HOST || "localhost";
const isLocal = !host || host === "localhost" || host === "127.0.0.1";

const app = express();

const frontendURL = process.env.FRONTEND_URL;

if(!process.env.JWT_SECRET || !frontendURL) {
    throw new Error ("SIRE! DO CONFIGURE THE TOKEN SECRET AND THYNE FRONT END ADDRESS - POST HASTE!")
}

app.use(cors({
    origin: frontendURL,
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())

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