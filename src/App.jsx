import { useEffect, useRef } from 'react'

function useFadeIn() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

function FadeSection({ children, className = '', ...props }) {
  const ref = useFadeIn()
  return (
    <section ref={ref} className={`fade-section ${className}`} {...props}>
      {children}
    </section>
  )
}

const checkItems = [
  'Hébergement exclusivement en France',
  'Enregistrements audio supprimés immédiatement après traitement',
  'Aucune donnée transmise à des tiers',
  'Aucun entraînement de modèle IA sur vos données',
  'Contrat DPA fourni avant tout démarrage — conforme RGPD',
]

const gridItems = [
  {
    title: 'Réunion de bilan annuel adhérent',
    desc: 'Compte-rendu structuré, prêt à archiver ou envoyer',
  },
  {
    title: 'Point de suivi mensuel client',
    desc: 'Récapitulatif automatique avant le prochain rendez-vous',
  },
  {
    title: 'Réunion interne d\'équipe',
    desc: 'Actions assignées, décisions tracées, rien d\'oublié',
  },
  {
    title: 'Collecte d\'informations en rendez-vous',
    desc: 'Formulaires pré-remplis depuis ce qui a été dit en séance',
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-[#E5E5E5]">
        <div className="max-w-[1100px] mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-serif text-2xl font-bold tracking-tight">Diaris</span>
          <a
            href="#contact"
            className="text-sm text-[#111111] border-l-2 border-transparent hover:border-[#00833E] pl-3 transition-all duration-150 ease-in-out"
          >
            Contact
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center pt-16 px-6 border-b border-[#E5E5E5]">
        <h1 className="font-serif text-[80px] leading-none tracking-tight mb-6 max-md:text-[48px]">
          Diaris
        </h1>
        <p className="text-xl md:text-2xl text-[#111111] mb-4 max-w-2xl text-center">
          Chaque réunion de vos équipes devient un livrable.
        </p>
        <p className="text-base text-[#666666] mb-16 text-center">
          Une proposition à l'attention de [Prénom Directrice] — CerFrance
        </p>
        <div className="flex flex-col items-center gap-3">
          <a href="#constat" className="animate-bounce-arrow inline-block">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="square">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </a>
          <span className="text-sm text-[#666666]">Découvrir la proposition</span>
        </div>
      </section>

      {/* LE CONSTAT */}
      <FadeSection id="constat" className="max-w-[800px] mx-auto px-6 py-24 border-b border-[#E5E5E5]">
        <h2 className="font-serif text-3xl md:text-4xl leading-snug mb-8">
          Dans votre cabinet, le temps le plus précieux est celui passé avec vos adhérents.
        </h2>
        <p className="text-base leading-relaxed text-[#444444] mb-4">
          Pas celui passé à retranscrire les échanges après coup.
        </p>
        <p className="text-base leading-relaxed text-[#444444]">
          Vos collaborateurs rentrent d'un rendez-vous client — bilan annuel, point de suivi, réunion de collecte. Avant de passer au dossier suivant, il faut noter, structurer, remplir. Ce temps-là, Diaris le prend en charge à leur place.
        </p>
      </FadeSection>

      {/* CE QUE DIARIS FAIT */}
      <FadeSection className="max-w-[1100px] mx-auto px-6 py-24 border-b border-[#E5E5E5]">
        <h2 className="font-serif text-3xl md:text-4xl leading-snug mb-3 max-w-[800px] mx-auto">
          Enregistrez. Diaris s'occupe du reste.
        </h2>
        <p className="text-base text-[#666666] mb-12 max-w-[800px] mx-auto">
          Exemples concrets dans votre activité :
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {gridItems.map((item, i) => (
            <div
              key={i}
              className="border border-[#E5E5E5] p-8 hover:border-l-[#00833E] hover:border-l-2 transition-all duration-150 ease-in-out"
            >
              <h3 className="font-medium text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-[#666666] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-base text-[#444444] mt-12 max-w-[800px] mx-auto leading-relaxed">
          Les livrables sont adaptés à vos formats existants — vos modèles de documents, vos tableaux de suivi, vos process internes. Vous ne changez rien de votre côté.
        </p>
      </FadeSection>

      {/* SECURITE & RGPD */}
      <FadeSection className="bg-[#F8F8F8] border-b border-[#E5E5E5]">
        <div className="max-w-[800px] mx-auto px-6 py-24">
          <h2 className="font-serif text-3xl md:text-4xl leading-snug mb-3">
            Vos données restent vos données.
          </h2>
          <p className="text-base text-[#666666] mb-12 leading-relaxed">
            La confidentialité des dossiers de vos adhérents n'est pas négociable. Diaris a été conçu avec cette contrainte dès le départ.
          </p>
          <div className="flex flex-col gap-5">
            {checkItems.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-0.5">
                  <rect width="20" height="20" fill="#00833E" />
                  <path d="M5 10l3 3 7-7" stroke="white" strokeWidth="2" strokeLinecap="square" />
                </svg>
                <span className="text-base text-[#111111]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </FadeSection>

      {/* POURQUOI NOUS */}
      <FadeSection className="max-w-[800px] mx-auto px-6 py-24 border-b border-[#E5E5E5]">
        <h2 className="font-serif text-3xl md:text-4xl leading-snug mb-8">
          Deux développeurs. Des livrables réels. Des clients qui restent.
        </h2>
        <p className="text-base leading-relaxed text-[#444444] mb-4">
          Nous ne sommes pas un grand groupe avec des intermédiaires. Nous sommes deux développeurs spécialisés en automatisation et outils IA — nous construisons, nous livrons, nous restons disponibles.
        </p>
        <p className="text-base leading-relaxed text-[#444444] mb-12">
          Notre référence : GARY, agence immobilier de luxe à Genève. Site sur mesure, intégration CRM complète, automatisations métier déployées. Six mois de collaboration continue — un projet qui grandit parce que ce qu'on a livré fonctionne.
        </p>

        {/* Bloc CerFrance */}
        <div className="border border-[#E5E5E5] p-8 flex flex-col items-center gap-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/fr/thumb/6/6e/Logo_Cerfrance.svg/1200px-Logo_Cerfrance.svg.png"
            alt="Logo CerFrance"
            className="h-12 object-contain"
          />
          <p className="text-sm text-[#666666]">
            Une solution pensée pour les cabinets CerFrance
          </p>
        </div>
      </FadeSection>

      {/* LA PROPOSITION */}
      <FadeSection className="max-w-[800px] mx-auto px-6 py-24 border-b border-[#E5E5E5]">
        <h2 className="font-serif text-3xl md:text-4xl leading-snug mb-8">
          Un groupe pilote. Pas un déploiement global.
        </h2>
        <p className="text-base leading-relaxed text-[#444444] mb-4">
          Nous vous proposons de commencer avec un groupe pilote de votre choix — une équipe, une agence, quelques collaborateurs.
        </p>
        <p className="text-base leading-relaxed text-[#444444] mb-4">
          On configure Diaris à vos formats, on mesure ensemble ce que ça change réellement pour vos équipes. Si les résultats sont là, on étend. Sinon, on s'arrête là.
        </p>
        <p className="text-base leading-relaxed text-[#444444]">
          Aucun engagement sur la durée. Aucun déploiement global avant que vous ayez la preuve que ça fonctionne.
        </p>
      </FadeSection>

      {/* CTA FINAL */}
      <FadeSection id="contact" className="border-b border-[#E5E5E5]">
        <div className="max-w-[800px] mx-auto px-6 py-24 text-center">
          <h2 className="font-serif text-3xl md:text-4xl leading-snug mb-3">
            Organisons un échange de 20 minutes.
          </h2>
          <p className="text-base text-[#666666] mb-10">
            Pour vous montrer concrètement ce que Diaris peut faire pour vos équipes.
          </p>
          <a
            href="mailto:contact@diaris.fr"
            className="inline-block border-2 border-[#111111] px-10 py-4 text-base font-medium text-[#111111] bg-white hover:bg-[#00833E] hover:border-[#00833E] hover:text-white transition-all duration-200 ease-in-out"
          >
            Demander un échange
          </a>
          <p className="text-sm text-[#666666] mt-6">
            contact@diaris.fr
          </p>
        </div>
      </FadeSection>

      {/* FOOTER */}
      <footer className="border-t border-[#E5E5E5]">
        <div className="max-w-[1100px] mx-auto px-6 py-8 flex items-center justify-between">
          <span className="text-sm text-[#666666]">Diaris — 2026</span>
          <a href="mailto:contact@diaris.fr" className="text-sm text-[#666666] hover:text-[#111111] transition-colors duration-150">
            contact@diaris.fr
          </a>
        </div>
      </footer>
    </div>
  )
}
