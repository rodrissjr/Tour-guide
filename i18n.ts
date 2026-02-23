import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "dashboard": "Dashboard",
      "clients": "Clients",
      "packages": "Packages",
      "bookings": "Bookings",
      "vehicles": "Vehicles",
      "guides": "Guides",
      "finance": "Finance",
      "settings": "Settings",
      "quoteBuilder": "Quote Builder",
      "signOut": "Sign Out",
      "searchPlaceholder": "Search bookings, clients, packages...",
      "welcome": "Welcome back",
      "totalBookings": "Total Bookings",
      "totalRevenue": "Total Revenue",
      "activeTrips": "Active Trips",
      "pendingInquiries": "Pending Inquiries",
      "recentBookings": "Recent Bookings",
      "viewAll": "View All",
      "appearance": "Appearance",
      "language": "Language",
      "primaryColor": "Primary Color",
      "backgroundColor": "Background Color",
      "sidebarColor": "Sidebar Color",
      "saveChanges": "Save Changes"
    }
  },
  sw: {
    translation: {
      "dashboard": "Dashibodi",
      "clients": "Wateja",
      "packages": "Vifurushi",
      "bookings": "Uhifadhi",
      "vehicles": "Magari",
      "guides": "Waongoza Talii",
      "finance": "Fedha",
      "settings": "Mipangilio",
      "quoteBuilder": "Jenga Nukuu",
      "signOut": "Ondoka",
      "searchPlaceholder": "Tafuta uhifadhi, wateja, vifurushi...",
      "welcome": "Karibu tena",
      "totalBookings": "Jumla ya Uhifadhi",
      "totalRevenue": "Jumla ya Mapato",
      "activeTrips": "Safari Zinazoendelea",
      "pendingInquiries": "Maulizo Yanasubiri",
      "recentBookings": "Uhifadhi wa Hivi Karibuni",
      "viewAll": "Ona Zote",
      "appearance": "Muonekano",
      "language": "Lugha",
      "primaryColor": "Rangi Kuu",
      "backgroundColor": "Rangi ya Mandhari",
      "sidebarColor": "Rangi ya Upande",
      "saveChanges": "Hifadhi Mabadiliko"
    }
  },
  fr: {
    translation: {
      "dashboard": "Tableau de Bord",
      "clients": "Clients",
      "packages": "Forfaits",
      "bookings": "Réservations",
      "vehicles": "Véhicules",
      "guides": "Guides",
      "finance": "Finance",
      "settings": "Paramètres",
      "quoteBuilder": "Devis",
      "signOut": "Déconnexion",
      "searchPlaceholder": "Rechercher...",
      "welcome": "Bon retour",
      "totalBookings": "Total Réservations",
      "totalRevenue": "Revenu Total",
      "activeTrips": "Voyages Actifs",
      "pendingInquiries": "Demandes en Attente",
      "recentBookings": "Réservations Récentes",
      "viewAll": "Voir Tout",
      "appearance": "Apparence",
      "language": "Langue",
      "primaryColor": "Couleur Principale",
      "backgroundColor": "Couleur de Fond",
      "sidebarColor": "Couleur de la Barre Latérale",
      "saveChanges": "Enregistrer"
    }
  },
  de: {
    translation: {
      "dashboard": "Armaturenbrett",
      "clients": "Kunden",
      "packages": "Pakete",
      "bookings": "Buchungen",
      "vehicles": "Fahrzeuge",
      "guides": "Reiseleiter",
      "finance": "Finanzen",
      "settings": "Einstellungen",
      "quoteBuilder": "Angebotsersteller",
      "signOut": "Abmelden",
      "searchPlaceholder": "Suchen...",
      "welcome": "Willkommen zurück",
      "totalBookings": "Gesamtbuchungen",
      "totalRevenue": "Gesamtumsatz",
      "activeTrips": "Aktive Reisen",
      "pendingInquiries": "Ausstehende Anfragen",
      "recentBookings": "Letzte Buchungen",
      "viewAll": "Alle Anzeigen",
      "appearance": "Aussehen",
      "language": "Sprache",
      "primaryColor": "Primärfarbe",
      "backgroundColor": "Hintergrundfarbe",
      "sidebarColor": "Seitenleistenfarbe",
      "saveChanges": "Änderungen Speichern"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
