import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  try {
    // In production:
    // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
    // const event = stripe.webhooks.constructEvent(
    //   body,
    //   signature,
    //   process.env.STRIPE_WEBHOOK_SECRET!
    // );

    // switch (event.type) {
    //   case "payment_intent.succeeded":
    //     await handlePaymentSuccess(event.data.object);
    //     break;
    //   case "payment_intent.payment_failed":
    //     await handlePaymentFailure(event.data.object);
    //     break;
    //   case "customer.subscription.created":
    //     await handleSubscriptionCreated(event.data.object);
    //     break;
    //   case "customer.subscription.deleted":
    //     await handleSubscriptionDeleted(event.data.object);
    //     break;
    // }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook error:", error);
    return NextResponse.json({ error: "Webhook failed" }, { status: 400 });
  }
}
