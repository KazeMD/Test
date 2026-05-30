import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const createAppointmentSchema = z.object({
  serviceId: z.string().uuid(),
  vehicleType: z.enum(["coupe", "sedan", "suv", "truck", "van", "rv", "boat"]),
  addons: z.array(z.string()).optional(),
  scheduledAt: z.string().datetime(),
  serviceAddress: z.string().min(1),
  customerName: z.string().min(1),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(10),
  notes: z.string().optional(),
  vehicleInfo: z
    .object({
      make: z.string().optional(),
      model: z.string().optional(),
      year: z.number().optional(),
      color: z.string().optional(),
    })
    .optional(),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const customerId = searchParams.get("customerId");
    const employeeId = searchParams.get("employeeId");
    const date = searchParams.get("date");

    // In production: query from database with filters
    // const appointments = await db.query.appointments.findMany({
    //   where: and(
    //     status ? eq(appointmentsTable.status, status) : undefined,
    //     customerId ? eq(appointmentsTable.customerId, customerId) : undefined,
    //   ),
    //   with: { customer: true, vehicle: true, service: true, employee: true }
    // });

    return NextResponse.json({
      success: true,
      data: [],
      meta: { total: 0, page: 1, pageSize: 20 },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = createAppointmentSchema.parse(body);

    // In production:
    // 1. Validate availability
    // 2. Calculate pricing
    // 3. Create Stripe payment intent for deposit
    // 4. Create appointment record
    // 5. Send confirmation email via Resend
    // 6. Send SMS via Twilio
    // 7. Create notification

    const appointmentNumber = `APT-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({
      success: true,
      data: {
        id: crypto.randomUUID(),
        appointmentNumber,
        status: "pending",
        ...data,
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Validation failed", details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, error: "Failed to create appointment" },
      { status: 500 }
    );
  }
}
