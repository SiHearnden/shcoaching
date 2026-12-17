import { NextResponse } from "next/server";

// Optional password protection. The site is only locked when the SITE_PASSWORD
// environment variable is set (on Vercel: Project Settings → Environment Variables).
// Leave it unset on your own computer and the site opens as normal.
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

export function middleware(req) {
  const password = process.env.SITE_PASSWORD;
  if (!password) return NextResponse.next();

  const header = req.headers.get("authorization") || "";
  const [scheme, encoded] = header.split(" ");
  if (scheme === "Basic" && encoded) {
    const decoded = atob(encoded);
    const given = decoded.slice(decoded.indexOf(":") + 1);
    if (given === password) return NextResponse.next();
  }

  return new NextResponse("Password required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Simon Hearnden Coaching", charset="UTF-8"' },
  });
}
