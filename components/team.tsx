"use client"

export default function Team() {
  const team = [
    { name: "Sarah Laurent", role: "Directrice Créative", specialty: "Branding & Design" },
    { name: "Marc Dubois", role: "Lead Developer", specialty: "Développement Web" },
    { name: "Emma Rousseau", role: "Marketing Manager", specialty: "Stratégie Digital" },
    { name: "Alex Martin", role: "UX/UI Designer", specialty: "Experience Design" },
  ]

  return (
    <section id="team" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Notre <span className="text-accent">Équipe</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Des experts passionnés prêts à réaliser vos projets.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-card border border-accent/10 rounded-xl p-6 text-center hover:border-accent/50 transition-all duration-300 group"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent to-primary opacity-40"></div>
              <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
              <p className="text-sm text-accent font-semibold mb-2">{member.role}</p>
              <p className="text-sm text-muted-foreground">{member.specialty}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
