import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// 1. تمام پروڈکٹس ڈیٹا بیس سے حاصل کرنے کے لیے (GET)
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error("Database fetch error:", error);
    return NextResponse.json({ error: "ڈیٹا بیس سے رابطہ نہیں ہو سکا" }, { status: 500 });
  }
}

// 2. نئی پروڈکٹ ڈیٹا بیس میں شامل کرنے کے لیے (POST)
export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const description = formData.get("description") as string;

    if (!file || !name || !price) {
      return NextResponse.json({ error: "تمام معلومات فراہم کریں" }, { status: 400 });
    }

    // فولڈر بنانا اگر موجود نہ ہو
    const uploadDir = path.join(process.cwd(), "public/uploads");
    await mkdir(uploadDir, { recursive: true });

    // امیج فائل کو محفوظ کرنا
    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    await writeFile(path.join(uploadDir, fileName), buffer);

    // ڈیٹا بیس (NeonDB) میں انٹری کرنا
    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        description,
        image: `/uploads/${fileName}`,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "پروڈکٹ ایڈ کرنے میں غلطی ہوئی" }, { status: 500 });
  }
}