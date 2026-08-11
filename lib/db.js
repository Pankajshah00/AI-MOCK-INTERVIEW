import clientPromise from "./mongodb";

const DATABASE_NAME = "ai-interview-mocker";

export async function getDatabase() {
  const client = await clientPromise;

  return client.db(DATABASE_NAME);
}