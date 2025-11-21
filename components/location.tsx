"use client"

import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function Location() {
  return (
    <section id="location" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Notre <span className="text-accent">Localisation</span>
          </h2>
          <p className="text-lg text-muted-foreground">Visitez nos bureaux ou contactez-nous pour une rencontre</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Carte Google Maps */}
          <div className="rounded-2xl overflow-hidden border border-accent/20 shadow-2xl h-96 lg:h-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.171149524265!2d2.3522!3d48.8566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2s75001%20Paris!5e0!3m2!1sfr!2sfr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Informations de contact */}
          <div className="space-y-8">
            <div className="bg-card border border-accent/10 rounded-xl p-6 hover:border-accent/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Adresse</h3>
                  <p className="text-muted-foreground">
                    123 Avenue des Champs-Élysées
                    <br />
                    75008 Paris, France
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-accent/10 rounded-xl p-6 hover:border-accent/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <Phone className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Téléphone</h3>
                  <p className="text-muted-foreground">
                    <a href="tel:+33123456789" className="hover:text-accent transition-colors">
                      +33 1 23 45 67 89
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-accent/10 rounded-xl p-6 hover:border-accent/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <Mail className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Email</h3>
                  <p className="text-muted-foreground">
                    <a href="mailto:contact@prestigia.fr" className="hover:text-accent transition-colors">
                      contact@prestigia.fr
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-accent/10 rounded-xl p-6 hover:border-accent/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <Clock className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Horaires</h3>
                  <p className="text-muted-foreground">
                    Lundi - Vendredi: 9h00 - 18h00
                    <br />
                    Samedi: 10h00 - 14h00
                    <br />
                    Dimanche: Fermé
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
