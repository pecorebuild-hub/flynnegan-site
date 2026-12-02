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
};

/** French mirrors — same slugs under /fr/... */
export const ARTICLES_FR: Record<ArticleSlug, SiteArticle> = {
  decadence: {
    slug: "decadence",
    locale: "fr",
    metaTitle:
      "Décadence sombre & domination psychologique : le pouvoir sans cruauté | Flynn",
    metaDescription:
      "Explorer la domination esthétique et psychologique dans le BDSM gay. Comment la décadence sombre, l'intellect et le rituel remplacent la force brute par une autorité raffinée.",
    keywords: [
      "domination psychologique BDSM gay",
      "Maître gay doux",
      "domination esthétique",
      "pouvoir sans cruauté",
      "décadence sombre BDSM",
    ],
    headline:
      "Décadence sombre & domination psychologique : le pouvoir sans cruauté",
    datePublished: "2026-03-01",
    dateModified: "2026-03-01",
    blocks: [
      {
        type: "p",
        text: "Dans la culture kink dominante, la domination se réduit trop souvent au volume, au muscle et à une agressivité prévisible. Or pour de nombreux soumis—surtout ceux attirés par l'art, l'introspection et la profondeur émotionnelle—la force brute n'inspire pas l'abandon. Elle provoque seulement de la résistance ou de l'ennui. La vraie autorité a rarement besoin d'élever la voix.",
      },
      {
        type: "p",
        text: "La domination psychologique ancrée dans la décadence sombre opère sur une tout autre fréquence. Au lieu d'écraser le corps par la douleur ou l'intimidation, elle captive l'esprit par l'atmosphère, la précision esthétique et un contrôle délibéré. C'est le pouvoir sans cruauté—un échange où la soumission devient un acte de dévotion artistique et spirituelle plutôt qu'une épreuve d'endurance.",
      },
      {
        type: "h2",
        text: "Qu'est-ce que la domination esthétique et psychologique ?",
      },
      {
        type: "p",
        text: "La domination esthétique traite l'échange de pouvoir comme une œuvre vivante. Plutôt que de s'appuyer sur des scripts standardisés, un Maître philosophe façonne l'environnement psychologique autour du soumis :",
      },
      {
        type: "bullets",
        items: [
          {
            lead: "La précision plutôt que la force",
            text: "Un mot bien placé, un silence prolongé ou une tâche soigneusement structurée pèsent bien plus qu'une dureté physique.",
          },
          {
            lead: "Une atmosphère composée",
            text: "La beauté visuelle, la sensibilité gothique et un rythme intentionnel défont les défenses quotidiennes du soumis, permettant enfin à l'esprit analytique de lâcher prise.",
          },
          {
            lead: "Une transformation consentie",
            text: "Le contrôle s'étend à l'esthétique, à la posture, au style et à la discipline quotidienne—non pour effacer l'individu, mais pour retirer le banal et révéler une version plus nette, plus délibérée de lui-même.",
          },
        ],
      },
      {
        type: "h2",
        text: "Pourquoi la décadence compte dans les dynamiques queer",
      },
      {
        type: "p",
        text: "Historiquement, le mouvement décadent—de Baudelaire et Wilde au romantisme sombre japonais—a rejeté l'utilité stérile au profit de la beauté, du rituel et d'une sensation intensifiée. Porter cette éthique dans le BDSM gay crée un sanctuaire pour ceux que rebutent les clichés hypermasculins.",
      },
      {
        type: "p",
        text: "Quand un Maître approche la domination comme un artiste excentrique et un philosophe plutôt que comme un sergent instructeur, la dynamique passe du conflit à la résonance. Le soumis n'est plus un adversaire à briser, mais une toile à composer, à défier et à affiner.",
      },
      {
        type: "h2",
        text: "L'abandon comme acte de confiance",
      },
      {
        type: "p",
        text: "Céder le contrôle de son esprit, de ses habitudes ou de sa présentation esthétique exige une confiance profonde. Sans cruauté, ni l'un ni l'autre ne peut se cacher derrière un théâtre bon marché. Chaque instruction a une intention ; chaque limite est tenue avec une certitude tranquille. Dans ce calme, la soumission cesse d'être une performance et redevient ce qu'elle devait toujours être : une libération lucide et enivrante.",
      },
      {
        type: "cta",
        text: "Correspondance soignée, études visuelles et séances privées vivent dans mon cercle fermé. Si cette sensibilité vous parle, laissez votre adresse dans la liste ci-dessous ou explorez la galerie sur gayart.studio.",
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
