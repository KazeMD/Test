import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const createIntentSchema = z.object({
  appointmentId: z.string().uuid(),
  amountCents: z.number().positive(),
  isDeposit: z.boolean().default(true),
  customerEmail: z.string().email(),
  customerName: z.string(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = createIntentSchema.parse(body);

    // In production with Stripe:
    // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
    // const paymentIntent = await stripe.paymentIntents.create({
    //   amount: data.amountCents,
    //   currency: "usd",
    //   automatic_payment_methods: { enabled: true },
    //   metadata: {
    //     appointmentId: data.appointmentId,
    //     isDeposit: String(data.isDeposit),
    //   },
    //   receipt_email: data.customerEmail,
    //   description: data.isDeposit
    //     ? `Deposit for Appointment ${data.appointmentId}`
    //     : `Balance for Appointment ${data.appointmentId}`,
    // });
    // return NextResponse.json({ clientSecret: paymentIntent.client_secret });

    return NextResponse.json({
      clientSecret: "pi_mock_secret_" + crypto.randomUUID(),
      paymentIntentId: "pi_" + crypto.randomUUID(),
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request", details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: "Failed to create payment intent" }, { status: 500 });
  }
}
