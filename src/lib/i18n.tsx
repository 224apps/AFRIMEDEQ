import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";

type Dict = Record<string, { fr: string; en: string }>;

export const dict = {
  // Header
  "nav.home": { fr: "Accueil", en: "Home" },
  "nav.products": { fr: "Produits", en: "Products" },
  "nav.services": { fr: "Services", en: "Services" },
  "nav.about": { fr: "À propos", en: "About" },
  "nav.contact": { fr: "Contact", en: "Contact" },
  "cta.quote": { fr: "Demander un devis", en: "Request a quote" },
  "cta.call": { fr: "Appeler", en: "Call now" },
  "cta.email": { fr: "Envoyer un email", en: "Send an email" },
  "nav.menu.open": { fr: "Ouvrir le menu", en: "Open menu" },
  "nav.menu.close": { fr: "Fermer le menu", en: "Close menu" },
  "a11y.skip": { fr: "Aller au contenu principal", en: "Skip to main content" },
  "a11y.lang": { fr: "Changer de langue", en: "Change language" },
  "a11y.theme": { fr: "Changer de thème", en: "Toggle theme" },
  "404.title": { fr: "Page introuvable", en: "Page not found" },
  "404.text": {
    fr: "La page que vous cherchez n'existe pas ou a été déplacée.",
    en: "The page you're looking for doesn't exist or has been moved.",
  },
  "404.home": { fr: "Retour à l'accueil", en: "Back to home" },

  // Footer
  "footer.about": {
    fr: "AFRIMEDEQ SARL est une entreprise spécialisée dans l'importation, la distribution et la commercialisation d'équipements médicaux, de dispositifs biomédicaux et de consommables de santé.",
    en: "AFRIMEDEQ SARL is a company specializing in the importation, distribution, and commercialization of medical equipment, biomedical devices, and healthcare consumables.",
  },
  "footer.nav": { fr: "Navigation", en: "Navigation" },
  "footer.contact": { fr: "Contact", en: "Contact" },
  "footer.address": { fr: "Conakry, République de Guinée", en: "Conakry, Republic of Guinea" },
  "footer.rights": { fr: "Tous droits réservés.", en: "All rights reserved." },
  "footer.website": { fr: "www.afrimedeq.com", en: "www.afrimedeq.com" },

  // Home
  "home.title.1": { fr: "Équiper la santé guinéenne", en: "Equipping Guinean healthcare" },
  "home.title.accent": { fr: "aujourd'hui et demain.", en: "today and tomorrow." },
  "home.subtitle": {
    fr: "AFRIMEDEQ importe, distribue et commercialise des équipements médicaux, dispositifs biomédicaux et consommables de santé pour les établissements publics et privés sur l'ensemble du territoire national.",
    en: "AFRIMEDEQ imports, distributes, and commercializes medical equipment, biomedical devices, and healthcare consumables for public and private facilities throughout the national territory.",
  },
  "home.welcome": {
    fr: "Nous nous engageons à combler progressivement le déficit d'approvisionnement médical fiable dans de nombreux pays africains.",
    en: "We are committed to closing the gap in reliable medical supply in many African countries iteratively.",
  },
  "home.cta.products": { fr: "Voir nos produits", en: "View our products" },
  "home.cta.about": { fr: "À propos de nous", en: "About us" },
  "home.hero.alt": { fr: "Rayons de produits médicaux et pharmaceutiques", en: "Medical and pharmaceutical product shelves" },

  "home.vision.growth.t": { fr: "Croissance", en: "Growth" },
  "home.vision.growth.d": {
    fr: "Devenir la plateforme d'approvisionnement médical de référence en Afrique de l'Ouest.",
    en: "To become West Africa's leading medical supply platform.",
  },
  "home.vision.innovation.t": { fr: "Innovation", en: "Innovation" },
  "home.vision.innovation.d": {
    fr: "Technologie et partenariats directs avec les fabricants mondiaux.",
    en: "Technology and direct partnerships with global manufacturers.",
  },
  "home.vision.impact.t": { fr: "Impact", en: "Impact" },
  "home.vision.impact.d": {
    fr: "Accès ininterrompu à des produits certifiés et abordables pour chaque structure de santé.",
    en: "Uninterrupted access to certified, affordable products for every healthcare facility.",
  },

  "cat.kicker": { fr: "Produits et services", en: "Products and services" },
  "cat.title": { fr: "Une gamme complète pour votre établissement.", en: "A complete range for your facility." },
  "cat.subtitle": {
    fr: "Équipements certifiés, consommables et solutions d'imagerie — sourcés directement auprès de fabricants internationalement approuvés.",
    en: "Certified equipment, consumables, and imaging solutions — sourced directly from internationally approved manufacturers.",
  },

  "cat.equipment.t": { fr: "Gamme d'équipements", en: "Equipment Range" },
  "cat.equipment.d": {
    fr: "Équipements de diagnostic certifiés, instruments chirurgicaux, mobilier hospitalier et systèmes de monitoring patient — chaque dispositif dont votre établissement a besoin.",
    en: "Certified diagnostic equipment, surgical instruments, hospital furniture, and patient monitoring systems — every device your facility needs.",
  },
  "cat.supplies.t": { fr: "Fournitures & consommables", en: "Supplies & Consumables" },
  "cat.supplies.d": {
    fr: "Consommables à usage unique, réactifs de laboratoire, milieux de culture et équipements de protection individuelle — l'essentiel au quotidien.",
    en: "Single-use consumables, laboratory reagents, culture media, and full personal protective equipment — the everyday essentials.",
  },
  "cat.laboratory.t": { fr: "Laboratoire", en: "Laboratory" },
  "cat.laboratory.d": {
    fr: "Analyseurs biochimiques, microscopes, centrifugeuses, réactifs et milieux de culture — des outils précis et fiables, entièrement certifiés.",
    en: "Biochemical analyzers, microscopes, centrifuges, reagents, and culture media — precise, reliable tools, fully certified.",
  },
  "cat.imaging.t": { fr: "Imagerie médicale", en: "Medical Imaging" },
  "cat.imaging.d": {
    fr: "Systèmes de radiologie et échographes portables — de la clarté diagnostique en hôpital comme en centre de santé isolé.",
    en: "Radiology systems and portable ultrasound machines — clarity in diagnosis, in fully equipped hospitals or remote health centers.",
  },

  "biz.kicker": { fr: "Modèle économique", en: "Business model" },
  "biz.title": { fr: "100% ventes B2B directes.", en: "100% Direct B2B Sales." },
  "biz.subtitle": {
    fr: "Hôpitaux, cliniques, pharmacies, laboratoires — contrats-cadres et appels d'offres.",
    en: "Hospitals, clinics, pharmacies, labs — framework contracts & tenders.",
  },
  "biz.b2b.t": { fr: "Professionnel B2B", en: "Professional B2B" },
  "biz.b2b.d": {
    fr: "Remise possible pour les structures B2B enregistrées.",
    en: "Discount may apply for registered B2B facilities.",
  },
  "biz.b2b.badge": { fr: "B2B enregistré", en: "Registered B2B" },
  "biz.tender.t": { fr: "Grand Compte / Appel d'offres", en: "Key Account / Tender" },
  "biz.tender.d": { fr: "Conditions négociées sur devis pour hôpitaux et ONG.", en: "Negotiated on quote for hospitals & NGOs." },

  "mission.kicker": { fr: "Notre mission", en: "Our mission" },
  "mission.quality.t": { fr: "Qualité", en: "Quality" },
  "mission.quality.d": {
    fr: "Sourcer, certifier et livrer le meilleur — chaque produit conforme aux standards internationaux, pour que les professionnels de santé n'aient jamais à douter de ce qu'ils utilisent.",
    en: "To source, certify, and deliver only the best — ensuring every product meets international standards, so healthcare professionals never have to question what they are using.",
  },
  "mission.service.t": { fr: "Service", en: "Service" },
  "mission.service.d": {
    fr: "Le partenaire qui ne vous laisse jamais tomber — livraison rapide, paiement flexible, formation pratique et support dans votre langue.",
    en: "To be the partner that never lets you down — fast delivery, flexible payment, hands-on training, and support in the language you speak.",
  },
  "mission.partnership.t": { fr: "Partenariat", en: "Partnership" },
  "mission.partnership.d": {
    fr: "Des relations qui durent au-delà d'une commande — aux côtés des hôpitaux, cliniques, pharmacies et communautés pour renforcer le système de santé guinéen.",
    en: "To build relationships that outlast any single order — working alongside hospitals, clinics, pharmacies, and communities to strengthen Guinea's health system.",
  },

  "cta.title": { fr: "Contactez-nous", en: "Contact us" },
  "cta.text": {
    fr: "Parlons de vos besoins en équipements médicaux. Devis personnalisé pour hôpitaux, ONG et marchés publics.",
    en: "Let's discuss your medical equipment needs. Personalized quotes for hospitals, NGOs, and public tenders.",
  },
  "cta.contact": { fr: "Nous contacter", en: "Contact us" },
  "cta.services": { fr: "Nos services", en: "Our services" },

  // Products page
  "p.kicker": { fr: "Produits et services", en: "Products and services" },
  "p.title": { fr: "Solutions médicales certifiées pour toute structure de santé.", en: "Certified medical solutions for every healthcare facility." },
  "p.subtitle": {
    fr: "Quatre familles de produits sourcées directement auprès de fabricants internationalement approuvés.",
    en: "Four product families sourced directly from internationally approved manufacturers.",
  },

  // Services page
  "s.kicker": { fr: "Notre modèle", en: "Our model" },
  "s.title": { fr: "Distribution directe, tarification transparente, service de proximité.", en: "Direct distribution, transparent pricing, local service." },
  "s.subtitle": {
    fr: "Nous connectons les fabricants internationaux aux établissements de santé en Guinée et en Afrique de l'Ouest — sans intermédiaire coûteux.",
    en: "We connect international manufacturers to healthcare facilities across Guinea and West Africa — eliminating costly intermediaries.",
  },
  "s.b2b.t": { fr: "Ventes B2B directes", en: "Direct B2B sales" },
  "s.b2b.d": {
    fr: "100 % direct : hôpitaux, cliniques, pharmacies et laboratoires — contrats-cadres et appels d'offres.",
    en: "100% direct to hospitals, clinics, pharmacies, and labs — framework contracts and tenders.",
  },
  "s.pricing.t": { fr: "Tarification à 2 niveaux", en: "2-tier pricing" },
  "s.pricing.d": {
    fr: "Remise possible pour les structures B2B enregistrées.",
    en: "Discount may apply for registered B2B facilities.",
  },
  "s.tender.t": { fr: "Grands comptes & appels d'offres", en: "Key accounts & tenders" },
  "s.tender.d": {
    fr: "Conditions négociées sur devis pour hôpitaux, ONG et marchés publics.",
    en: "Negotiated on quote for hospitals, NGOs, and public tenders.",
  },
  "s.cert.t": { fr: "Produits certifiés & traçables", en: "Certified & traceable products" },
  "s.cert.d": {
    fr: "Chaque produit répond aux standards internationaux, avec traçabilité complète.",
    en: "Every product meets international standards with full traceability.",
  },
  "s.delivery.t": { fr: "Livraison & support", en: "Delivery & support" },
  "s.delivery.d": {
    fr: "Livraison rapide, paiement flexible, formation pratique et support multilingue.",
    en: "Fast delivery, flexible payment, hands-on training, and multilingual support.",
  },
  "s.partner.t": { fr: "Partenariat durable", en: "Lasting partnership" },
  "s.partner.d": {
    fr: "Un accompagnement qui dépasse la simple commande — au service du système de santé guinéen.",
    en: "Support that goes beyond a single order — strengthening Guinea's health system from within.",
  },

  // About
  "a.kicker": { fr: "Bienvenue", en: "Welcome" },
  "a.title": { fr: "Bienvenue dans notre communauté.", en: "Welcome to our community." },
  "a.welcome": {
    fr: "AFRIMEDEQ SARL est une entreprise guinéenne spécialisée dans l'importation, la distribution et la commercialisation d'équipements médicaux, de dispositifs biomédicaux et de consommables de santé. Nous servons les établissements de santé publics et privés, pharmacies, cliniques, hôpitaux et laboratoires sur l'ensemble du territoire national.",
    en: "AFRIMEDEQ is a Guinean company specializing in the importation, distribution, and commercialization of medical equipment, biomedical devices, and healthcare consumables. We serve public and private healthcare facilities, pharmacies, clinics, hospitals, and laboratories throughout the national territory.",
  },
  "a.about.kicker": { fr: "À propos de nous", en: "About us" },
  "a.about.title": { fr: "La première plateforme B2B médicale de Guinée.", en: "Guinea's first medical B2B platform." },
  "a.about.text": {
    fr: "Nous connectons directement les fabricants internationaux aux hôpitaux, cliniques, pharmacies et laboratoires en Guinée et en Afrique de l'Ouest — en éliminant les intermédiaires coûteux et en garantissant des produits certifiés et traçables.",
    en: "We connect international manufacturers directly to hospitals, clinics, pharmacies, and laboratories across Guinea and West Africa — eliminating costly intermediaries and ensuring certified, traceable products.",
  },
  "a.vision.kicker": { fr: "Notre vision", en: "Our vision" },
  "a.vision.growth.t": { fr: "Croissance", en: "Growth" },
  "a.vision.growth.d": {
    fr: "Devenir la plateforme d'approvisionnement médical de référence en Afrique de l'Ouest — en partant de la Guinée pour servir les systèmes de santé de la région avec fiabilité et excellence.",
    en: "To become West Africa's leading medical supply platform — scaling from Guinea to serve healthcare systems across the region with reliability and excellence.",
  },
  "a.vision.innovation.t": { fr: "Innovation", en: "Innovation" },
  "a.vision.innovation.d": {
    fr: "Exploiter la technologie et les partenariats directs avec les fabricants mondiaux pour moderniser l'acheminement des fournitures médicales vers les soignants de première ligne en Afrique.",
    en: "To leverage technology and direct partnerships with global manufacturers to modernize how medical supplies reach frontline providers across Africa.",
  },
  "a.vision.impact.t": { fr: "Impact", en: "Impact" },
  "a.vision.impact.d": {
    fr: "Garantir à chaque hôpital, clinique et pharmacie en Guinée un accès ininterrompu à des produits médicaux certifiés et abordables — parce que l'approvisionnement ne doit jamais faire échouer les soins.",
    en: "To ensure every hospital, clinic, and pharmacy in Guinea has uninterrupted access to certified, affordable medical products — because supply should never be the reason care fails.",
  },
  "a.mission.kicker": { fr: "Notre mission", en: "Our mission" },

  // Contact
  "c.kicker": { fr: "Contact", en: "Contact" },
  "c.title": { fr: "Contactez-nous", en: "Contact us" },
  "c.subtitle": {
    fr: "Notre équipe est à votre disposition pour vos projets d'équipement médical, devis B2B et appels d'offres.",
    en: "Our team is ready to support your medical equipment projects, B2B quotes, and tender responses.",
  },
  "c.phone": { fr: "Téléphone", en: "Phone" },
  "c.email": { fr: "Email", en: "Email" },
  "c.website": { fr: "Site web", en: "Website" },
  "c.hours": { fr: "Horaires", en: "Hours" },
  "c.hours.v": { fr: "Lun – Ven · 8h00 – 18h00", en: "Mon – Fri · 8:00 – 18:00" },
  "c.f.name": { fr: "Nom complet", en: "Full name" },
  "c.f.org": { fr: "Structure / Organisation", en: "Organization" },
  "c.f.email": { fr: "Email", en: "Email" },
  "c.f.phone": { fr: "Téléphone", en: "Phone" },
  "c.f.type": { fr: "Type de demande", en: "Request type" },
  "c.f.type.1": { fr: "Devis B2B", en: "B2B Quote" },
  "c.f.type.2": { fr: "Marché public / appel d'offres", en: "Public tender" },
  "c.f.type.3": { fr: "Maintenance biomédicale", en: "Biomedical maintenance" },
  "c.f.type.4": { fr: "Formation", en: "Training" },
  "c.f.type.5": { fr: "Autre", en: "Other" },
  "c.f.message": { fr: "Votre message", en: "Your message" },
  "c.f.send": { fr: "Envoyer la demande", en: "Send request" },
  "c.f.sending": { fr: "Envoi…", en: "Sending…" },
  "c.toast": { fr: "Demande prête à envoyer. Vérifiez votre client mail.", en: "Request ready to send. Check your email client." },

  // Under construction (whole-site placeholder)
  "uc.kicker": { fr: "En construction", en: "Under construction" },
  "uc.title": { fr: "Notre site arrive bientôt.", en: "Our website is coming soon." },
  "uc.text": {
    fr: "Nous préparons une nouvelle expérience pour vous présenter nos équipements médicaux, nos services et nos solutions de santé. Merci de votre patience — revenez très vite.",
    en: "We are preparing a new experience to showcase our medical equipment, services and healthcare solutions. Thank you for your patience — please check back very soon.",
  },
  "uc.contact": { fr: "Pour toute demande, contactez-nous :", en: "For any inquiry, contact us:" },
} satisfies Dict;

export type TKey = keyof typeof dict;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: TKey) => string }>({
  lang: "fr",
  setLang: () => {},
  t: (k) => dict[k]?.fr ?? k,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  useEffect(() => {
    const stored = typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null;
    if (stored === "fr" || stored === "en") setLangState(stored);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };
  const t = (k: TKey) => dict[k]?.[lang] ?? k;
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
