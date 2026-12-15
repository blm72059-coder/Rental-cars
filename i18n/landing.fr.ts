// Textes français des pages : /fr/agadir-airport, /fr/taghazout, /fr/no-deposit, /fr/automatic-suv.
import type landingEn from "./landing.en";

const landing: typeof landingEn = {
  airport: {
    metaTitle: "Location de voiture à l'aéroport d'Agadir (AGA), accueil à l'arrivée | {name}",
    metaDescription:
      "Louez une voiture à l'aéroport Al Massira d'Agadir. Nous vous attendons dans le hall des arrivées, nous vous remettons les clés et vous partez. Prix final affiché avant de réserver.",
    eyebrow: "Aéroport Agadir Al Massira · AGA",
    h1: "Location de voiture à l'aéroport d'Agadir. Accueil à l'arrivée.",
    lead: "Pas de comptoir, pas de file d'attente. Après la douane, retrouvez-nous avec votre nom sur une pancarte, et partez.",
    heroPhoto: "Un membre de notre équipe avec une pancarte au nom du client dans le hall des arrivées de l'aéroport d'Agadir",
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
          "La caution remboursable est libérée après la vérification.",
        ],
      },
    ],
    carsTitle: "Voitures disponibles à l'aéroport",
    carsLead: "Toutes nos voitures peuvent être remises à l'aéroport d'Agadir. Les frais de livraison à l'aéroport sont inclus dans votre total.",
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
        a: "Les frais de livraison sont indiqués sur cette page. Ils sont ajoutés à votre total avant l'envoi de la demande, sans surprise.",
      },
      {
        q: "Puis-je rendre la voiture à l'aéroport ?",
        a: "Oui. Choisissez l'aéroport d'Agadir comme lieu de retour et indiquez l'heure de votre vol.",
      },
      {
        q: "Pouvez-vous installer un siège enfant avant notre arrivée ?",
        a: "Oui. Choisissez l'option siège enfant et indiquez l'âge de chaque enfant. Nous installons les sièges avant votre atterrissage.",
      },
    ],
    ctaTitle: "Vous arrivez bientôt à Agadir ?",
    ctaText: "Envoyez les dates de votre vol maintenant. Nous répondons sur WhatsApp pour confirmer votre voiture.",
    waText: "Bonjour, j'ai besoin d'une voiture à l'aéroport d'Agadir.",
  },

  taghazout: {
    metaTitle: "Location de voiture à Taghazout et Tamraght, livrée chez vous | {name}",
    metaDescription:
      "Location de voiture livrée à votre surf camp, auberge ou appartement à Taghazout et Tamraght. Porte-surf disponible. Prix clair, caution faible ou zéro, réponse sur WhatsApp.",
    eyebrow: "Taghazout · Tamraght · Aourir",
    h1: "Louez une voiture à Taghazout, livrée devant chez vous.",
    lead: "Nous apportons la voiture à votre surf camp, auberge ou appartement. Ajoutez un porte-surf et suivez les vagues le long de la côte.",
    heroPhoto: "Voiture avec des planches de surf sur le toit, garée au-dessus de la baie de Taghazout",
    highlights: [
      { title: "Livrée chez vous", text: "Surf camp, auberge, villa ou appartement à Taghazout ou Tamraght." },
      { title: "Porte-surf", text: "Barres de toit et sangles pour vos planches. Demandez-le en réservant." },
      { title: "Retour sur place", text: "Nous récupérons la voiture devant chez vous à la fin du séjour." },
    ],
    sections: [
      {
        title: "Le pack surf",
        paragraphs: [
          "Les spots de surf sont répartis le long de la côte. Une voiture avec porte-surf vous permet de checker les vagues et de bouger quand le vent tourne.",
          "Le pack surf, c'est simplement une voiture avec porte-surf. Vous payez le prix normal du porte-surf, rien de plus.",
        ],
        list: ["Porte-surf avec sangles", "Livraison devant chez vous à Taghazout ou Tamraght", "Récupération devant chez vous à la fin"],
        photo: "Deux planches sanglées sur des barres de toit, tôt le matin à Tamraght",
      },
      {
        title: "Tamraght et la route côtière",
        paragraphs: [
          "Nous livrons aussi à Tamraght, le village plus calme entre Agadir et Taghazout. Donnez-nous le nom de votre camp ou envoyez une position sur WhatsApp.",
          "La route côtière part d'Agadir vers le nord, passe par Aourir et Tamraght jusqu'à Taghazout, puis continue vers Imsouane.",
        ],
        photo: "Vue de la route côtière entre Tamraght et Taghazout",
      },
      {
        title: "Bon à savoir avant de partir",
        paragraphs: [
          "Le stationnement est difficile dans le centre de Taghazout. Beaucoup de camps ont un parking : demandez au vôtre avant d'arriver.",
          "Serrez bien les sangles des planches et secouez le sable avant de monter.",
        ],
      },
    ],
    carsTitle: "Voitures pour vos sessions de surf",
    carsLead: "Les SUV et les compactes acceptent un porte-surf. Les frais de livraison à Taghazout ou Tamraght sont inclus dans votre total.",
    faq: [
      {
        q: "Pouvez-vous livrer à mon surf camp ?",
        a: "Oui. Choisissez Taghazout ou Tamraght comme lieu de prise en charge et écrivez le nom de votre camp dans la demande. Vous pouvez aussi envoyer une position sur WhatsApp.",
      },
      {
        q: "Combien de planches tiennent sur le porte-surf ?",
        a: "Cela dépend de la voiture et de la taille des planches. Dites-nous combien de planches vous avez, nous vous conseillons la bonne voiture.",
      },
      {
        q: "Puis-je prendre la voiture à Taghazout et la rendre à l'aéroport ?",
        a: "Oui. Choisissez Taghazout pour le départ et l'aéroport d'Agadir pour le retour. Les deux frais de livraison sont inclus dans votre total.",
      },
      {
        q: "Livrez-vous à Imsouane ?",
        a: "Demandez-nous sur WhatsApp. Nous vous dirons si c'est possible, et le prix, avant de réserver.",
      },
      {
        q: "Y a-t-il des frais de livraison pour Taghazout ou Tamraght ?",
        a: "Les frais de livraison sont indiqués sur cette page et ajoutés à votre total avant l'envoi de la demande.",
      },
    ],
    ctaTitle: "Les vagues vous attendent.",
    ctaText: "Dites-nous où vous logez et vos dates. Nous répondons sur WhatsApp.",
    waText: "Bonjour, j'ai besoin d'une voiture livrée à Taghazout.",
  },

  noDeposit: {
    metaTitle: "Location de voiture à Agadir sans caution : comment ça marche | {name}",
    metaDescription:
      "Louez une voiture à Agadir sans bloquer de caution sur votre carte. Découvrez le prix de l'option sans caution, ses conditions et la comparaison avec une caution normale.",
    eyebrow: "Caution faible ou zéro",
    h1: "Louez une voiture à Agadir sans caution.",
    lead: "Gardez votre carte libre pour vos vacances. Choisissez l'option sans caution et rien n'est bloqué sur votre carte.",
    heroPhoto: "Mains qui reçoivent des clés de voiture, avec un portefeuille et un passeport sur la table",
    highlights: [
      { title: "Caution normale", text: "Chaque voiture affiche sa caution remboursable. Elle vous est rendue au retour." },
      { title: "Option sans caution", text: "Un petit prix par jour. Aucun montant bloqué sur votre carte." },
      { title: "À vous de choisir", text: "Choisissez l'option dans le formulaire. Le total se met à jour tout de suite." },
    ],
    sections: [
      {
        title: "Qu'est-ce qu'une caution ?",
        paragraphs: [
          "La caution est une somme que nous gardons pendant la location, en cas de dommage ou d'amende. Ce n'est pas un paiement.",
          "Quand vous rendez la voiture et que nous la vérifions ensemble, la caution est libérée.",
        ],
      },
      {
        title: "Comment fonctionne l'option sans caution",
        paragraphs: [
          "Vous ajoutez l'option sans caution en réservant. Son prix est ajouté à votre total pour chaque jour de location.",
          "En échange, nous ne bloquons pas de caution au départ. Les conditions ci-dessous s'appliquent toujours.",
        ],
        photo: "Client souriant qui signe un contrat de location court",
      },
    ],
    carsTitle: "La caution de chaque voiture",
    carsLead: "Voici la caution remboursable de chaque voiture. Avec l'option sans caution, elle passe à zéro.",
    faq: [
      {
        q: "L'option sans caution est-elle une assurance tous risques ?",
        a: "Non. Elle supprime seulement la caution au départ. Les règles d'assurance et de franchise sont expliquées dans les conditions et sur notre page des conditions générales.",
      },
      {
        q: "Tout le monde peut-il choisir l'option sans caution ?",
        a: "Des conditions s'appliquent. Lisez-les sur cette page. En cas de doute, demandez-nous sur WhatsApp avant de réserver.",
      },
      {
        q: "Quand ma caution normale est-elle rendue ?",
        a: "La caution est libérée après la vérification de la voiture ensemble, à la fin de la location.",
      },
      {
        q: "Puis-je ajouter l'option après la réservation ?",
        a: "Écrivez-nous sur WhatsApp avant la date de départ et nous mettrons à jour votre réservation.",
      },
    ],
    ctaTitle: "Gardez votre carte libre.",
    ctaText: "Choisissez l'option sans caution dans le formulaire et voyez le total tout de suite.",
    waText: "Bonjour, l'option sans caution m'intéresse.",
  },

  automaticSuv: {
    metaTitle: "Location de voitures automatiques et SUV à Agadir | {name}",
    metaDescription:
      "Louez une voiture automatique ou un SUV à Agadir. Facile à conduire si vous avez l'habitude de l'automatique, plus d'espace pour la famille, les planches et les routes de montagne.",
    eyebrow: "Automatique · SUV",
    h1: "Voitures automatiques et SUV à Agadir.",
    lead: "Habitué à l'automatique ? En famille, avec des planches ou de gros bagages ? Ces voitures rendent le voyage plus simple.",
    heroPhoto: "SUV sur une route sinueuse dans les collines près de Paradise Valley",
    highlights: [
      { title: "Boîte automatique", text: "Pas d'embrayage. Plus simple en ville et en côte." },
      { title: "Espace SUV", text: "De la place pour la famille, les valises et les planches." },
      { title: "Réservez tôt", text: "Nous avons moins d'automatiques. Envoyez votre demande dès que vous connaissez vos dates." },
    ],
    sections: [
      {
        title: "Pourquoi choisir une automatique",
        paragraphs: [
          "Agadir a des ronds-points chargés et les routes de montagne ont des montées raides. Une automatique rend les deux plus simples.",
          "Si vous conduisez une automatique chez vous, vous serez à l'aise tout de suite.",
        ],
        photo: "Sélecteur de boîte automatique dans l'une de nos voitures",
      },
      {
        title: "Pourquoi choisir un SUV",
        paragraphs: [
          "Un SUV est plus haut et plus spacieux. Il convient aux familles, aux groupes avec des planches et aux sorties dans les terres.",
          "Excursions populaires : Paradise Valley dans les collines, le pays de l'arganier vers Taroudant, et la côte vers Imsouane et Essaouira.",
        ],
        list: ["Plus grand coffre", "Position de conduite plus haute", "Confortable sur les longs trajets"],
        photo: "Coffre de SUV ouvert avec des valises et un siège enfant",
      },
    ],
    carsTitle: "Voitures automatiques et SUV",
    carsLead: "Prix par jour et caution remboursable de chaque voiture.",
    faq: [
      {
        q: "Les automatiques sont-elles plus chères ?",
        a: "Chaque voiture affiche son propre prix par jour. Vous voyez le total complet avant d'envoyer la demande.",
      },
      {
        q: "Faut-il un SUV pour Paradise Valley ?",
        a: "La route de Paradise Valley est goudronnée. Un SUV apporte plus de confort et d'espace, mais il n'est pas obligatoire. Demandez-nous sur WhatsApp si vous prévoyez un itinéraire particulier.",
      },
      {
        q: "Suis-je sûr d'avoir une automatique ?",
        a: "Votre réservation est confirmée seulement après notre réponse. Nous confirmons la voiture exacte dans notre message.",
      },
    ],
    ctaTitle: "Vous préférez une automatique ?",
    ctaText: "Envoyez vos dates tôt. Nous répondons sur WhatsApp et confirmons la voiture.",
    waText: "Bonjour, je voudrais une voiture automatique ou un SUV.",
  },
};

export default landing;
