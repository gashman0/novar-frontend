import { geolocation, next } from "@vercel/functions";

const BLOCKED_COUNTRIES = new Set(
  (process.env.BLOCKED_COUNTRIES || "")
    .split(",")
    .map((country) => country.trim().toUpperCase())
    .filter((country) => /^[A-Z]{2}$/.test(country))
);

export default function proxy(request: Request) {
  const { country } = geolocation(request);

  console.log("[COUNTRY RESTRICTION]", {
    country,
    path: new URL(request.url).pathname,
  });

  // Fail closed if Vercel cannot identify the visitor's country.
  if (!country || !/^[A-Z]{2}$/.test(country)) {
    return new Response("Unable to verify your location.", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  // Block restricted countries.
  if (BLOCKED_COUNTRIES.has(country.toUpperCase())) {
    return new Response(
      "403 Forbidden - Access to InvestNovar is unavailable in your region.",
      {
        status: 403,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
        },
      }
    );
  }

  return next();
}