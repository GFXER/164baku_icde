import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src', 'data', 'sales_db.json');

export async function GET() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      return NextResponse.json({ error: 'Database file not found' }, { status: 404 });
    }
    const fileContents = fs.readFileSync(DB_PATH, 'utf8');
    const data = JSON.parse(fileContents);
    return NextResponse.json(data);
  } catch (error) {
    console.error("GET DB Error:", error);
    return NextResponse.json({ error: 'Failed to read database' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { collection, record } = body;
    
    if (!fs.existsSync(DB_PATH)) {
      return NextResponse.json({ error: 'Database file not found' }, { status: 404 });
    }

    const fileContents = fs.readFileSync(DB_PATH, 'utf8');
    const data = JSON.parse(fileContents);
    
    if (collection && data[collection]) {
      // Auto-assign ID if missing
      const newRecord = {
        ...record,
        id: record.id || `${collection === 'directSales' ? 'DS' : 'DFS'}-${Date.now().toString().slice(-4)}`,
        date: record.date || new Date().toISOString().split('T')[0]
      };

      data[collection].push(newRecord);
      fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
      return NextResponse.json({ success: true, data });
    } else {
      return NextResponse.json({ error: 'Invalid collection specified' }, { status: 400 });
    }
  } catch (error) {
    console.error("POST DB Error:", error);
    return NextResponse.json({ error: 'Failed to update database' }, { status: 500 });
  }
}
