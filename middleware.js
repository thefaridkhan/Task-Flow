import { NextResponse } from "next/server";

export function middleware(request) {
    console.log("middleware executed");

    const authToken = request.cookies.get("authToken")?.value;
    const path = request.nextUrl.pathname;

    // ✅ API routes ko skip karo
    if (path.startsWith("/api")) {
        return NextResponse.next();
    }

    const isAuthPage =
        path === "/login" || path === "/signup";

    // ✅ Agar login/signup page pe hai
    if (isAuthPage) {
        if (authToken) {
            return NextResponse.redirect(new URL("/profile/user", request.url));
        }
        return NextResponse.next();
    } else {

        // ✅ Protected routes
        if (!authToken) {
            return NextResponse.redirect(new URL("/login", request.url));
        }

        return NextResponse.next();
    }
}

export const config = {
    matcher: [
        "/add-task",
        "/show-task",
        "/profile/:path*",
        "/login",
        "/signup",
        "/"
    ],
};