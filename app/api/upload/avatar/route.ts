import { randomUUID } from "node:crypto"
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { NextResponse } from "next/server"

const MAX_SIZE = 2 * 1024 * 1024 // 2MB

const allowedTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file")

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file was provided." },
        { status: 400 }
      )
    }

    const extension = allowedTypes[file.type]
    if (!extension) {
      return NextResponse.json(
        { error: "Only JPG, PNG or WebP images are allowed." },
        { status: 400 }
      )
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "Photo must be 2MB or smaller." },
        { status: 400 }
      )
    }

    const bytes = Buffer.from(await file.arrayBuffer())
    const filename = `${randomUUID()}.${extension}`
    const uploadDir = path.join(process.cwd(), "public", "uploads", "avatars")

    await mkdir(uploadDir, { recursive: true })
    await writeFile(path.join(uploadDir, filename), bytes)

    return NextResponse.json(
      { url: `/uploads/avatars/${filename}` },
      { status: 201 }
    )
  } catch (err) {
    console.error("Avatar upload failed:", err)
    return NextResponse.json(
      { error: "Failed to upload the photo. Please try again." },
      { status: 500 }
    )
  }
}
