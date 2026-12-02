export type ArticleBullet = {
  lead: string;
  text: string;
};

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "bullets"; items: ArticleBullet[] }
  | { type: "cta"; text: string };

export type SiteArticle = {
  slug: string;
  /** Exact browser / SERP title (absolute, no layout template). */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  headline: string;
  blocks: ArticleBlock[];
  /** ISO date for Article schema. */
  datePublished: string;
  dateModified: string;
};

/** Public essay routes — never behind the age gate. */
export const ARTICLE_SLUGS = [
  "decadence",
  "rituals",
  "muse-portraits",
  "philosophy-of-submission",
] as const;

export type ArticleSlug = (typeof ARTICLE_SLUGS)[number];

export const ARTICLES: Record<ArticleSlug, SiteArticle> = {
  decadence: {
    slug: "decadence",
    metaTitle:
      "Dark Decadence & Psychological Domination: Power Without Cruelty | Flynn",
    metaDescription:
      "Exploring aesthetic and psychological domination in gay BDSM. Discover how dark decadence, intellect, and ritual replace brute force with refined authority.",
    keywords: [
      "psychological domination gay BDSM",
      "gentle gay Master",
      "aesthetic domination",
      "power without cruelty",
      "dark decadence BDSM",
    ],
    headline:
      "Dark Decadence & Psychological Domination: Power Without Cruelty",
    datePublished: "2026-03-01",
    dateModified: "2026-03-01",
    blocks: [
      {
        type: "p",
        text: "In mainstream kink culture, dominance is too often reduced to volume, muscle, and predictable aggression. Yet for many submissives—particularly those drawn to art, introspection, and emotional depth—brute force does not inspire surrender. It merely triggers resistance or boredom. True authority rarely needs to raise its voice.",
      },
      {
        type: "p",
        text: "Psychological domination rooted in dark decadence operates on an entirely different frequency. Instead of overpowering the body through pain or intimidation, it captivates the mind through atmosphere, aesthetic precision, and deliberate control. It is power without cruelty—an exchange where submission becomes an act of artistic and spiritual devotion rather than endurance.",
      },
      {
        type: "h2",
        text: "What Is Aesthetic and Psychological Domination?",
      },
      {
        type: "p",
        text: "Aesthetic domination treats the power exchange as a living work of art. Rather than relying on standardized scripts, a philosophical Master shapes the psychological environment around the submissive:",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Precision over force",
            text: "A well-placed word, a prolonged silence, or a carefully structured task carries far more weight than physical harshness.",
          },
          {
            lead: "Curated atmosphere",
            text: "Visual beauty, gothic sensibility, and intentional pacing dismantle the submissive's everyday defenses, allowing the analytical mind to finally let go.",
          },
          {
            lead: "Consensual transformation",
            text: "Control extends into aesthetics, posture, style, and daily discipline—not to erase the individual, but to strip away the mundane and reveal a sharper, more deliberate version of them.",
          },
        ],
      },
      {
        type: "h2",
        text: "Why Decadence Matters in Queer Power Dynamics",
      },
      {
        type: "p",
        text: "Historically, the decadent movement—from Baudelaire and Wilde to Japanese dark romanticism—rejected sterile utility in favor of beauty, ritual, and heightened sensation. Bringing that ethos into gay BDSM creates a sanctuary for those who feel alienated by hyper-masculine clichés.",
      },
      {
        type: "p",
        text: "When a Master approaches dominance as an eccentric artist and philosopher rather than a drill sergeant, the dynamic shifts from conflict to resonance. The submissive is no longer an opponent to be broken, but a canvas to be composed, challenged, and refined.",
      },
      {
        type: "h2",
        text: "Surrender as an Act of Trust",
      },
      {
        type: "p",
        text: "To yield control of one's mind, habits, or aesthetic presentation requires profound trust. Without cruelty, there is nowhere for either partner to hide behind cheap theatricality. Every instruction has intent; every boundary is held with quiet certainty. In that stillness, submission stops feeling like a performance and becomes what it was always meant to be: a lucid, intoxicating release.",
      },
      {
        type: "cta",
        text: "Curated correspondence, visual studies, and private sessions live inside my closed circle. If this sensibility speaks to you, leave your address in the dispatch list below or explore the gallery at gayart.studio.",
      },
    ],
  },

  rituals: {
    slug: "rituals",
    metaTitle:
      "Non-Sexual & Spiritual BDSM Rituals: The Architecture of Devotion",
    metaDescription:
      "How non-sexual BDSM rituals, sensory discipline, and mindful devotion create deeper psychological surrender than physical play alone.",
    keywords: [
      "nonsexual BDSM rituals",
      "spiritual domination",
      "mindful BDSM",
      "ritual submission",
      "devotional BDSM",
    ],
    headline:
      "Non-Sexual & Spiritual BDSM Rituals: The Architecture of Devotion",
    datePublished: "2026-03-01",
    dateModified: "2026-03-01",
    blocks: [
      {
        type: "p",
        text: "One of the most searched—and least understood—aspects of modern kink is non-sexual BDSM. Many submissives quietly crave structure, kneel-time, protocol, and psychological containment without the pressure of constant sexual performance. When stripped of explicit mechanics, what remains at the core of dominance and submission is ritual.",
      },
      {
        type: "h2",
        text: "Why Are Rituals So Powerful in Psychological BDSM?",
      },
      {
        type: "p",
        text: "In everyday life, the mind is fragmented by noise, decisions, and social masks. A BDSM ritual establishes a clear threshold between the mundane world and a sacred, controlled space where only one rule applies: presence.",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Suspension of decision-making",
            text: "When a Master dictates the sequence of an evening—how you sit, breathe, dress, or report—the burden of constant self-management dissolves.",
          },
          {
            lead: "Sensory and symbolic anchors",
            text: "Objects, specific postures, written tasks, or quiet periods of stillness act as psychological triggers that guide the nervous system into deep focus and receptivity.",
          },
          {
            lead: "Spiritual resonance",
            text: "Spirituality in kink does not require dogma. It is the recognition that intentional vulnerability, witnessed by a calm and uncompromising authority, produces genuine emotional catharsis.",
          },
        ],
      },
      {
        type: "h2",
        text: "Designing Devotion Without Brutality",
      },
      {
        type: "p",
        text: "Ritual domination thrives on consistency and symbolic weight rather than intensity. A simple daily check-in, an aesthetic dress code, a meditative posture held in silence, or a curated task assigned from afar can anchor a submissive's mind far more deeply than an occasional intense scene.",
      },
      {
        type: "p",
        text: "For the eccentric or contemplative Master, ritual is an instrument of composition. It turns ordinary hours into threads of ongoing connection—a subtle, invisible collar worn in the mind long after a session ends.",
      },
      {
        type: "h2",
        text: "Entering a Ritual Dynamic",
      },
      {
        type: "p",
        text: "Not every submissive is suited for ritual work. It requires patience, honesty, and an appreciation for subtlety over instant gratification. Those who are tend to find that once they experience the stillness of true ritual surrender, conventional dynamics feel flat by comparison.",
      },
      {
        type: "cta",
        text: "I share occasional reflections, aesthetic prompts, and invitations to private ritual work with a small circle of readers. Subscribe to private dispatches below to step closer.",
      },
    ],
  },

  "muse-portraits": {
    slug: "muse-portraits",
    metaTitle:
      "The Submissive as a Muse: Japanese Gothic Portraiture & Style Control",
    metaDescription:
      "Custom Japanese Gothic portraits for submissives and muses. How visual transformation, style control, and dark romantic art immortalize submission.",
    keywords: [
      "custom BDSM portrait commission",
      "submissive art",
      "style control BDSM",
      "feminization and petplay aesthetics",
      "Japanese Gothic portrait",
    ],
    headline:
      "The Submissive as a Muse: Japanese Gothic Portraiture & Style Control",
    datePublished: "2026-03-01",
    dateModified: "2026-03-01",
    blocks: [
      {
        type: "p",
        text: "In classical art history, the relationship between artist and muse has always carried an implicit current of power: one observes, directs, and defines; the other yields to be seen and transformed. Within aesthetic BDSM, style control, feminization, and petplay are natural extensions of that exact impulse.",
      },
      {
        type: "h2",
        text: "What Is Style Control in Aesthetic Domination?",
      },
      {
        type: "p",
        text: "Style control is the practice of surrendering decisions about one's visual presentation—clothing, silhouette, grooming, posture, or symbolic adornments—to a Master's eye. Unlike superficial dress-up, aesthetic control works from the outside in:",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Shedding the everyday persona",
            text: "Putting on a curated look—or adopting a specific posture—signals to the psyche that your ordinary social identity is off-duty.",
          },
          {
            lead: "Vulnerability through beauty",
            text: "Allowing another person to reshape how you appear, whether through subtle androgyny, feminization, or stylized petplay cues, strips away ego defenses and heightens self-awareness.",
          },
          {
            lead: "Living art",
            text: "Under an artist's direction, the submissive ceases to be an anxious spectator of their own body and becomes an intentional composition.",
          },
        ],
      },
      {
        type: "h2",
        text: "Immortalizing Submission in Japanese Gothic Style",
      },
      {
        type: "p",
        text: "Most kink artwork online falls into loud, cartoonish clichés. My visual work moves in the opposite direction—drawing from Japanese Gothic aesthetics, layered dark romanticism, and melancholic elegance.",
      },
      {
        type: "p",
        text: "Working from your photographs, I translate your features, posture, and submissive archetype into a bespoke dark gothic portrait. Whether capturing quiet vulnerability, aristocratic restraint, or the stylized grace of a devoted muse, the portrait serves as both a mirror and a permanent artifact of your transformation.",
      },
      {
        type: "h2",
        text: "Commissioning a Portrait or Aesthetic Study",
      },
      {
        type: "p",
        text: "You do not need to be a model to become a muse—only willing to be seen clearly. Every commission begins with a brief aesthetic dialogue to align on mood, symbolism, and visual direction.",
      },
      {
        type: "cta",
        text: "Explore existing works in the gallery or submit an inquiry for a custom Japanese Gothic portrait at gayart.studio/commissions.",
      },
    ],
  },

  "philosophy-of-submission": {
    slug: "philosophy-of-submission",
    metaTitle:
      'Beyond the "Daddy" Trope: Philosophy & Intellectual Submission in Gay BDSM',
    metaDescription:
      "Why intellectual, slender, and eccentric gay Masters offer a deeper psychological power exchange than traditional BDSM stereotypes.",
    keywords: [
      "intellectual gay BDSM",
      "non-traditional gay Dom",
      "philosophical BDSM",
      "eccentric gay Master",
      "queer power exchange",
    ],
    headline:
      'Beyond the "Daddy" Trope: Philosophy, Eccentricity & Intellectual Submission in Gay BDSM',
    datePublished: "2026-03-01",
    dateModified: "2026-03-01",
    blocks: [
      {
        type: "p",
        text: "Scroll through almost any gay BDSM space and you will encounter the same narrow cast of characters: hyper-masculine archetypes, uniform scripts, and an unspoken assumption that dominance requires a specific body type or gruff persona. For thoughtful, sensitive, or unconventional submissives, this uniformity can feel strangely limiting.",
      },
      {
        type: "h2",
        text: "The Case for the Eccentric, Philosophical Master",
      },
      {
        type: "p",
        text: "Dominance is a faculty of mind, presence, and discernment—not physique. Throughout history, the most compelling figures of authority have often been slender, eccentric, fiercely intelligent, and unmistakably themselves.",
      },
      {
        type: "p",
        text: "When a Master brings a background in philosophy, visual art, and psychological observation to a dynamic, the nature of the power exchange changes fundamentally:",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Wit and perception as instruments of control",
            text: "An observant Master notices the micro-hesitations, unspoken desires, and self-deceptions a submissive tries to hide—and uses them with surgical grace.",
          },
          {
            lead: "No cookie-cutter scripts",
            text: "Instead of forcing you into a generic mold, an eccentric Dom studies your specific psychology, contradictions, and aesthetic potential.",
          },
          {
            lead: "Intellectual chemistry",
            text: "For many submissives, the sharpest aphrodisiac is feeling completely outmatched in perception while remaining completely safe from malice.",
          },
        ],
      },
      {
        type: "h2",
        text: "Who Thrives in an Intellectual & Aesthetic Dynamic?",
      },
      {
        type: "p",
        text: "This approach naturally attracts submissives who feel out of place in loud, transactional kink scenes: writers, creatives, overthinkers, quiet rebels, and those drawn to psychological play, techdom, subtle discipline, or spiritual devotion. Here, your sensitivity is not treated as a flaw to be mocked—it is the very material the dynamic is built upon.",
      },
      {
        type: "cta",
        text: "If this philosophy resonates, subscribe to private dispatches below—or begin in the gallery at gayart.studio.",
      },
    ],
  },
};

export function getArticle(slug: string): SiteArticle | null {
  if ((ARTICLE_SLUGS as readonly string[]).includes(slug)) {
    return ARTICLES[slug as ArticleSlug];
  }
  return null;
}

export function listArticles(): SiteArticle[] {
  return ARTICLE_SLUGS.map((slug) => ARTICLES[slug]);
}

export function isArticlePath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const segment = pathname.replace(/\/+$/, "") || "/";
  return ARTICLE_SLUGS.some((slug) => segment === `/${slug}`);
}
