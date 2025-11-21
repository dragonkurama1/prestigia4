import { neon } from "@neondatabase/serverless"

export async function GET() {
  try {
    const sql = neon(process.env.DATABASE_URL!)
    const quotes = await sql.query("SELECT * FROM quotes ORDER BY created_at DESC")
    return Response.json({ success: true, data: quotes })
  } catch (error) {
    console.error("Erreur lors de la récupération des devis:", error)
    return Response.json({ success: false, error: "Impossible de récupérer les devis" }, { status: 500 })
  }
}
