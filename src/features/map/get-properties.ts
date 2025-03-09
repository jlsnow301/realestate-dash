import { seattleHouses } from "./dummy";

// export async function getProperties() {
//   const properties = await db.query.properties.findMany();

//   return properties;
// }

export async function getProperties() {
  return seattleHouses;
}
