import { NextResponse } from "next/server";

export default function proxy(request) {
    const authToken = request.cookies.get("authToken")?.value;
    const path = request.nextUrl.pathname;

    // ✅ API skip
    if (path.startsWith("/api")) {
        return NextResponse.next();
    }

    // ✅ Home page always allowed
    if (path === "/") {
        return NextResponse.next();
    }

    const isAuthPage =
        path === "/login" || path === "/signup";

    // ✅ Login/Signup
    if (isAuthPage) {
        if (authToken) {
            return NextResponse.redirect(new URL("/profile/user", request.url));
        }
        return NextResponse.next();
    }

    // ✅ Protected routes
    if (!authToken) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/add-task",
        "/show-task",
        "/profile/:path*",
        "/login",
        "/signup"
    ],
};