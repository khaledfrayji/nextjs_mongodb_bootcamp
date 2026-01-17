import connectMongo from "@/lib/mongodb";
import Developer from "@/models/Developer";
import { NextResponse } from "next/server";
export async function GET(){
    try{
        await connectMongo();
        const devs = await Developer.find().sort({createdAt: -1});
        return NextResponse.json(devs);
    }catch(error){
        return NextResponse.json({error: "Failed to fetch developers"}, {status: 500});
    }
}
export async function POST(request: Request){
  try{
        const body = await request.json();
        await connectMongo();
        const created = await Developer.create({
            name: body.name,
            role: body.role,
            skills: body.skills ?? [],
            yearsOfExp: body.yearsOfExp ?? 0,
        }
        );
    
    return NextResponse.json(created, {status: 201});
    }catch(error){
        return NextResponse.json(
    {message: "Failed to create developer", error: String(error)}, {status: 500});
        }

    }


  