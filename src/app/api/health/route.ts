export function GET() {
  return Response.json({
    ok: true,
    service: "e-book-learning",
    timestamp: new Date().toISOString(),
  });
}
