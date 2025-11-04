import axios from "axios";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const search = searchParams.get("search") || "";
  const offset = (page - 1) * limit;

  try {
    const response = await axios.get(`http://localhost:8001/api/web/v1/products`, {
      params: { page, limit, offset, search },
    });

    // 👇 Pastikan backend kirim total data sebenarnya
    const data = response.data.data || response.data;
    const total = response.data.total || data.total || 0;

    return NextResponse.json({
      data: data.items || data,
      total,
      page,
      limit,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
