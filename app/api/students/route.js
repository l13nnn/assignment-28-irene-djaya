const API_URL = 'https://course.summitglobal.id/students';

export async function GET() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to fetch students');
    const data = await res.json();
    return Response.json(data.body.data, { status: 200 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Failed to add student');
    const data = await res.json();
    return Response.json(data.body.data, { status: 200 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}