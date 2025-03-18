import { db } from "@/db";
import { dummyAssets } from "./dummy";

export async function getDummyAssets() {
  return dummyAssets;
}

export async function getAssets() {
  const assets = await db.query.propertiesTable.findMany();

  return assets;
}
