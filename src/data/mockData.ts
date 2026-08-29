export interface Artisan {
  id: number;
  name: string;
  trade: string;
  location: string;
  rating: number;
  reviews: number;
  image: string;
  tags: string[];
  available: boolean;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
  count: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar: string;
  rating: number;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export const categories: Category[] = [
  { id: 'menuiserie', label: 'Menuiserie', icon: '🪚', count: 342 },
  { id: 'plomberie', label: 'Plomberie', icon: '🔧', count: 289 },
  { id: 'electricite', label: 'Électricité', icon: '⚡', count: 256 },
  { id: 'maconnerie', label: 'Maçonnerie', icon: '🧱', count: 198 },
  { id: 'peinture', label: 'Peinture', icon: '🎨', count: 421 },
  { id: 'ceramique', label: 'Céramique', icon: '🏺', count: 87 },
];

export const artisans: Artisan[] = [
  {
    id: 1,
    name: 'Marc Dubois',
    trade: 'Menuisier ébéniste',
    location: 'Lyon, Rhône',
    rating: 4.9,
    reviews: 127,
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=800&fit=crop',
    tags: ['Sur mesure', 'Restauration', 'Bois massif'],
    available: true,
  },
  {
    id: 2,
    name: 'Sophie Martin',
    trade: 'Céramiste d\'art',
    location: 'Paris, Île-de-France',
    rating: 5.0,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=800&fit=crop',
    tags: ['Poterie', 'Atelier', 'Pièces uniques'],
    available: true,
  },
  {
    id: 3,
    name: 'Thomas Leroy',
    trade: 'Forgeron artisan',
    location: 'Bordeaux, Gironde',
    rating: 4.8,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=800&fit=crop',
    tags: ['Ferronnerie', 'Grilles', 'Mobilier métal'],
    available: false,
  },
  {
    id: 4,
    name: 'Émilie Rousseau',
    trade: 'Peintre décoratrice',
    location: 'Marseille, PACA',
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&h=800&fit=crop',
    tags: ['Fresques', 'Patines', 'Intérieur'],
    available: true,
  },
  {
    id: 5,
    name: 'Pierre Garnier',
    trade: 'Maçon traditionnel',
    location: 'Toulouse, Haute-Garonne',
    rating: 4.9,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=800&fit=crop',
    tags: ['Pierre naturelle', 'Restauration', 'Terrasses'],
    available: true,
  },
  {
    id: 6,
    name: 'Claire Fontaine',
    trade: 'Électricienne certifiée',
    location: 'Nantes, Loire-Atlantique',
    rating: 4.8,
    reviews: 98,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=800&fit=crop',
    tags: ['Domotique', 'Rénovation', 'Photovoltaïque'],
    available: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Julien Moreau',
    role: 'Propriétaire, rénovation complète',
    text: 'Grâce à ArtisanLink, j\'ai trouvé un menuisier exceptionnel en 48 heures. La messagerie intégrée a simplifié toutes nos échanges.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rating: 5,
  },
  {
    id: 2,
    name: 'Isabelle Chen',
    role: 'Architecte d\'intérieur',
    text: 'La plateforme m\'a permis de constituer une équipe d\'artisans fiables pour mes projets. Les profils détaillés et les avis sont une vraie valeur ajoutée.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
  },
  {
    id: 3,
    name: 'Antoine Dupont',
    role: 'Artisan plombier',
    text: 'En tant qu\'artisan, j\'ai doublé ma clientèle en six mois. L\'interface est intuitive et les demandes qualifiées arrivent chaque semaine.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rating: 5,
  },
];

export const features: Feature[] = [
  {
    id: 1,
    title: 'Profils vérifiés',
    description: 'Chaque artisan est certifié et évalué par la communauté pour garantir un savoir-faire authentique.',
    icon: 'shield',
  },
  {
    id: 2,
    title: 'Recherche intelligente',
    description: 'Filtrez par métier, localisation, disponibilité et budget pour trouver l\'artisan idéal en quelques clics.',
    icon: 'search',
  },
  {
    id: 3,
    title: 'Messagerie instantanée',
    description: 'Échangez en temps réel, partagez des photos de votre projet et recevez des devis personnalisés.',
    icon: 'message',
  },
  {
    id: 4,
    title: 'Paiement sécurisé',
    description: 'Transactions protégées avec libération des fonds à la validation de chaque étape du chantier.',
    icon: 'payment',
  },
];

export const stats = [
  { value: '12 000+', label: 'Artisans inscrits' },
  { value: '48 000+', label: 'Projets réalisés' },
  { value: '4.8/5', label: 'Note moyenne' },
  { value: '98%', label: 'Clients satisfaits' },
];

export const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Artisans', href: '#artisans' },
  { label: 'Comment ça marche', href: '#processus' },
  { label: 'Témoignages', href: '#temoignages' },
];

export const footerLinks = {
  plateforme: [
    { label: 'Trouver un artisan', href: '#' },
    { label: 'Devenir artisan', href: '#' },
    { label: 'Tarifs', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  support: [
    { label: 'Centre d\'aide', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'FAQ', href: '#' },
    { label: 'Signaler un problème', href: '#' },
  ],
  legal: [
    { label: 'Mentions légales', href: '#' },
    { label: 'Politique de confidentialité', href: '#' },
    { label: 'CGU', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
};
