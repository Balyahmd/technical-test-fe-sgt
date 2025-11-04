import axios from "axios";
import { NextResponse } from "next/server";

const BASE_URL = "http://localhost:8001/api/web/v1";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("product_id");

  try {
    const response = await axios.get(`${BASE_URL}/product?product_id=${id}`);
    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const data = await req.json();

  try {
    const response = await axios.post(`${BASE_URL}/product`, data);
    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("product_id");
  const data = await req.json();

  if (!id) {
    return NextResponse.json({ error: "Missing product_id parameter" }, { status: 400 });
  }

  try {
    const response = await axios.put(`${BASE_URL}/product?product_id=${id}`, data);
    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

