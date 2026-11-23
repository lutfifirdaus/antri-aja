import { getPrisma } from "@/lib/db";
import { createRegisterHandler } from "@/lib/register-api";
import { verifyTurnstileToken } from "@/lib/turnstile";

export const dynamic = "force-dynamic";

// Public and unauthenticated: Turnstile gates every registration.
export async function POST(request: Request, ctx: RouteContext<"/api/events/[slug]/register">) {
  const { slug } = await ctx.params;
  const register = createRegisterHandler({
    prisma: getPrisma(),
    verifyTurnstile: (token, ip) => {
      const secret = process.env.TURNSTILE_SECRET_KEY;
      // Fail closed: an unconfigured server must not accept unchecked registrations.
      if (!secret) throw new Error("TURNSTILE_SECRET_KEY is not set");
      return verifyTurnstileToken(token, { secret, remoteIp: ip });
    },
  });
  return register(request, slug);
}
