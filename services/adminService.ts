import { tablesDB } from "@/lib/appwrite";

export async function getAdminPassword() {

  const response =
    await tablesDB.listRows(
      process.env.APPWRITE_DATABASE_ID!,
      "admin"
    );

  if (
    response.rows.length === 0
  ) {
    return null;
  }

  return response.rows[0];
}