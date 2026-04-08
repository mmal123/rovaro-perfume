import { defineConfig } from "drizzle-kit";

// شيلنا path.join عشان نخلي المسار بسيط ومباشر للويندوز
export default defineConfig({
  schema: "./src/schema/index.ts", 
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_cpUkeRvT84dS@ep-sparkling-violet-ammmekd2.c-5.us-east-1.aws.neon.tech/neondb?sslmode=require",
  },
});