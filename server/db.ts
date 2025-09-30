import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@shared/schema";

// Only initialize database if DATABASE_URL is provided
export const db = process.env.DATABASE_URL ? drizzle(postgres(process.env.DATABASE_URL), { schema }) : null;
