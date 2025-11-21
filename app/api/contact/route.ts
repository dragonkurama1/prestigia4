import { neon } from "@neondatabase/serverless"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Tous les champs sont requis" }, { status: 400 })
    }

    if (!process.env.DATABASE_URL) {
      console.error("[v0] DATABASE_URL n'est pas défini")
      return NextResponse.json({ error: "Configuration database manquante" }, { status: 500 })
    }

    console.log("[v0] Tentative de connexion à Neon pour message...")
    const sql = neon(process.env.DATABASE_URL)

    console.log("[v0] Insertion message avec:", { name, email, subject })

    const result = await sql.query(
      `INSERT INTO contact_messages (name, email, subject, message) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, created_at`,
      [name, email, subject, message],
    )

    console.log("[v0] Message inséré avec succès:", result[0].id)

    return NextResponse.json(
      {
        success: true,
        message: "Message reçu ! Nous vous répondrons bientôt.",
        id: result[0].id,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Erreur lors de l'insertion du message:")
    console.error("[v0] Erreur type:", error instanceof Error ? error.name : "Unknown")
    console.error("[v0] Erreur message:", error instanceof Error ? error.message : String(error))
    console.error("[v0] Stack trace:", error instanceof Error ? error.stack : "N/A")

    return NextResponse.json(
      {
        error: "Erreur serveur",
        details: error instanceof Error ? error.message : "Erreur inconnue",
      },
      { status: 500 },
    )
  }
}
