export type ArticleBullet = {
  lead: string;
  text: string;
};

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "bullets"; items: ArticleBullet[] }
  | { type: "cta"; text: string };

export type ArticleLocale = "en" | "fr";

export type SiteArticle = {
  slug: string;
  locale: ArticleLocale;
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

/** Shared essay slugs — never behind the age gate (EN or /fr/...). */
export const ARTICLE_SLUGS = [
  "decadence",
  "rituals",
  "muse-portraits",
  "philosophy-of-submission",
  "solo-rituals",
] as const;

export type ArticleSlug = (typeof ARTICLE_SLUGS)[number];

export function articleHref(
  slug: ArticleSlug | string,
  locale: ArticleLocale = "en",
) {
  return locale === "fr" ? `/fr/${slug}` : `/${slug}`;
}

export const ARTICLES_EN: Record<ArticleSlug, SiteArticle> = {
  decadence: {
    slug: "decadence",
    locale: "en",
    metaTitle:
      "Psychological Domination in Gay BDSM: Aesthetic Power Without Cruelty",
    metaDescription:
      "Tired of hyper-masculine clichés, pain, and humiliation? Discover psychological domination in gay BDSM—where dark decadence, philosophy, and aesthetic control replace brute force.",
    keywords: [
      "psychological domination gay BDSM",
      "BDSM without pain or humiliation",
      "gentle gay Master",
      "aesthetic sexuality BDSM",
      "psychological domination for overthinkers",
      "power exchange without cruelty",
    ],
    headline:
      "Psychological Domination in Gay BDSM: Aesthetic Power Without Cruelty",
    datePublished: "2026-03-01",
    dateModified: "2026-12-02",
    blocks: [
      {
        type: "p",
        text: "Psychological domination without pain or humiliation is a form of consensual Dominance and Submission (D/s) centered on the deliberate exchange of mental authority, emotional containment, and structured responsibility rather than physical impact or coercive intimidation. In BDSM literature and clinical sexology—such as John and Libby Warren’s The Loving Dominant and Anton Fulmen’s The Heart of Dominance—this approach is embodied in the archetype of psychological stewardship, or the Gentle Master.",
      },
      {
        type: "p",
        text: "Within gay BDSM, mainstream culture often reduces dominance to volume, hyper-masculine clichés, and physical harshness. Yet for thoughtful, artistic, or introspective submissives, brute force rarely inspires genuine surrender; it merely triggers resistance or boredom. When approached through dark decadence, philosophy, and visual art, dominance operates on a quieter, far more inescapable frequency—where authority becomes an aesthetic sanctuary rather than a test of endurance.",
      },
      {
        type: "h2",
        text: "What Is the Difference Between Power and Force in BDSM?",
      },
      {
        type: "p",
        text: "A foundational principle of non-cruel psychological domination is the operational boundary between force and power:",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Force",
            text: "Relies on coercion, external pressure, physical intimidation, or emotional manipulation to compel compliance. Because force bypasses authentic agency, it destroys psychological safety and degrades into abuse.",
          },
          {
            lead: "Power",
            text: "Is generative, relational, and voluntarily granted by the submissive partner. True dominance occurs when a submissive willingly yields executive control because the dominant demonstrates the emotional maturity, consistency, and perception required to hold authority responsibly.",
          },
        ],
      },
      {
        type: "p",
        text: "In this framework, power is not used to diminish the submissive. Instead, the Master uses structured authority to reflect the submissive’s worth and aesthetic potential, while the submissive expresses devotion through voluntary, lucid surrender.",
      },
      {
        type: "h2",
        text: "Why Intellectual and Overthinking Submissives Crave Aesthetic Control",
      },
      {
        type: "p",
        text: "For individuals who live inside their heads—writers, creatives, analysts, and overthinkers accustomed to constantly monitoring outcomes and managing social masks—unscripted or chaotic carnal encounters can feel exhausting. Aesthetic and psychological domination resolves that friction through three interlocking mechanisms:",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Cognitive relief of escape-from-self",
            text: "According to psychologist Roy Baumeister’s escape-from-self theory, people who carry high cognitive loads accumulate executive fatigue. Surrendering decision-making within a meticulously structured environment offers refuge: when posture, protocol, attire, and pacing are curated by a trusted Master, ambiguity disappears and internal noise quiets.",
          },
          {
            lead: "Obsession with pure form",
            text: "Gilles Deleuze observed that formalized power dynamics function like an artistic practice governed by immaculate form. Sex theorist Romana Byrne expands this as aesthetic sexuality—driven by ritual, stylistic goals, and composition rather than crude impulse. Dark decadence and formal address turn an encounter into curated psychodrama.",
          },
          {
            lead: "Enforced slowness and the tableau vivant",
            text: "Scholars such as Claire Jarvis and Amber Jamilla Musser highlight how strict formal arrangements produce masochistic tableaux—moments of narrative stasis. Slowing time through ritual preparation, stillness, and suspended gratification shifts consciousness from hyper-vigilant overthinking into embodied awareness.",
          },
        ],
      },
      {
        type: "h2",
        text: "Non-Physical Levers of Psychological Domination",
      },
      {
        type: "p",
        text: "Without physical severity or verbal degradation, an eccentric and observant Master establishes authority through precise interpersonal and spatial instruments:",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Spatial control and geometry",
            text: "Dictating posture, kneeling, seating, proximity, or measured gestures establishes unmistakable spatial authority within a room.",
          },
          {
            lead: "Vocal cadence and modulation",
            text: "A calm, unhurried, and grounded cadence projects composure, signaling that the dominant holds complete command over the pace of the interaction.",
          },
          {
            lead: "Intentional gaze",
            text: "Direct, unwavering eye contact strips away social deflection, conveying undivided perception and quiet certainty.",
          },
          {
            lead: "Protocol and daily tasking",
            text: "Rules of address, evening rituals, aesthetic dress codes, or scheduled check-ins anchor the submissive’s focus in the power dynamic long after a scene concludes.",
          },
          {
            lead: "Psychological discipline",
            text: "Structured praise, privilege denial, and symbolic milestones guide behavior and deepen emotional resonance without cruelty.",
          },
        ],
      },
      {
        type: "h2",
        text: "How Surrender Feels Without Pain or Humiliation",
      },
      {
        type: "p",
        text: "When authority is detached from fear and physical discomfort, submission frequently induces altered states of consciousness—commonly known in kink culture as subspace, and in neuroscience as transient hypofrontality. Characterized by a sharp drop in cortisol and analytical self-criticism, this state replaces daily anxiety with a profound sense of being seen, contained, and protected.",
      },
      {
        type: "p",
        text: "Empirical psychological research on consensual power exchange consistently links healthy D/s dynamics with lower neuroticism, higher openness to experience, elevated subjective well-being, and deeper relational trust. Surrender becomes an act of clarity rather than erasure.",
      },
      {
        type: "h2",
        text: "How to Recognize That a Dominant Is Not Abusive",
      },
      {
        type: "p",
        text: "Distinguishing healthy psychological domination from emotional manipulation rests on transparent structural safeguards:",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Explicit negotiation",
            text: "Boundaries, psychological triggers, soft limits, and desired dynamics are mapped openly before play begins—often formalized in symbolic contracts or written protocols.",
          },
          {
            lead: "Continuous, revocable consent",
            text: "Unambiguous safewords and check-in signals preserve the submissive’s underlying agency at every moment. Knowing that authority can be paused without retaliation is precisely what allows the submissive to inhabit the psychological illusion of helplessness safely.",
          },
          {
            lead: "Empathetic attunement and aftercare",
            text: "A grounded Master continuously reads non-verbal cues—breath, tension, posture, eye contact—throughout an interaction, followed by deliberate aftercare and debriefing. Abuse thrives on isolation and enduring fear; authentic stewardship is measured by clarity, emotional safety, and mutual elevation.",
          },
        ],
      },
      {
        type: "cta",
        text: "Curated essays, aesthetic studies, and invitations to private ritual correspondence live inside my closed circle. If this sensibility resonates with you, explore the Japanese Gothic portrait gallery or join the private dispatch list at gayart.studio.",
      },
    ],
  },

  rituals: {
    slug: "rituals",
    locale: "en",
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
    locale: "en",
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
    locale: "en",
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

  "solo-rituals": {
    slug: "solo-rituals",
    locale: "en",
    metaTitle:
      "Solo BDSM & Self-Guided Feminization Rituals: Psychology & Safety",
    metaDescription:
      "How to practice psychological submission and aesthetic feminization alone. Explore written protocols, solo safety rules, and structured aftercare for self-guided BDSM.",
    keywords: [
      "solo BDSM rituals",
      "how to practice submission alone",
      "self-domination BDSM",
      "solo feminization guide",
      "solo BDSM safety and aftercare",
      "self-guided BDSM tasks",
    ],
    headline:
      "Solo BDSM & Self-Guided Feminization: How to Practice Ritual Submission Alone",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    blocks: [
      {
        type: "p",
        text: "Solo BDSM—often called self-domination or self-guided submission—is the practice of psychological surrender, ritual discipline, or aesthetic feminization without a partner present. For many submissives, that desire begins long before they meet a compatible Master. The central challenge is psychological: when you are both author and subject of an exercise, self-consciousness can easily break the spell.",
      },
      {
        type: "p",
        text: "When structured properly, solitary ritual practice is one of the most potent forms of psychological and aesthetic transformation. By externalizing authority into a written protocol, curated environment, and strict time boundary, solo practice allows you to enter deep headspace safely and intentionally.",
      },
      {
        type: "h2",
        text: "How Can You Submit When Nobody Else Is in the Room?",
      },
      {
        type: "p",
        text: "In partnered dynamics, the dominant provides external structure so the submissive can let go of executive decision-making. In solo ritual submission, that external authority is transferred to the written protocol and the physical setting:",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "The written directive as proxy authority",
            text: "When you follow a pre-written grimoire, task ledger, or aesthetic schematic step by step, you are no longer negotiating with yourself in the moment. The rules have already been decided; your only role is obedience and presence.",
          },
          {
            lead: "Theatrical framing and thresholds",
            text: "Everyday spaces carry everyday habits. Dimming the lights, silencing devices, lighting a single candle, or stepping in front of a mirror creates a clear psychological threshold—signaling that your ordinary social persona is temporarily suspended.",
          },
          {
            lead: "Aesthetic immersion and style control",
            text: "In solo feminization or femboy transformation, changing your physical silhouette, skincare, posture, or attire acts as an immediate cognitive anchor. When you look and move differently in a controlled setting, internal resistance gives way to quiet observation.",
          },
        ],
      },
      {
        type: "h2",
        text: "Physical Safety Rules for Solo BDSM and Feminization",
      },
      {
        type: "p",
        text: "Practicing alone requires stricter physical discipline than partnered play because there is no second person present to intervene if something goes wrong. Every solitary ritual should obey four non-negotiable rules:",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Zero self-bondage or breath play",
            text: "Never use locks, complex knots, tight neck restraints, or anything restricting airflow when alone. Use symbolic anchors instead—a loose silk ribbon, an unfastened collar, or held postures you can exit effortlessly at any second.",
          },
          {
            lead: "Circulation and garment awareness",
            text: "When experimenting with waist cinching, tight hosiery, chokers, or unfamiliar footwear during feminization rituals, monitor numbness, tingling, or restricted breathing. Aesthetic transformation should heighten sensory awareness, never cause tissue damage.",
          },
          {
            lead: "Skin and cosmetic patch-testing",
            text: "Introduce new skincare, oils, hair removal products, or cosmetics gradually, especially on sensitive areas. Irritation pulls you out of ritual headspace and undermines aesthetic devotion.",
          },
          {
            lead: "Hard time boundaries",
            text: "Always set a soft timer or playlist length (typically 25 to 45 minutes) before beginning. Knowing the ritual has a defined conclusion allows your mind to sink deeper without watching the clock.",
          },
        ],
      },
      {
        type: "h2",
        text: "Psychological Safety: Navigating Shame and the Mirror Drop",
      },
      {
        type: "p",
        text: "In solo BDSM and feminization, the sharpest risk is rarely physical—it is emotional. Without a Master’s gaze to validate your vulnerability, an abrupt return to everyday reality can trigger subdrop or a sudden wave of internalized shame the moment you wash off makeup, remove feminine garments, or finish a task.",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Separate curiosity from self-judgment",
            text: "Feelings of awkwardness during early solo rituals are normal; they are simply the ego reacting to unfamiliar vulnerability. Treat your reflection the way an artist studies a canvas—with calm curiosity rather than harsh critique.",
          },
          {
            lead: "Avoid abrupt transitions",
            text: "Never rush straight from an intense ritual back into stressful work emails or noisy social feeds. Build a deliberate decompression buffer.",
          },
          {
            lead: "Honor your pacing",
            text: "Solo transformation is cumulative. You do not need to force a complete persona shift in one night; small, consistent rituals of posture, skincare, and hidden adornment reshape self-perception far more deeply than sporadic extremes.",
          },
        ],
      },
      {
        type: "h2",
        text: "A 3-Step Solo Aftercare Protocol",
      },
      {
        type: "p",
        text: "Closing a solitary ritual deliberately prevents emotional crash and integrates the experience:",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Symbolic release",
            text: "Extinguish the candle, untie the ribbon, or remove the ritual garment slowly—acknowledging that the formal session has ended while the quiet composure it created remains yours.",
          },
          {
            lead: "Physical grounding",
            text: "Drink a full glass of cool water, wrap yourself in a warm robe or blanket, and take five slow breaths to bring your nervous system back to baseline.",
          },
          {
            lead: "Brief written reflection",
            text: "Spend three minutes writing down a single observation in a private journal: What felt effortless tonight, and where did I notice resistance? Recording the experience turns fleeting mood into lasting self-knowledge.",
          },
        ],
      },
      {
        type: "cta",
        text: "If you prefer guided structure over improvising alone, explore my self-guided notes on aesthetic feminization, style control, and nocturnal ritual—or discover your submissive archetype through the study at gayart.studio/archetype.",
      },
    ],
  },
};

/** French mirrors — same slugs under /fr/... */
export const ARTICLES_FR: Record<ArticleSlug, SiteArticle> = {
  decadence: {
    slug: "decadence",
    locale: "fr",
    metaTitle:
      "Domination psychologique dans le BDSM gay : le pouvoir esthétique sans cruauté",
    metaDescription:
      "Fatigué des clichés hypermasculins, de la douleur et de l'humiliation ? Découvrez la domination psychologique dans le BDSM gay—où décadence sombre, philosophie et contrôle esthétique remplacent la force brute.",
    keywords: [
      "domination psychologique BDSM gay",
      "BDSM sans douleur ni humiliation",
      "Maître gay doux",
      "sexualité esthétique BDSM",
      "domination psychologique pour overthinkers",
      "échange de pouvoir sans cruauté",
    ],
    headline:
      "Domination psychologique dans le BDSM gay : le pouvoir esthétique sans cruauté",
    datePublished: "2026-03-01",
    dateModified: "2026-12-02",
    blocks: [
      {
        type: "p",
        text: "La domination psychologique sans douleur ni humiliation est une forme de Dominance et Soumission (D/s) consentie centrée sur l'échange délibéré d'autorité mentale, de containment émotionnel et de responsabilité structurée—plutôt que sur l'impact physique ou l'intimidation coercitive. Dans la littérature BDSM et la sexologie clinique—notamment The Loving Dominant de John et Libby Warren et The Heart of Dominance d'Anton Fulmen—cette approche incarne l'archétype de la stewardship psychologique, ou du Maître doux.",
      },
      {
        type: "p",
        text: "Dans le BDSM gay, la culture dominante réduit souvent la domination au volume, aux clichés hypermasculins et à la dureté physique. Or pour les soumis pensifs, artistiques ou introspectifs, la force brute inspire rarement un vrai abandon ; elle provoque seulement de la résistance ou de l'ennui. Approchée par la décadence sombre, la philosophie et l'art visuel, la domination opère sur une fréquence plus calme et bien plus inéluctable—où l'autorité devient un sanctuaire esthétique plutôt qu'une épreuve d'endurance.",
      },
      {
        type: "h2",
        text: "Quelle est la différence entre pouvoir et force dans le BDSM ?",
      },
      {
        type: "p",
        text: "Un principe fondateur de la domination psychologique non cruelle est la frontière opérationnelle entre force et pouvoir :",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "La force",
            text: "S'appuie sur la coercition, la pression externe, l'intimidation physique ou la manipulation émotionnelle pour obtenir l'obéissance. Parce qu'elle contourne l'agency authentique, elle détruit la sécurité psychologique et dégénère en abus.",
          },
          {
            lead: "Le pouvoir",
            text: "Est génératif, relationnel et volontairement accordé par le partenaire soumis. La vraie domination naît quand un soumis cède le contrôle exécutif parce que le dominant démontre la maturité émotionnelle, la constance et la perception nécessaires pour porter l'autorité de façon responsable.",
          },
        ],
      },
      {
        type: "p",
        text: "Dans ce cadre, le pouvoir ne sert pas à diminuer le soumis. Le Maître utilise une autorité structurée pour refléter la valeur et le potentiel esthétique du soumis, tandis que celui-ci exprime sa dévotion par un abandon volontaire et lucide.",
      },
      {
        type: "h2",
        text: "Pourquoi les soumis intellectuels et overthinkers désirent le contrôle esthétique",
      },
      {
        type: "p",
        text: "Pour ceux qui vivent dans leur tête—écrivains, créatifs, analystes et overthinkers habitués à surveiller les résultats et à gérer des masques sociaux—les rencontres charnelles chaotiques ou sans script peuvent être épuisantes. La domination esthétique et psychologique résout cette friction par trois mécanismes liés :",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Le soulagement cognitif de l'escape-from-self",
            text: "Selon la théorie d'escape-from-self du psychologue Roy Baumeister, les personnes à forte charge cognitive accumulent une fatigue exécutive. Céder la prise de décision dans un environnement minutieusement structuré offre un refuge : quand posture, protocole, tenue et rythme sont composés par un Maître de confiance, l'ambiguïté disparaît et le bruit intérieur s'apaise.",
          },
          {
            lead: "L'obsession de la forme pure",
            text: "Gilles Deleuze a observé que les dynamiques de pouvoir formalisées fonctionnent comme une pratique artistique gouvernée par la forme immaculée. La théoricienne Romana Byrne élargit cela en sexualité esthétique—portée par le rituel, les buts stylistiques et la composition plutôt que par l'impulsion brute. La décadence sombre et les règles d'adresse transforment la rencontre en psychodrame composé.",
          },
          {
            lead: "La lenteur imposée et le tableau vivant",
            text: "Des chercheuses comme Claire Jarvis et Amber Jamilla Musser soulignent comment des arrangements formels stricts produisent des tableaux masochistes—des moments de stase narrative. Ralentir le temps par la préparation rituelle, l'immobilité et la gratification suspendue déplace la conscience de l'hypervigilance vers une présence incarnée.",
          },
        ],
      },
      {
        type: "h2",
        text: "Les leviers non physiques de la domination psychologique",
      },
      {
        type: "p",
        text: "Sans sévérité physique ni dégradation verbale, un Maître excentrique et observateur établit l'autorité par des instruments interpersonnels et spatiaux précis :",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Contrôle spatial et géométrie",
            text: "Dicter la posture, le genou, l'assise, la proximité ou des gestes mesurés établit une autorité spatiale incontestable dans une pièce.",
          },
          {
            lead: "Cadence et modulation vocale",
            text: "Une cadence calme, non pressée et ancrée projette la composure, signalant que le dominant commande entièrement le rythme de l'interaction.",
          },
          {
            lead: "Le regard intentionnel",
            text: "Un contact visuel direct et soutenu retire la déflection sociale, transmettant une perception indivise et une certitude tranquille.",
          },
          {
            lead: "Protocole et tâches quotidiennes",
            text: "Règles d'adresse, rituels du soir, codes vestimentaires esthétiques ou check-ins planifiés ancrent l'attention du soumis dans la dynamique longtemps après la scène.",
          },
          {
            lead: "Discipline psychologique",
            text: "Louange structurée, refus de privilèges et jalons symboliques guident le comportement et approfondissent la résonance émotionnelle sans cruauté.",
          },
        ],
      },
      {
        type: "h2",
        text: "Ce que ressent l'abandon sans douleur ni humiliation",
      },
      {
        type: "p",
        text: "Quand l'autorité est détachée de la peur et de l'inconfort physique, la soumission induit souvent des états de conscience altérés—appelés subspace dans la culture kink, et hypofrontalité transitoire en neurosciences. Marqués par une chute du cortisol et de l'autocritique analytique, ces états remplacent l'anxiété quotidienne par le sentiment d'être vu, contenu et protégé.",
      },
      {
        type: "p",
        text: "La recherche psychologique empirique sur l'échange de pouvoir consenti relie régulièrement les dynamiques D/s saines à un névrotisme plus bas, une plus grande ouverture à l'expérience, un bien-être subjectif élevé et une confiance relationnelle plus profonde. L'abandon devient un acte de clarté plutôt qu'une effacement.",
      },
      {
        type: "h2",
        text: "Comment reconnaître qu'un dominant n'est pas abusif",
      },
      {
        type: "p",
        text: "Distinguer la domination psychologique saine de la manipulation émotionnelle repose sur des garde-fous structurels transparents :",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Négociation explicite",
            text: "Limites, déclencheurs psychologiques, soft limits et dynamiques désirées sont cartographiés ouvertement avant le jeu—souvent formalisés dans des contrats symboliques ou des protocoles écrits.",
          },
          {
            lead: "Consentement continu et révocable",
            text: "Des safewords et signaux de check-in non ambigus préservent l'agency sous-jacente du soumis à chaque instant. Savoir que l'autorité peut être mise en pause sans représailles est précisément ce qui permet d'habiter en sécurité l'illusion psychologique d'impuissance.",
          },
          {
            lead: "Attunement empathique et aftercare",
            text: "Un Maître ancré lit en continu les signaux non verbaux—souffle, tension, posture, regard—puis assure aftercare et debrief. L'abus prospère sur l'isolement et la peur durable ; la stewardship authentique se mesure à la clarté, à la sécurité émotionnelle et à l'élévation mutuelle.",
          },
        ],
      },
      {
        type: "cta",
        text: "Essais composés, études esthétiques et invitations à une correspondance rituelle privée vivent dans mon cercle fermé. Si cette sensibilité résonne, explorez la galerie de portraits gothic japonais ou rejoignez la liste de dépêches privées sur gayart.studio.",
      },
    ],
  },

  rituals: {
    slug: "rituals",
    locale: "fr",
    metaTitle:
      "Rituels BDSM non sexuels & spirituels : l'architecture de la dévotion",
    metaDescription:
      "Comment les rituels BDSM non sexuels, la discipline sensorielle et la dévotion consciente créent un abandon psychologique plus profond que le jeu physique seul.",
    keywords: [
      "rituels BDSM non sexuels",
      "domination spirituelle",
      "BDSM conscient",
      "soumission rituelle",
      "BDSM dévotionnel",
    ],
    headline:
      "Rituels BDSM non sexuels & spirituels : l'architecture de la dévotion",
    datePublished: "2026-03-01",
    dateModified: "2026-03-01",
    blocks: [
      {
        type: "p",
        text: "L'un des aspects les plus recherchés—et les moins compris—du kink moderne est le BDSM non sexuel. Beaucoup de soumis désirent en silence structure, temps à genoux, protocole et containment psychologique, sans la pression d'une performance sexuelle constante. Une fois les mécaniques explicites retirées, ce qui reste au cœur de la domination et de la soumission, c'est le rituel.",
      },
      {
        type: "h2",
        text: "Pourquoi les rituels sont si puissants dans le BDSM psychologique ?",
      },
      {
        type: "p",
        text: "Dans la vie quotidienne, l'esprit est fragmenté par le bruit, les décisions et les masques sociaux. Un rituel BDSM établit un seuil clair entre le monde banal et un espace sacré, contrôlé, où une seule règle s'applique : la présence.",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "La suspension de la décision",
            text: "Quand un Maître dicte la séquence d'une soirée—comment s'asseoir, respirer, s'habiller ou rendre compte—le fardeau de l'auto-gestion permanente se dissout.",
          },
          {
            lead: "Des ancrages sensoriels et symboliques",
            text: "Objets, postures précises, tâches écrites ou périodes de silence agissent comme des déclencheurs psychologiques qui guident le système nerveux vers une concentration profonde et une réceptivité.",
          },
          {
            lead: "Une résonance spirituelle",
            text: "La spiritualité dans le kink n'exige aucun dogme. C'est la reconnaissance qu'une vulnérabilité intentionnelle, accueillie par une autorité calme et intransigeante, produit une catharsis émotionnelle réelle.",
          },
        ],
      },
      {
        type: "h2",
        text: "Composer la dévotion sans brutalité",
      },
      {
        type: "p",
        text: "La domination rituelle prospère sur la constance et le poids symbolique plutôt que sur l'intensité. Un simple check-in quotidien, un code vestimentaire esthétique, une posture méditative tenue en silence, ou une tâche composée à distance peuvent ancrer l'esprit d'un soumis bien plus profondément qu'une scène intense occasionnelle.",
      },
      {
        type: "p",
        text: "Pour le Maître excentrique ou contemplatif, le rituel est un instrument de composition. Il transforme les heures ordinaires en fils d'une connexion continue—un collier subtil, invisible, porté dans l'esprit longtemps après la fin d'une séance.",
      },
      {
        type: "h2",
        text: "Entrer dans une dynamique rituelle",
      },
      {
        type: "p",
        text: "Tous les soumis ne sont pas faits pour le travail rituel. Il demande patience, honnêteté et un goût pour la subtilité plutôt que pour la gratification immédiate. Ceux qui le sont découvrent souvent qu'une fois goûté le calme d'un vrai abandon rituel, les dynamiques conventionnelles paraissent plates par comparaison.",
      },
      {
        type: "cta",
        text: "Je partage occasionnellement réflexions, invitations esthétiques et accès à un travail rituel privé avec un petit cercle de lecteurs. Abonnez-vous aux dépêches privées ci-dessous pour vous rapprocher.",
      },
    ],
  },

  "muse-portraits": {
    slug: "muse-portraits",
    locale: "fr",
    metaTitle:
      "Le soumis comme muse : portraiture gothic japonaise & contrôle du style",
    metaDescription:
      "Portraits gothic japonais sur mesure pour soumis et muses. Comment la transformation visuelle, le contrôle du style et l'art romantique sombre immortalisent la soumission.",
    keywords: [
      "commande portrait BDSM",
      "art du soumis",
      "contrôle du style BDSM",
      "esthétique féminisation et petplay",
      "portrait gothic japonais",
    ],
    headline:
      "Le soumis comme muse : portraiture gothic japonaise & contrôle du style",
    datePublished: "2026-03-01",
    dateModified: "2026-03-01",
    blocks: [
      {
        type: "p",
        text: "Dans l'histoire de l'art classique, la relation entre artiste et muse a toujours porté un courant implicite de pouvoir : l'un observe, dirige et définit ; l'autre cède pour être vu et transformé. Dans le BDSM esthétique, le contrôle du style, la féminisation et le petplay sont des extensions naturelles de cette même impulsion.",
      },
      {
        type: "h2",
        text: "Qu'est-ce que le contrôle du style dans la domination esthétique ?",
      },
      {
        type: "p",
        text: "Le contrôle du style consiste à confier les décisions sur sa présentation visuelle—vêtements, silhouette, soin, posture ou ornements symboliques—au regard d'un Maître. Contrairement à un déguisement superficiel, le contrôle esthétique agit de l'extérieur vers l'intérieur :",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Quitter le persona quotidien",
            text: "Porter un look composé—ou adopter une posture précise—signale au psychisme que l'identité sociale ordinaire est hors service.",
          },
          {
            lead: "La vulnérabilité par la beauté",
            text: "Permettre à quelqu'un de remodeler votre apparence, que ce soit par une androgynie subtile, la féminisation ou des indices stylisés de petplay, retire les défenses de l'ego et aiguise la conscience de soi.",
          },
          {
            lead: "Un art vivant",
            text: "Sous la direction d'un artiste, le soumis cesse d'être le spectateur anxieux de son propre corps et devient une composition intentionnelle.",
          },
        ],
      },
      {
        type: "h2",
        text: "Immortaliser la soumission dans le style gothic japonais",
      },
      {
        type: "p",
        text: "La plupart des images kink en ligne tombent dans des clichés bruyants et caricaturaux. Mon travail visuel prend la direction opposée—s'inspirant de l'esthétique gothic japonaise, d'un romantisme sombre stratifié et d'une élégance mélancolique.",
      },
      {
        type: "p",
        text: "À partir de vos photographies, je traduis vos traits, votre posture et votre archétype de soumis en un portrait gothic sombre sur mesure. Qu'il capture une vulnérabilité tranquille, une retenue aristocratique ou la grâce stylisée d'une muse dévouée, le portrait sert à la fois de miroir et d'artefact permanent de votre transformation.",
      },
      {
        type: "h2",
        text: "Commander un portrait ou une étude esthétique",
      },
      {
        type: "p",
        text: "Nul besoin d'être mannequin pour devenir muse—seulement d'accepter d'être vu clairement. Chaque commande commence par un bref dialogue esthétique pour aligner l'ambiance, le symbolisme et la direction visuelle.",
      },
      {
        type: "cta",
        text: "Explorez les œuvres existantes dans la galerie ou envoyez une demande pour un portrait gothic japonais sur mesure sur gayart.studio/commissions.",
      },
    ],
  },

  "philosophy-of-submission": {
    slug: "philosophy-of-submission",
    locale: "fr",
    metaTitle:
      'Au-delà du trope "Daddy" : philosophie & soumission intellectuelle dans le BDSM gay',
    metaDescription:
      "Pourquoi les Maîtres gay intellectuels, élancés et excentriques offrent un échange de pouvoir psychologique plus profond que les stéréotypes BDSM traditionnels.",
    keywords: [
      "BDSM gay intellectuel",
      "Dom gay non traditionnel",
      "BDSM philosophique",
      "Maître gay excentrique",
      "échange de pouvoir queer",
    ],
    headline:
      'Au-delà du trope "Daddy" : philosophie, excentricité & soumission intellectuelle dans le BDSM gay',
    datePublished: "2026-03-01",
    dateModified: "2026-03-01",
    blocks: [
      {
        type: "p",
        text: "Parcourez presque n'importe quel espace BDSM gay et vous retrouverez le même casting étroit : archétypes hypermasculins, scripts uniformes, et l'hypothèse tacite que la domination exige un type de corps précis ou une persona bourrue. Pour les soumis pensifs, sensibles ou peu conventionnels, cette uniformité peut paraître étrangement limitante.",
      },
      {
        type: "h2",
        text: "Pour le Maître excentrique et philosophique",
      },
      {
        type: "p",
        text: "La domination est une faculté de l'esprit, de la présence et du discernement—pas du physique. À travers l'histoire, les figures d'autorité les plus convaincantes ont souvent été élancées, excentriques, farouchement intelligentes, et incontestablement elles-mêmes.",
      },
      {
        type: "p",
        text: "Quand un Maître apporte une formation en philosophie, en art visuel et en observation psychologique à une dynamique, la nature de l'échange de pouvoir change fondamentalement :",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "L'esprit et la perception comme instruments de contrôle",
            text: "Un Maître observateur remarque les micro-hésitations, les désirs non dits et les auto-tromperies qu'un soumis tente de cacher—et les utilise avec une grâce chirurgicale.",
          },
          {
            lead: "Pas de scripts tout faits",
            text: "Au lieu de vous forcer dans un moule générique, un Dom excentrique étudie votre psychologie précise, vos contradictions et votre potentiel esthétique.",
          },
          {
            lead: "Une chimie intellectuelle",
            text: "Pour beaucoup de soumis, l'aphrodisiaque le plus aigu est de se sentir complètement dépassé en perception tout en restant totalement à l'abri de la malice.",
          },
        ],
      },
      {
        type: "h2",
        text: "Qui s'épanouit dans une dynamique intellectuelle et esthétique ?",
      },
      {
        type: "p",
        text: "Cette approche attire naturellement les soumis qui se sentent déplacés dans les scènes kink bruyantes et transactionnelles : écrivains, créatifs, overthinkers, rebelles tranquilles, et ceux attirés par le jeu psychologique, le techdom, la discipline subtile ou la dévotion spirituelle. Ici, votre sensibilité n'est pas traitée comme un défaut à moquer—c'est la matière même sur laquelle la dynamique se construit.",
      },
      {
        type: "cta",
        text: "Si cette philosophie résonne, abonnez-vous aux dépêches privées ci-dessous—ou commencez dans la galerie sur gayart.studio.",
      },
    ],
  },
  "solo-rituals": {
    slug: "solo-rituals",
    locale: "fr",
    metaTitle:
      "BDSM en solo et rituels d'efféminement autoguidés : psychologie et sécurité",
    metaDescription:
      "Comment pratiquer la soumission psychologique et l'efféminement esthétique seul. Découvrez les protocoles écrits, les règles de sécurité en solo et l'aftercare structuré.",
    keywords: [
      "rituels BDSM solo",
      "pratiquer la soumission seul",
      "auto-domination BDSM",
      "guide efféminement solo",
      "sécurité et aftercare BDSM solo",
      "tâches BDSM autoguidées",
    ],
    headline:
      "BDSM en solo et efféminement autoguidé : pratiquer la soumission rituelle seul",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    blocks: [
      {
        type: "p",
        text: "Le BDSM en solo—souvent appelé auto-domination ou soumission autoguidée—est la pratique de l'abandon psychologique, de la discipline rituelle ou de l'efféminement esthétique sans partenaire présent. Pour beaucoup de soumis, ce désir naît bien avant de rencontrer un Maître compatible. Le défi central est psychologique : lorsque vous êtes à la fois l'auteur et le sujet d'un exercice, la conscience de soi peut facilement briser le charme.",
      },
      {
        type: "p",
        text: "Lorsqu'elle est structurée avec rigueur, la pratique rituelle solitaire est l'une des formes les plus puissantes de transformation psychologique et esthétique. En externalisant l'autorité dans un protocole écrit, un environnement préparé et une limite de temps stricte, la pratique en solo permet d'entrer dans un état mental profond en toute sécurité.",
      },
      {
        type: "h2",
        text: "Comment se soumettre quand personne d'autre n'est dans la pièce ?",
      },
      {
        type: "p",
        text: "Dans une dynamique à deux, le dominant fournit la structure externe pour que le soumis puisse lâcher prise sur la prise de décision. Dans la soumission rituelle en solo, cette autorité externe est transférée au protocole écrit et au cadre physique :",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "La directive écrite comme autorité par procuration",
            text: "Lorsque vous suivez un grimoire pré-écrit, un registre de tâches ou un schéma esthétique étape par étape, vous ne négociez plus avec vous-même sur le moment. Les règles ont déjà été décidées ; votre seul rôle est l'obéissance et la présence.",
          },
          {
            lead: "Mise en scène théâtrale et seuils",
            text: "Les espaces du quotidien portent les habitudes du quotidien. Tamiser la lumière, couper les appareils, allumer une bougie ou se placer devant un miroir crée un seuil psychologique clair—signalant que votre personnage social ordinaire est temporairement suspendu.",
          },
          {
            lead: "Immersion esthétique et contrôle du style",
            text: "Dans l'efféminement en solo ou la transformation femboy, modifier votre silhouette, vos soins de peau, votre posture ou votre tenue agit comme une ancre cognitive immédiate. Lorsque vous apparaissez et bougez différemment dans un cadre maîtrisé, la résistance intérieure cède la place à une observation calme.",
          },
        ],
      },
      {
        type: "h2",
        text: "Règles de sécurité physique pour le BDSM et l'efféminement en solo",
      },
      {
        type: "p",
        text: "Pratiquer seul exige une discipline physique plus stricte que le jeu à deux, car aucune seconde personne n'est présente pour intervenir en cas de problème. Chaque rituel solitaire doit respecter quatre règles non négociables :",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Zéro auto-bondage ou jeu respiratoire",
            text: "N'utilisez jamais de cadenas, de nœuds complexes, de contraintes cervicales serrées ou quoi que ce soit qui restreigne la respiration lorsque vous êtes seul. Utilisez des ancres symboliques : un ruban de soie lâche, un collier non verrouillé ou des postures tenues dont vous pouvez sortir sans effort à tout instant.",
          },
          {
            lead: "Circulation et vigilance vestimentaire",
            text: "Lorsque vous expérimentez le gainage, des bas serrés, des ras-de-cou ou des chaussures inhabituelles lors de rituels d'efféminement, surveillez tout engourdissement, picotement ou gêne respiratoire. La transformation esthétique doit aiguiser la conscience sensorielle, jamais causer de lésion.",
          },
          {
            lead: "Tests cutanés et cosmétiques",
            text: "Introduisez progressivement les nouveaux soins, huiles, produits dépilatoires ou cosmétiques, surtout sur les zones sensibles. Une irritation vous sort de l'état rituel et va à l'encontre de la dévotion esthétique.",
          },
          {
            lead: "Limites de temps strictes",
            text: "Réglez toujours un minuteur doux ou une playlist d'une durée définie (généralement 25 à 45 minutes) avant de commencer. Savoir que le rituel a une fin prévue permet à l'esprit de s'immerger plus profondément sans surveiller l'horloge.",
          },
        ],
      },
      {
        type: "h2",
        text: "Sécurité psychologique : traverser la honte et le « Mirror Drop »",
      },
      {
        type: "p",
        text: "Dans le BDSM et l'efféminement en solo, le risque le plus vif est rarement physique—il est émotionnel. Sans le regard d'un Maître pour valider votre vulnérabilité, un retour brutal à la réalité quotidienne peut déclencher un subdrop ou une vague soudaine de honte intériorisée au moment où vous retirez le maquillage, ôtez les vêtements féminins ou terminez une tâche.",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Séparer la curiosité de l'auto-jugement",
            text: "Les sensations de gêne lors des premiers rituels en solo sont normales ; c'est simplement l'ego qui réagit à une vulnérabilité inhabituelle. Observez votre reflet comme un artiste étudie une toile—avec une curiosité calme plutôt qu'une critique sévère.",
          },
          {
            lead: "Éviter les transitions abruptes",
            text: "Ne passez jamais directement d'un rituel intense à des e-mails professionnels stressants ou à des flux sociaux bruyants. Aménagez un sas de décompression délibéré.",
          },
          {
            lead: "Respecter votre rythme",
            text: "La transformation en solo est cumulative. Vous n'avez pas besoin de forcer un changement complet de personnage en une nuit ; de petits rituels réguliers de posture, de soin et d'ornement discret remodèlent la perception de soi bien plus profondément que des extrêmes sporadiques.",
          },
        ],
      },
      {
        type: "h2",
        text: "Un protocole d'aftercare solo en 3 étapes",
      },
      {
        type: "p",
        text: "Clôturer délibérément un rituel solitaire prévient la chute émotionnelle et intègre l'expérience :",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "Libération symbolique",
            text: "Éteignez la bougie, dénouez le ruban ou retirez le vêtement rituel lentement—en reconnaissant que la séance formelle est terminée tandis que le calme intérieur qu'elle a créé vous appartient.",
          },
          {
            lead: "Ancrage physique",
            text: "Buvez un grand verre d'eau fraîche, enveloppez-vous dans un peignoir chaud ou une couverture, et prenez cinq respirations lentes pour ramener votre système nerveux à son niveau de base.",
          },
          {
            lead: "Brève réflexion écrite",
            text: "Passez trois minutes à noter une seule observation dans un carnet privé : qu'est-ce qui a semblé naturel ce soir, et où ai-je remarqué de la résistance ? Consigner l'expérience transforme une humeur passagère en connaissance de soi durable.",
          },
        ],
      },
      {
        type: "cta",
        text: "Si vous préférez une structure guidée plutôt que d'improviser seul, explorez mon grimoire autoguidé en cinq parties sur l'efféminement esthétique, le contrôle du style et le rituel nocturne—ou découvrez votre archétype de soumis via l'étude sur gayart.studio/archetype.",
      },
    ],
  },
};

/** @deprecated use ARTICLES_EN — kept for existing imports */
export const ARTICLES = ARTICLES_EN;

export function getArticle(
  slug: string,
  locale: ArticleLocale = "en",
): SiteArticle | null {
  if (!(ARTICLE_SLUGS as readonly string[]).includes(slug)) return null;
  const key = slug as ArticleSlug;
  return locale === "fr" ? ARTICLES_FR[key] : ARTICLES_EN[key];
}

export function listArticles(locale: ArticleLocale = "en"): SiteArticle[] {
  const source = locale === "fr" ? ARTICLES_FR : ARTICLES_EN;
  return ARTICLE_SLUGS.map((slug) => source[slug]);
}

export function isArticlePath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const segment = pathname.replace(/\/+$/, "") || "/";
  if (ARTICLE_SLUGS.some((slug) => segment === `/${slug}`)) return true;
  if (segment.startsWith("/fr/")) {
    const slug = segment.slice(4);
    return (ARTICLE_SLUGS as readonly string[]).includes(slug);
  }
  return false;
}
