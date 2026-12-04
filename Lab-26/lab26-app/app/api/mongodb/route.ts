import { NextResponse } from "next/server";
import { getMongoDb } from "@/lib/db";

// 3. (B) Fetch data from MongoDB
export async function GET() {
  let clientRef: { close: () => Promise<void> } | null = null;
  try {
    const { client, db } = await getMongoDb();
    clientRef = client;
    const docs = await db.collection("items").find({}).limit(50).toArray();
    return NextResponse.json({ success: true, data: docs });
  } catch {
    return NextResponse.json(
      { success: false, msg: "Could not fetch from MongoDB" },
      { status: 500 }
    );
  } finally {
    await clientRef?.close().catch(() => undefined);
  }
}
