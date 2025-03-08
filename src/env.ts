import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

/**
 * Alerts you at build time when you're missing env variables.
 * @see https://env.t3.gg/docs/nextjs
 */
export const env = createEnv({
  server: {
    DATABASE_URL: z.string().url(),
  },

  //   client: {},

  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
  },

  //   emptyStringAsUndefined: true,
});
