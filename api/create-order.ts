import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { priceOrder } from "../src/lib/order.js";
import { orderRequestSchema } from "../src/lib/schema.js";

export async function POST(request: Request) {
  const parsed = orderRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid order" }, { status: 400 });

  let totals;
  try {
    totals = priceOrder(parsed.data.lines, parsed.data.currency);
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 409 });
  }

  if (!getApps().length) {
    initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT ?? "{}")) });
  }
  const ref = getFirestore().collection("orders").doc();
  const order = { ...parsed.data, ...totals, id: ref.id, status: "new", createdAt: new Date().toISOString() };
  await ref.set(order);
  return Response.json(order, { status: 201 });
}
