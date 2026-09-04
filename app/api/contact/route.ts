import { NextResponse } from "next/server";
import { z } from "zod";
import { LoopsClient } from "loops";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  message: z.string().min(10),
});

export const POST = async (request: Request) => {
  const apiKey = process.env.LOOPS_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Contact form is not configured yet. Add LOOPS_API_KEY to the environment.",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const { name, email, company, message } = parsed.data;
  const loops = new LoopsClient(apiKey);
  const [firstName, ...rest] = name.trim().split(/\s+/);
  const lastName = rest.join(" ");

  try {
    await loops.sendEvent({
      email,
      eventName: "portfolio_contact",
      contactProperties: {
        firstName,
        ...(lastName ? { lastName } : {}),
        ...(company ? { company } : {}),
        source: "Portfolio contact",
      },
      eventProperties: {
        name,
        company: company ?? "",
        message,
        source: "eliaswambugu.com",
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact]", error);
    return NextResponse.json(
      { error: "Failed to send. Please try again shortly." },
      { status: 502 },
    );
  }
};
