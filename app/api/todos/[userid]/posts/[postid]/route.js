import { NextResponse } from "next/server";

export async function GET(request,{params}) {
    const {userid, postid}=await params
    console.log("user id :",userid)
    console.log("post id ",postid)

    return NextResponse.json(params)
}