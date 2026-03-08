import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { unlink } from "fs/promises";
import path from "path";

/**
 * DELETE /api/products/[id]
 * Logic: 
 * 1. Find the product to get the image path.
 * 2. Delete the physical image file from /public/uploads.
 * 3. Delete the database record.
 */

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // 1. Fetch product to get the image filename before deleting record
    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // 2. Delete the physical image file from public/uploads
    // We remove the leading '/' from the saved path (e.g., '/uploads/file.jpg' -> 'uploads/file.jpg')
    const imagePath = path.join(process.cwd(), "public", product.image);

    try {
      await unlink(imagePath);
      console.log(`Successfully deleted image: ${imagePath}`);
    } catch (err) {
      // If image is already gone or path is wrong, we log it but continue 
      // so the database record can still be cleaned up.
      console.error("Image file not found on disk, skipping file deletion.");
    }

    // 3. Delete from Prisma Database
    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Product and image deleted successfully" });
  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/products/[id]
 * Useful for a Single Product Detail page
 */
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: params.id },
    });

    if (!product) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ error: "Fetch error" }, { status: 500 });
  }
}