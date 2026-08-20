import path from "node:path";
import dotenv from "dotenv";
import { PrismaClient } from "../generated/prisma/client/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

dotenv.config({ path: path.resolve(process.cwd(), "../../packages/prisma/.env") });

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

export const client = new PrismaClient({ adapter });
