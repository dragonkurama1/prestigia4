import { neon } from "@neondatabase/serverless"

export async function GET() {
  try {
    const sql = neon(process.env.DATABASE_URL!)
    const messages = await sql.query("SELECT * FROM contact_messages ORDER BY created_at DESC")
    return Response.json({ success: true, data: messages })
  } catch (error) {
    console.error("Erreur lors de la récupération des messages:", error)
    return Response.json({ success: false, error: "Impossible de récupérer les messages" }, { status: 500 })
  }
}
