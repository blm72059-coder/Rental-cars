// Textes français des pages : /fr/agadir-airport, /fr/taghazout, /fr/no-deposit, /fr/automatic.
import type landingEn from "./landing.en";

const landing: typeof landingEn = {
  airport: {
    metaTitle: "Location de voiture à l'aéroport d'Agadir (AGA), accueil à l'arrivée | {name}",
    metaDescription:
      "Louez une voiture à l'aéroport Al Massira d'Agadir. Nous vous attendons dans le hall des arrivées, nous vous remettons les clés et vous partez. Prix final affiché avant de réserver.",
    eyebrow: "Aéroport Agadir Al Massira · AGA",
    h1: "Location de voiture à l'aéroport d'Agadir. Accueil à l'arrivée.",
    lead: "Pas de comptoir, pas de file d'attente. Après la douane, retrouvez-nous avec votre nom sur une pancarte, et partez.",
    heroPhoto: "Dacia Logan blanche aux couleurs de HAYFA CARS, garée devant l'aéroport Agadir Al Massira",
    highlights: [
      { title: "Accueil à l'arrivée", text: "Nous attendons dans le hall des arrivées, juste après la douane." },
      { title: "Votre numéro de vol", text: "Indiquez-le dans votre demande pour que nous suivions votre heure d'atterrissage." },
      { title: "Sièges enfant prêts", text: "Demandez des sièges enfant, nous les installons avant votre arrivée." },
    ],
    sections: [
      {
        title: "Comment se passe l'accueil à l'aéroport",
        paragraphs: [
          "Envoyez votre demande avec votre numéro de vol. Nous répondons sur WhatsApp pour confirmer la voiture et l'heure du rendez-vous.",
          "Après la douane, entrez dans le hall des arrivées. Un membre de notre équipe vous attend avec une pancarte à votre nom.",
          "Nous allons ensemble au parking. Nous vérifions la voiture ensemble, vous signez le contrat et vous prenez les clés.",
        ],
        photo: "Voiture garée au parking de l'aéroport d'Agadir, prête pour la remise des clés",
      },
      {
        title: "Où aller depuis l'aéroport",
        paragraphs: [
          "L'aéroport se trouve au sud-est d'Agadir. La plupart des visiteurs vont en ville, à Taghazout et Tamraght par la route côtière, ou vers Taroudant dans les terres.",
          "Demandez-nous sur WhatsApp le chemin le plus simple vers votre hôtel. Nous vous aidons avec plaisir.",
        ],
        list: ["Agadir ville et la plage", "Taghazout et Tamraght, au nord sur la côte", "Taroudant et la vallée du Souss, dans les terres"],
      },
      {
        title: "Rendre la voiture à l'aéroport",
        paragraphs: [
          "Indiquez-nous l'heure de votre vol retour. Nous vous retrouvons au parking des départs, nous vérifions la voiture et vous allez directement à l'enregistrement.",
          "Si votre voiture a une caution, elle est libérée après la vérification.",
        ],
      },
    ],
    carsTitle: "Voitures disponibles à l'aéroport",
    carsLead: "Toutes nos voitures peuvent être remises à l'aéroport d'Agadir. La livraison à l'aéroport est gratuite.",
    faq: [
      {
        q: "Et si mon vol est en retard ?",
        a: "Indiquez votre numéro de vol dans votre demande pour que nous suivions votre heure d'atterrissage. Si vos plans changent, écrivez-nous sur WhatsApp.",
      },
      {
        q: "Où exactement se retrouve-t-on ?",
        a: "Dans le hall des arrivées, juste après la douane. Un membre de notre équipe tient une pancarte à votre nom. Nous vous envoyons les détails sur WhatsApp avant votre vol.",
      },
      {
        q: "Y a-t-il des frais de livraison à l'aéroport ?",
        a: "Non. La livraison et le retour à l'aéroport d'Agadir sont gratuits.",
      },
      {
        q: "Puis-je rendre la voiture à l'aéroport ?",
        a: "Oui. Choisissez l'aéroport d'Agadir comme lieu de retour et indiquez l'heure de votre vol.",
      },
      {
        q: "Pouvez-vous installer un siège enfant avant notre arrivée ?",
        a: "Oui. Choisissez l'option siège enfant (50 MAD par jour) et indiquez l'âge de chaque enfant. Nous installons les sièges avant votre atterrissage.",
      },
    ],
    ctaTitle: "Vous arrivez bientôt à Agadir ?",
    ctaText: "Envoyez les dates de votre vol maintenant. Nous répondons sur WhatsApp pour confirmer votre voiture.",
    waText: "Bonjour, j'ai besoin d'une voiture à l'aéroport d'Agadir.",
  },

  taghazout: {
    metaTitle: "Location de voiture à Taghazout et Tamraght, livrée gratuitement chez vous | {name}",
    metaDescription:
      "Location de voiture livrée gratuitement à votre surf camp, auberge ou appartement à Taghazout et Tamraght. Pack surf avec la Dacia Sandero Stepway. Prix clair, réponse sur WhatsApp.",
    eyebrow: "Taghazout · Tamraght",
    h1: "Location de voiture à Taghazout, livrée chez vous.",
    lead: "Nous apportons la voiture à votre surf camp, auberge ou appartement, gratuitement. Ensuite, suivez les vagues le long de la côte.",
    heroPhoto: "Voiture grise sur la route de la côte au-dessus de l'océan, avec un village sur la colline",
    highlights: [
      { title: "Livraison gratuite", text: "À votre surf camp, auberge, villa ou appartement à Taghazout ou Tamraght." },
      { title: "Pack surf", text: "La Dacia Sandero Stepway, livrée là où vous logez." },
      { title: "Retour là où vous logez", text: "Choisissez Taghazout ou Tamraght comme lieu de retour, gratuit aussi." },
    ],
    sections: [
      {
        title: "Le pack surf",
        paragraphs: [
          "Les spots de surf sont répartis le long de la côte. Avec une voiture, vous allez voir les vagues et vous changez de spot quand le vent tourne.",
          "Le pack surf, c'est la Dacia Sandero Stepway : diesel, boîte manuelle, 5 places. Nous la livrons gratuitement chez vous à Taghazout ou Tamraght.",
          "Vous voyagez avec des planches ? Dites-nous combien sur WhatsApp avant de réserver, et nous vous disons ce qui est possible.",
        ],
        list: ["Dacia Sandero Stepway, diesel, manuelle", "Livraison gratuite à Taghazout ou Tamraght", "Retour gratuit à votre porte"],
        photo: "Dacia Sandero Stepway bleue avec une plaque HAYFA CARS, garée au-dessus d'une plage",
      },
      {
        title: "Tamraght et la route de la côte",
        paragraphs: [
          "Nous livrons aussi à Tamraght, le village plus calme entre Agadir et Taghazout. Donnez-nous le nom de votre camp ou envoyez une position sur WhatsApp.",
          "La route de la côte part d'Agadir vers le nord, passe par Aourir et Tamraght jusqu'à Taghazout, puis continue vers Imsouane.",
        ],
        photo: "Route de la côte le long de l'océan, avec des collines et des montagnes derrière",
      },
      {
        title: "Bon à savoir avant de conduire",
        paragraphs: [
          "Se garer dans le centre de Taghazout est difficile. Beaucoup de camps ont un parking : demandez au vôtre avant d'arriver.",
          "Secouez le sable avant de monter. Votre prochaine session vous dira merci.",
        ],
      },
    ],
    carsTitle: "Voitures pour les trips surf",
    carsLead: "La livraison à Taghazout et Tamraght est gratuite. Chaque voiture affiche sa boîte de vitesses et son carburant.",
    faq: [
      {
        q: "Pouvez-vous livrer à mon surf camp ?",
        a: "Oui, gratuitement. Choisissez Taghazout ou Tamraght comme lieu de prise en charge et indiquez le nom de votre camp dans la demande. Vous pouvez aussi envoyer une position sur WhatsApp.",
      },
      {
        q: "Quelle voiture dans le pack surf ?",
        a: "La Dacia Sandero Stepway, diesel, boîte manuelle, 5 places. Si vous préférez une automatique, demandez la Dacia Logan automatique.",
      },
      {
        q: "Puis-je emporter mes planches de surf ?",
        a: "Dites-nous combien de planches vous avez et leur taille sur WhatsApp avant de réserver. Nous vous disons ce qui est possible.",
      },
      {
        q: "Puis-je prendre la voiture à Taghazout et la rendre à l'aéroport ?",
        a: "Oui. Choisissez Taghazout pour la prise en charge et l'aéroport d'Agadir pour le retour. Les deux sont gratuits.",
      },
      {
        q: "Livrez-vous à Imsouane ?",
        a: "Demandez-nous sur WhatsApp. Nous vous dirons si c'est possible et le prix avant de réserver.",
      },
    ],
    ctaTitle: "Les vagues vous attendent.",
    ctaText: "Dites-nous où vous logez et vos dates. Nous répondons sur WhatsApp.",
    waText: "Bonjour, j'ai besoin d'une voiture livrée à Taghazout.",
  },

  noDeposit: {
    metaTitle: "Location de voiture à Agadir sans caution | {name}",
    metaDescription:
      "Louez une voiture à Agadir sans caution : Dacia Logan diesel, Dacia Logan automatique et Dacia Sandero Stepway. Rien de bloqué sur votre carte. Réponse sur WhatsApp.",
    eyebrow: "Sans caution",
    h1: "Location de voiture à Agadir sans caution.",
    lead: "Gardez votre carte libre pour vos vacances. Plusieurs de nos voitures sont sans aucune caution.",
    heroPhoto: "Une clé de voiture remise d'une personne à une autre, une voiture blanche au fond",
    highlights: [
      { title: "Sans caution", text: "Sur la Dacia Logan diesel, la Dacia Logan automatique et la Dacia Sandero Stepway." },
      { title: "Rien de bloqué", text: "Aucune somme n'est bloquée sur votre carte pour ces voitures." },
      { title: "Clair avant de réserver", text: "Chaque fiche voiture affiche sa caution : vous savez avant d'envoyer la demande." },
    ],
    sections: [
      {
        title: "Qu'est-ce qu'une caution ?",
        paragraphs: [
          "Une caution est une somme qu'un loueur garde pendant la location, en cas de dégât ou d'amende. Ce n'est pas un paiement.",
          "Pour les voitures de cette page, nous ne prenons aucune caution. Votre argent reste libre pour vos vacances.",
        ],
      },
      {
        title: "Quelles voitures sont sans caution",
        paragraphs: ["Ces voitures sont sans caution :"],
        list: ["Dacia Logan, diesel, manuelle", "Dacia Logan, essence, automatique", "Dacia Sandero Stepway, diesel, manuelle"],
      },
      {
        title: "Peugeot 208 et Renault Clio 5",
        paragraphs: [
          "Pour la Peugeot 208 Style et la Renault Clio 5, demandez-nous la caution sur WhatsApp avant de réserver.",
        ],
      },
    ],
    carsTitle: "Voitures sans caution",
    carsLead: "Prix par jour pour chaque voiture. Le prix par jour baisse à partir de 7 jours.",
    faq: [
      {
        q: "Sans caution, est-ce la même chose qu'une assurance tous risques ?",
        a: "Non. Cela veut seulement dire que nous ne prenons pas de caution. L'assurance incluse est la responsabilité civile (RC). Demandez-nous sur WhatsApp pour une autre couverture.",
      },
      {
        q: "Quelles voitures sont sans caution ?",
        a: "La Dacia Logan diesel, la Dacia Logan automatique et la Dacia Sandero Stepway.",
      },
      {
        q: "Que dois-je apporter ?",
        a: "Votre passeport et votre permis de conduire.",
      },
      {
        q: "Le prix est-il plus cher sans caution ?",
        a: "Non. Le prix affiché pour chaque voiture est le même, et la caution de ces voitures est de zéro.",
      },
    ],
    ctaTitle: "Gardez votre carte libre.",
    ctaText: "Choisissez une voiture sans caution et voyez le total tout de suite.",
    waText: "Bonjour, je voudrais une voiture sans caution.",
  },

  automatic: {
    metaTitle: "Location de voiture automatique à Agadir : Dacia Logan automatique | {name}",
    metaDescription:
      "Louez une voiture automatique à Agadir : la Dacia Logan automatique, essence, 5 places, sans caution. Livraison gratuite à l'aéroport d'Agadir, Taghazout et Tamraght. Prix clair.",
    eyebrow: "Boîte automatique",
    h1: "Location de voiture automatique à Agadir.",
    lead: "Habitué à une automatique ? Notre Dacia Logan automatique se conduit facilement en ville et sur la route de la côte.",
    heroPhoto: "Dacia Logan grise avec une plaque HAYFA CARS sur le front de mer d'Agadir, avec des palmiers et la colline de la Kasbah",
    highlights: [
      { title: "Boîte automatique", text: "Dacia Logan, essence, automatique, 5 places." },
      { title: "Sans caution", text: "Rien n'est bloqué sur votre carte pour cette voiture." },
      { title: "Livraison gratuite", text: "À l'aéroport d'Agadir, à Agadir ville, à Taghazout et à Tamraght." },
    ],
    sections: [
      {
        title: "Notre voiture automatique",
        paragraphs: [
          "Notre voiture automatique est la Dacia Logan essence automatique. Elle a 5 places.",
          "Attention : nous louons aussi une Dacia Logan diesel à boîte manuelle. Dans le formulaire, choisissez celle avec l'étiquette « Automatique ».",
        ],
        photo: "Dacia Logan automatique, vue de trois quarts avant",
      },
      {
        title: "Pourquoi choisir une automatique",
        paragraphs: [
          "Si vous conduisez une automatique chez vous, vous restez concentré sur la route, les ronds-points et la circulation, pas sur les vitesses.",
          "À Agadir, les ronds-points sont nombreux en ville. Une automatique rend les bouchons plus faciles.",
        ],
      },
    ],
    carsTitle: "Voitures automatiques",
    carsLead: "Prix par jour et caution. Le prix par jour baisse à partir de 7 jours.",
    faq: [
      {
        q: "Comment être sûr d'avoir l'automatique ?",
        a: "Choisissez la Dacia Logan avec l'étiquette « Automatique ». Votre réservation est confirmée seulement quand nous répondons, et nous confirmons la voiture exacte dans notre message.",
      },
      {
        q: "La Logan automatique est-elle essence ou diesel ?",
        a: "Essence. Notre autre Logan est diesel avec une boîte manuelle.",
      },
      {
        q: "Puis-je prendre l'automatique à l'aéroport ?",
        a: "Oui. Choisissez l'aéroport d'Agadir comme lieu de prise en charge. La livraison à l'aéroport est gratuite.",
      },
      {
        q: "Y a-t-il une caution ?",
        a: "Non. La Dacia Logan automatique est sans caution.",
      },
    ],
    ctaTitle: "Vous préférez une automatique ?",
    ctaText: "Envoyez vos dates tôt. Nous répondons sur WhatsApp et confirmons la voiture.",
    waText: "Bonjour, je voudrais la Dacia Logan automatique.",
  },
};

export default landing;
