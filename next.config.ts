import type { NextConfig } from "next";
import { missing } from "./content";

if (missing.length) {
  console.warn(`\n⚠ À compléter avant la mise en ligne : ${missing.join(", ")}\n`);
}

const config: NextConfig = { poweredByHeader: false };

export default config;
