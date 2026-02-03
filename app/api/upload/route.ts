import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';

export async function POST(request: Request) {
    try {
        const data = await request.formData();
        const file: File | null = data.get('file') as unknown as File;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Save to public/uploads
        const filename = `${Date.now()}-${file.name.replace(/\s/g, '-')}`;
        const path = join(process.cwd(), 'public/uploads', filename);

        // Ensure directory exists (basic check, simplified for demo)
        const fs = require('fs');
        if (!fs.existsSync(join(process.cwd(), 'public/uploads'))) {
            fs.mkdirSync(join(process.cwd(), 'public/uploads'), { recursive: true });
        }

        await writeFile(path, buffer);

        return NextResponse.json({ url: `/uploads/${filename}` });
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}
