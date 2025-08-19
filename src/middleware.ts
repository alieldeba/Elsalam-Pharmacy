// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";
// import { getLoggedUser } from "./api/users";

// // TODO: Make sure that token is valid
// export async function middleware(request: NextRequest) {
//   const userData = await getLoggedUser(request.cookies.get("token")?.value);

//   if (request.nextUrl.pathname.startsWith("/dashboard")) {
//     return userData.role === "admin"
//       ? NextResponse.next()
//       : NextResponse.redirect(new URL("/login", request.url));
//   }

//   if (request.nextUrl.pathname.startsWith("/cart")) {
//     return userData
//       ? NextResponse.next()
//       : NextResponse.redirect(new URL("/login", request.url));
//   }

//   if (request.nextUrl.pathname.startsWith("/account")) {
//     return userData
//       ? NextResponse.next()
//       : NextResponse.redirect(new URL("/login", request.url));
//   }

//   return !userData
//     ? NextResponse.next()
//     : NextResponse.redirect(new URL("/", request.url));
// }

// export const config = {
//   matcher: [
//     "/login",
//     "/signup",
//     "/forgot-password",
//     "/cart",
//     "/account/:path*",
//     "/dashboard/:path*",
//   ],
// };

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!);
      // حط اليوزر في request headers
      const requestHeaders = new Headers(req.headers);
      requestHeaders.set("x-user", JSON.stringify(decoded));

      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    } catch (err) {
      console.log("Invalid token");
    }
  }

  return NextResponse.next();
}
