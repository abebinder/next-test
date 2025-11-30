import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const numberParam = searchParams.get("number");

  if (!numberParam) {
    return NextResponse.json(
      { error: "Number parameter is required" },
      { status: 400 }
    );
  }

  const number = parseFloat(numberParam);

  if (isNaN(number)) {
    return NextResponse.json(
      { error: "Invalid number provided" },
      { status: 400 }
    );
  }

  return NextResponse.json({ result: number * 2 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { number } = body;

    if (number === undefined || number === null) {
      return NextResponse.json(
        { error: "Number is required in request body" },
        { status: 400 }
      );
    }

    const numValue = parseFloat(number);

    if (isNaN(numValue)) {
      return NextResponse.json(
        { error: "Invalid number provided" },
        { status: 400 }
      );
    }

    return NextResponse.json({ result: numValue * 2 });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid JSON in request body" },
      { status: 400 }
    );
  }
}

