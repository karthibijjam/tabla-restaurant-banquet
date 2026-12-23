import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";

    if (!name || !phone || phone.length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid name and phone number." },
        { status: 400 }
      );
    }

    // Lead payload ready for CRM / WhatsApp / Email webhook integration
    const lead = {
      name,
      phone,
      inquiryType: body?.inquiryType || "banquet",
      eventType: body?.eventType || null,
      hallName: body?.hallName || null,
      packageTier: body?.packageTier || null,
      timeSlot: body?.timeSlot || null,
      eventDate: body?.eventDate || null,
      guests: body?.guests || null,
      addons: Array.isArray(body?.addons) ? body.addons : [],
      estimatedBudget: body?.estimatedBudget || null,
      notes: body?.notes || "",
      receivedAt: new Date().toISOString(),
    };

    console.info("[Tabla Lead Captured]", lead);

    return NextResponse.json({ ok: true, lead });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
