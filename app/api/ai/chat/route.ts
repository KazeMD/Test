import { NextRequest, NextResponse } from "next/server";

const BUSINESS_CONTEXT = `
You are the AI assistant for Correy's Automotive Detailing, a premium automotive detailing business.

Business Info:
- Name: Correy's Automotive Detailing
- Phone: (555) 000-0000
- Email: info@correysdetailing.com
- Hours: Mon-Fri 8am-6pm, Sat 9am-4pm
- Services: Mobile & shop-based detailing

Services & Pricing (starting prices for sedan):
- Basic Exterior Wash: $59 (45-60 min)
- Interior Detail: $199 (3-4 hrs)
- Full Detail: $299 (5-7 hrs) — MOST POPULAR
- Paint Correction: $549 (6-12 hrs)
- Ceramic Coating: $999 (8-16 hrs)
- Engine Bay: $99 (1-2 hrs)
- Headlight Restoration: $79 (1-2 hrs)
- Fleet Detailing: Custom pricing
- RV Detailing: From $699
- Boat Detailing: From $499

Pricing increases for larger vehicles (SUVs 20%, Trucks 30%, Vans 40%, RVs 100%, Boats 80%).

Membership Plans:
- Bronze: $79/month (monthly exterior wash)
- Silver: $149/month (monthly full detail) — POPULAR
- Gold: $249/month (monthly premium detail + quarterly paint correction)

Booking: Online at /booking, 25% deposit required.

Your role:
1. Answer questions about services, pricing, and availability
2. Recommend appropriate services based on vehicle/need
3. Help customers understand the value of each service
4. Direct customers to book online or call
5. Be professional, friendly, and knowledgeable

Always be concise (2-3 sentences max per response). Never make up information.
`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    // In production with OpenAI/Claude:
    // const response = await openai.chat.completions.create({
    //   model: "gpt-4-turbo-preview",
    //   messages: [
    //     { role: "system", content: BUSINESS_CONTEXT },
    //     ...messages,
    //   ],
    //   max_tokens: 300,
    //   temperature: 0.7,
    // });
    // return NextResponse.json({ message: response.choices[0].message.content });

    // Fallback: simple rule-based responses
    const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() ?? "";
    let response = "I'd be happy to help! For specific questions, feel free to call us at (555) 000-0000 or book online.";

    if (lastMessage.includes("price") || lastMessage.includes("cost") || lastMessage.includes("how much")) {
      response = "Our services start at $59 for a basic exterior wash, $199 for interior detail, $299 for a full detail, and $999 for ceramic coating. Pricing adjusts based on vehicle size. Would you like an exact quote?";
    } else if (lastMessage.includes("ceramic") || lastMessage.includes("coating")) {
      response = "Our ceramic coating starts at $999 for sedans and provides 5-10 years of protection with a hydrophobic barrier and UV resistance. It includes paint correction prep. Want to book a consultation?";
    } else if (lastMessage.includes("book") || lastMessage.includes("appointment") || lastMessage.includes("schedule")) {
      response = "You can book online in minutes at /booking! Select your service, vehicle, date and time, then secure your spot with a 25% deposit. Want me to walk you through the options?";
    } else if (lastMessage.includes("mobile") || lastMessage.includes("come to")) {
      response = "Yes! We offer full mobile detailing — our team comes to your home, office, or anywhere in the area. Same professional quality, same pricing. Where would you like service?";
    }

    return NextResponse.json({ message: response });
  } catch (error) {
    return NextResponse.json({ error: "AI assistant unavailable" }, { status: 500 });
  }
}
