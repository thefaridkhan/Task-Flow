import { NextResponse } from "next/server";   // ✅ MUST ADD

export function getResponseMessage(message, statusCode, successStatus) {
    return NextResponse.json(
        {
            message: message,
            success: successStatus,
        },
        {
            status: statusCode,
        }
    );
}