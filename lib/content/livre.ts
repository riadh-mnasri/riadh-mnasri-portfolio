export interface BookPart {
  label: string;
  title: string;
  chapters: string[];
}

export interface BookPageContent {
  metaTitle: string;
  metaDescription: string;
  backLabel: string;
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  hook: string[];
  paragraphs: string[];
  learnTitle: string;
  learn: string[];
  audience: string;
  features: string[];
  tocTitle: string;
  tocNote?: string;
  parts: BookPart[];
  authorTitle: string;
  authorBio: string;
  release: string;
  disclaimer: string;
  coverAlt: string;
}

const partsFr: BookPart[] = [
  {
    label: "Partie 1",
    title: "Le moteur",
    chapters: [
      "Claude, c'est quoi exactement ?",
      "Tokens, contexte et coût : ce que l'IA « voit » vraiment",
      "Bien demander : du prompt au cahier des charges",
      "Instructions permanentes et mémoire",
    ],
  },
  {
    label: "Partie 2",
    title: "Les briques d'un agent",
    chapters: [
      "Le harnais : le poste de travail de l'IA",
      "Outils et permissions : ce que l'agent a le droit de faire",
      "Connecteurs et MCP : la prise universelle",
      "Les skills : un savoir-faire chargé à la demande",
      "Les hooks : des règles que l'agent ne peut pas contourner",
      "Agents et sous-agents : déléguer à des spécialistes",
      "Les plugins : empaqueter et partager",
    ],
  },
  {
    label: "Partie 3",
    title: "Les workflows agentiques",
    chapters: [
      "Workflow ou agent : qui décide du chemin ?",
      "Tâches planifiées et travail en parallèle : quand l'IA travaille sans vous",
    ],
  },
  {
    label: "Partie 4",
    title: "Cas pratiques au bureau",
    chapters: [
      "La boîte mail sous contrôle",
      "Administratif, factures et abonnements : l'IA ouvre le courrier, vous signez",
      "Prospection et préparation des rendez-vous : arriver préparé, sans écrire à votre place",
    ],
  },
  {
    label: "Partie 5",
    title: "Construire du logiciel avec l'IA",
    chapters: [
      "Le SDD : la spécification avant le code",
      "Tests et vérification : faire confiance, mais vérifier",
      "Votre première application avec Claude Code : de l'idée au déploiement",
    ],
  },
  {
    label: "Partie 6",
    title: "Garder le contrôle et passer à l'échelle",
    chapters: [
      "Sécurité et confidentialité : ce qui entre, ce qui sort, et qui donne les ordres",
      "Quand l'IA se trompe : trois erreurs vécues, et le réflexe qui les a rattrapées",
      "Introduire l'IA dans une entreprise : du chaos discret à la pratique maîtrisée",
      "Le jeune ingénieur à l'ère des agents : ce qui prend de la valeur, ce qui en perd",
    ],
  },
];

const fr: BookPageContent = {
  metaTitle: "Déléguer à l'IA sans perdre le contrôle | Livre de Riadh MNASRI",
  metaDescription:
    "Claude, agents, MCP, skills et hooks : la méthode d'un architecte pour faire travailler l'IA à votre place, en gardant la main sur chaque décision. Parution en janvier 2027.",
  backLabel: "← Retour au portfolio",
  badge: "Livre · parution en janvier 2027",
  title: "Déléguer à l'IA ",
  titleHighlight: "sans perdre le contrôle",
  subtitle: "Claude, agents, MCP, skills et hooks : la méthode d'un architecte",
  hook: ["Votre équipe utilise déjà l'IA.", "Mais qui décide vraiment ?"],
  paragraphs: [
    "Des agents qui trient vos mails, préparent vos rendez-vous, écrivent une partie de votre code : c'est possible aujourd'hui. La vraie question, c'est comment le faire sans perdre la main.",
    "Architecte logiciel depuis plus de vingt ans, j'ouvre les coulisses de mon quotidien : des agents spécialisés, des procédures réutilisables et des garde-fous pour tout ce qui est irréversible.",
  ],
  learnTitle: "Dans ce livre, vous apprendrez à",
  learn: [
    "comprendre Claude, MCP, les skills, les hooks et les agents, sans jargon ;",
    "confier à l'IA vos mails, vos rendez-vous et votre prospection ;",
    "construire du logiciel avec une spécification et des tests ;",
    "savoir ce qu'on ne colle jamais dans une IA, et pourquoi ;",
    "introduire l'IA dans une équipe sans perdre le contrôle.",
  ],
  audience:
    "Pour les dirigeants, les indépendants et les développeurs qui débutent. Les encadrés pour ingénieurs se sautent sans perdre le fil.",
  features: ["Cas réels", "Plus de 50 schémas", "Exercices corrigés", "Fiches à garder", "Modèles et check-lists"],
  tocTitle: "Sommaire",
  parts: partsFr,
  authorTitle: "L'auteur",
  authorBio:
    "Architecte logiciel et tech lead depuis plus de vingt ans, spécialiste des systèmes critiques en finance et en risque. Speaker en conférence et auteur dans le magazine Programmez.",
  release: "Parution en janvier 2027, en broché couleur et en numérique, sur Amazon.",
  disclaimer:
    "Claude est une marque d'Anthropic. Ce livre est indépendant : il n'est ni affilié à Anthropic, ni sponsorisé ou approuvé par elle.",
  coverAlt: "Couverture du livre « Déléguer à l'IA sans perdre le contrôle » de Riadh MNASRI",
};

const en: BookPageContent = {
  ...fr,
  metaTitle: "Déléguer à l'IA sans perdre le contrôle | A book by Riadh MNASRI",
  metaDescription:
    "A French-language book on delegating work to Claude and AI agents (MCP, skills, hooks) while keeping control of every decision. Coming January 2027.",
  backLabel: "← Back to portfolio",
  badge: "Book · coming January 2027 · in French",
  subtitle: "Claude, agents, MCP, skills and hooks: an architect's method",
  hook: ["Your team already uses AI.", "But who really decides?"],
  paragraphs: [
    "Agents that sort your email, prepare your meetings and write part of your code: it is possible today. The real question is how to do it without losing control.",
    "As a software architect for more than twenty years, I open up my daily practice: specialised agents, reusable procedures and safeguards for anything irreversible.",
  ],
  learnTitle: "In this book, you will learn to",
  learn: [
    "understand Claude, MCP, skills, hooks and agents, without jargon;",
    "hand your email, meetings and prospecting over to AI;",
    "build software with a specification and tests;",
    "know what you should never paste into an AI, and why;",
    "bring AI into a team without losing control.",
  ],
  audience:
    "For business leaders, freelancers and junior developers. The boxes for engineers can be skipped without losing the thread.",
  features: ["Real cases", "50+ diagrams", "Exercises with answers", "Summary cards", "Templates and checklists"],
  tocTitle: "Contents (in French)",
  tocNote: "The book is written in French. Chapter titles are shown as published.",
  authorTitle: "The author",
  authorBio:
    "Software architect and tech lead for more than twenty years, specialised in critical systems for finance and risk. Conference speaker and writer for Programmez magazine.",
  release: "Coming January 2027, in full-colour paperback and ebook, on Amazon.",
  disclaimer:
    "Claude is a trademark of Anthropic. This book is independent: it is not affiliated with, sponsored or endorsed by Anthropic.",
  coverAlt: "Cover of the book “Déléguer à l'IA sans perdre le contrôle” by Riadh MNASRI",
};

export const bookContent: Record<"fr" | "en", BookPageContent> = { fr, en };
