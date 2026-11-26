export function GET() { return Response.json({ data: { status: "ok", service: "st-group-api", version: "v1", timestamp: new Date().toISOString() } }); }
