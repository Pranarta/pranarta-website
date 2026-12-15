/* IDs stables : ne pas réordonner. Sources et contexte dans chaque entrée. */
const LEVELS = [
  [
    "Au jardin",
    "Le soleil dore le jardin."
  ],
  [
    "Petits bonheurs",
    "Un bon livre et un thé chaud."
  ],
  [
    "En forêt",
    "Le vent danse dans les arbres."
  ],
  [
    "Au fil de l’eau",
    "La rivière chante sur les pierres."
  ],
  [
    "À la maison",
    "Le chat dort près de la fenêtre."
  ],
  [
    "Au jardin",
    "Les roses parfument la terrasse."
  ],
  [
    "En balade",
    "Un petit sentier mène au lac."
  ],
  [
    "Petits bonheurs",
    "Le pain chaud embaume la cuisine."
  ],
  [
    "Bord de mer",
    "La mer efface nos traces de pas."
  ],
  [
    "Sous les étoiles",
    "La lune veille sur le village."
  ],
  [
    "Au jardin",
    "Une abeille visite les fleurs du verger."
  ],
  [
    "En forêt",
    "Un écureuil cache une noisette sous les feuilles."
  ],
  [
    "Petits bonheurs",
    "Les plus beaux cadeaux ne font pas de bruit."
  ],
  [
    "Au fil de l’eau",
    "Un vieux pont relie les deux rives."
  ],
  [
    "À la maison",
    "La pluie dessine des chemins sur la vitre."
  ],
  [
    "En balade",
    "Chaque détour réserve une petite surprise."
  ],
  [
    "Bord de mer",
    "Les voiles blanches glissent vers le large."
  ],
  [
    "Au jardin",
    "Le potager se réveille avec le printemps."
  ],
  [
    "Sous les étoiles",
    "Le ciel du soir se colore de rose."
  ],
  [
    "Petits bonheurs",
    "Une chanson suffit à éclairer la journée."
  ],
  [
    "En forêt",
    "Sous les grands chênes le silence devient doux."
  ],
  [
    "À la maison",
    "Une lampe allumée rend la maison accueillante."
  ],
  [
    "En balade",
    "Les chaussures pleines de boue racontent une aventure."
  ],
  [
    "Au jardin",
    "Les graines patientent sous une couverture de terre."
  ],
  [
    "Bord de mer",
    "Un phare éclaire le chemin des marins."
  ],
  [
    "Au fil de l’eau",
    "Les canards traversent la mare en file indienne."
  ],
  [
    "Petits bonheurs",
    "Prendre son temps est parfois le plus beau voyage."
  ],
  [
    "Sous les étoiles",
    "Une étoile se reflète dans la tasse oubliée."
  ],
  [
    "En forêt",
    "Le tapis de mousse garde la fraîcheur du matin."
  ],
  [
    "À la maison",
    "Une tarte aux pommes refroidit sur la table."
  ],
  [
    "En balade",
    "Le chemin le plus court manque parfois de paysages."
  ],
  [
    "Au jardin",
    "Les tomates rougissent au soleil de la fin août."
  ],
  [
    "Petits bonheurs",
    "Un sourire partagé rend le retour plus léger."
  ],
  [
    "Bord de mer",
    "Les galets gardent la chaleur après le coucher du soleil."
  ],
  [
    "Au fil de l’eau",
    "La barque avance au rythme tranquille des rames."
  ],
  [
    "Sous les étoiles",
    "Le village éteint ses lumières et retrouve les étoiles."
  ],
  [
    "En forêt",
    "Les fougères déroulent leurs feuilles dans la lumière."
  ],
  [
    "À la maison",
    "Le vieux fauteuil connaît tous les chapitres du roman."
  ],
  [
    "En balade",
    "Derrière la colline un nouveau paysage nous attend."
  ],
  [
    "Au jardin",
    "Un arrosoir oublié devient la maison des souvenirs."
  ],
  [
    "Petits bonheurs",
    "Il reste toujours un peu de place pour une bonne nouvelle."
  ],
  [
    "Bord de mer",
    "Le sable froid du matin attend les premiers promeneurs."
  ],
  [
    "Au fil de l’eau",
    "La rivière prend son temps sans oublier sa destination."
  ],
  [
    "Sous les étoiles",
    "Nous comptons les étoiles puis nous oublions les nombres."
  ],
  [
    "En forêt",
    "Une branche craque et tout le sous bois semble écouter."
  ],
  [
    "À la maison",
    "La recette est simple mais le plaisir de partager est grand."
  ],
  [
    "En balade",
    "Le meilleur souvenir tient parfois dans une poche vide."
  ],
  [
    "Au jardin",
    "Une chaise à l’ombre suffit pour voyager sans partir."
  ],
  [
    "Petits bonheurs",
    "Les journées ordinaires cachent des trésors minuscules."
  ],
  [
    "Bord de mer",
    "Le cri des mouettes accompagne le retour des bateaux."
  ],
  [
    "Au fil de l’eau",
    "Les reflets transforment les nuages en poissons blancs."
  ],
  [
    "Sous les étoiles",
    "Le silence de la nuit laisse de la place aux rêves."
  ],
  [
    "En forêt",
    "Un rayon de soleil traverse les feuilles comme un fil doré."
  ],
  [
    "À la maison",
    "La bouilloire annonce une pause que personne ne refuse."
  ],
  [
    "En balade",
    "La carte indique la route mais la curiosité choisit les détours."
  ],
  [
    "Au jardin",
    "Les fleurs sauvages ne demandent pas la permission de pousser."
  ],
  [
    "Petits bonheurs",
    "On peut collectionner les instants sans remplir les placards."
  ],
  [
    "Bord de mer",
    "Un coquillage dans la main prolonge un peu les vacances."
  ],
  [
    "Au fil de l’eau",
    "Le courant emporte une feuille vers un pays sans nom."
  ],
  [
    "Sous les étoiles",
    "La nuit pose sur les toits une couverture de velours."
  ],
  [
    "En forêt",
    "Nous avons suivi les traces du chevreuil jusque dans la clairière."
  ],
  [
    "À la maison",
    "Les pages jaunies du carnet sentent encore les étés de notre enfance."
  ],
  [
    "En balade",
    "Au sommet de la côte nous avons échangé la fatigue contre la vue."
  ],
  [
    "Au jardin",
    "La première fraise de la saison mérite une cérémonie minuscule."
  ],
  [
    "Petits bonheurs",
    "Une conversation sans regarder l’heure ressemble à un dimanche."
  ],
  [
    "Bord de mer",
    "Le vent emmêle les cheveux et remet parfois les idées en place."
  ],
  [
    "Au fil de l’eau",
    "Sur la berge un pêcheur contemple davantage le ciel que son bouchon."
  ],
  [
    "Sous les étoiles",
    "Les constellations deviennent des histoires quand on les regarde ensemble."
  ],
  [
    "En forêt",
    "Les arbres ne se pressent pas et pourtant la forêt grandit chaque jour."
  ],
  [
    "À la maison",
    "Autour de la table chacun apporte une histoire en plus de son dessert."
  ],
  [
    "En balade",
    "Nous sommes partis chercher du pain et revenus avec une nouvelle promenade."
  ],
  [
    "Au jardin",
    "Le jardinier prépare demain avec les mains pleines de terre aujourd’hui."
  ],
  [
    "Petits bonheurs",
    "Le bonheur a parfois la taille exacte du carré de chocolat qui reste."
  ],
  [
    "Bord de mer",
    "À marée basse les rochers dévoilent des jardins que la mer avait cachés."
  ],
  [
    "Au fil de l’eau",
    "Le vieux moulin ne tourne plus mais la rivière connaît encore sa chanson."
  ],
  [
    "Sous les étoiles",
    "La dernière fenêtre éclairée du village ressemble à une étoile descendue."
  ],
  [
    "En forêt",
    "Au milieu des arbres nous avons perdu le réseau et retrouvé le goût du silence."
  ],
  [
    "À la maison",
    "Le chat choisit toujours le livre ouvert pour y commencer une longue sieste."
  ],
  [
    "En balade",
    "Les chemins que nous aimons savent nous surprendre même après cent passages."
  ],
  [
    "Petits bonheurs",
    "Cette phrase est terminée mais il reste encore tant de belles choses à découvrir."
  ],
  [
    "Au jardin",
    "Le merle inspecte le potager comme un propriétaire en visite."
  ],
  [
    "Au jardin",
    "Une fleur pousse entre les pavés et change toute la rue."
  ],
  [
    "Au jardin",
    "Les pois grimpent sur leurs tuteurs avec une patience exemplaire."
  ],
  [
    "Au jardin",
    "Le parfum du basilic annonce déjà le repas de ce soir."
  ],
  [
    "Au jardin",
    "Une goutte de rosée transforme chaque feuille en petit miroir."
  ],
  [
    "En forêt",
    "Le pic frappe à la porte des arbres sans attendre de réponse."
  ],
  [
    "En forêt",
    "Une pomme de pin roule jusque dans la poche de mon manteau."
  ],
  [
    "En forêt",
    "Le sentier disparaît sous les feuilles mais nos pas le retrouvent."
  ],
  [
    "En forêt",
    "Les champignons ressemblent à des parapluies pour les fourmis."
  ],
  [
    "En forêt",
    "Une clairière apparaît comme une pièce secrète au milieu des troncs."
  ],
  [
    "Petits bonheurs",
    "Le premier rire du matin donne le ton à toute la journée."
  ],
  [
    "Petits bonheurs",
    "Une lettre manuscrite fait voyager la voix de celui qui écrit."
  ],
  [
    "Petits bonheurs",
    "Le dernier biscuit est meilleur quand on le partage en deux."
  ],
  [
    "Petits bonheurs",
    "Un compliment sincère peut rester dans une poche pendant des années."
  ],
  [
    "Petits bonheurs",
    "Nous avons oublié le programme et inventé un après midi heureux."
  ],
  [
    "Au fil de l’eau",
    "Une libellule bleue se pose sur le bout de la canne à pêche."
  ],
  [
    "Au fil de l’eau",
    "Les roseaux se penchent pour écouter les nouvelles du courant."
  ],
  [
    "Au fil de l’eau",
    "Le reflet du pont dessine une porte ronde sur la rivière."
  ],
  [
    "Au fil de l’eau",
    "Une grenouille plonge et laisse des cercles à la surface."
  ],
  [
    "Au fil de l’eau",
    "Le ruisseau trouve toujours un passage entre les racines."
  ],
  [
    "À la maison",
    "La cuisine devient un atelier quand la farine couvre la table."
  ],
  [
    "À la maison",
    "Le chat surveille le four avec une attention toute professionnelle."
  ],
  [
    "À la maison",
    "Une vieille photo suffit pour réunir les absents autour du canapé."
  ],
  [
    "À la maison",
    "Les chaussettes dépareillées ont peut être une vie secrète."
  ],
  [
    "À la maison",
    "Nous avons construit une cabane avec trois coussins et beaucoup de sérieux."
  ],
  [
    "En balade",
    "Le marché du samedi commence par le parfum des oranges."
  ],
  [
    "En balade",
    "Une porte entrouverte laisse entendre un piano dans la cour."
  ],
  [
    "En balade",
    "Nous avons choisi la petite rue juste pour suivre un chat."
  ],
  [
    "En balade",
    "Le banc au bout du chemin offre la meilleure place pour ne rien faire."
  ],
  [
    "En balade",
    "Un vélo appuyé contre le mur attend sa prochaine histoire."
  ],
  [
    "Bord de mer",
    "Les enfants construisent un château dont la mer sera la reine."
  ],
  [
    "Bord de mer",
    "Le bateau rentre au port avec une escorte de mouettes."
  ],
  [
    "Bord de mer",
    "Un crabe traverse le sable comme un voyageur toujours pressé."
  ],
  [
    "Bord de mer",
    "La terrasse du café semble flotter au dessus des vagues."
  ],
  [
    "Bord de mer",
    "Les filets sèchent au soleil pendant que les pêcheurs racontent la nuit."
  ],
  [
    "Sous les étoiles",
    "Le télescope transforme le balcon en fenêtre sur un autre monde."
  ],
  [
    "Sous les étoiles",
    "Une étoile filante traverse le ciel avant la fin de notre souhait."
  ],
  [
    "Sous les étoiles",
    "La pleine lune dessine une route argentée sur le lac."
  ],
  [
    "Sous les étoiles",
    "Le feu de camp crépite pendant que les histoires prennent leur envol."
  ],
  [
    "Sous les étoiles",
    "Nous avons laissé la fenêtre ouverte pour entendre le début du matin."
  ],
  [
    "Au jardin",
    "Le cerisier offre son ombre avant de partager ses fruits."
  ],
  [
    "Au jardin",
    "Une coccinelle explore ma manche comme un nouveau continent."
  ],
  [
    "Au jardin",
    "La menthe reprend ses droits dans le coin oublié du jardin."
  ],
  [
    "Au jardin",
    "Les outils rangés attendent le prochain dimanche de soleil."
  ],
  [
    "Au jardin",
    "Le compost prépare en silence les fleurs de la saison prochaine."
  ],
  [
    "En forêt",
    "Le hibou garde les yeux ouverts pendant que le bois rêve."
  ],
  [
    "En forêt",
    "Le vent tourne les feuilles comme les pages d’un livre immense."
  ],
  [
    "En forêt",
    "Une souche devient une petite ville pour les insectes."
  ],
  [
    "En forêt",
    "La lumière du matin peint des taches dorées sur le sentier."
  ],
  [
    "En forêt",
    "Le parfum des pins nous accompagne bien après la promenade."
  ],
  [
    "Petits bonheurs",
    "Une tasse préférée rend le café du matin un peu plus tendre."
  ],
  [
    "Petits bonheurs",
    "Le hasard nous a offert une rencontre au coin de la rue."
  ],
  [
    "Petits bonheurs",
    "La gentillesse voyage parfois plus loin que celui qui la donne."
  ],
  [
    "Petits bonheurs",
    "Un petit pas suffit pour commencer une grande histoire."
  ],
  [
    "Petits bonheurs",
    "Le rire se partage sans jamais diminuer dans les mains."
  ],
  [
    "Au fil de l’eau",
    "La cascade couvre nos paroles mais personne ne semble pressé de parler."
  ],
  [
    "Au fil de l’eau",
    "Un caillou plat rebondit trois fois avant de rejoindre le fond."
  ],
  [
    "Au fil de l’eau",
    "Le bassin du village garde le ciel dans sa poche."
  ],
  [
    "Au fil de l’eau",
    "Deux feuilles naviguent ensemble jusqu’au prochain virage."
  ],
  [
    "Au fil de l’eau",
    "Le bruit de la fontaine accompagne les conversations de la place."
  ],
  [
    "À la maison",
    "Les carreaux de la cuisine brillent après le passage du soleil."
  ],
  [
    "À la maison",
    "Un pull tricoté à la main garde un peu de tendresse dans ses mailles."
  ],
  [
    "À la maison",
    "La table est petite mais chacun y trouve sa place."
  ],
  [
    "À la maison",
    "Les livres empilés près du lit promettent de beaux départs."
  ],
  [
    "À la maison",
    "Une radio oubliée transforme la vaisselle en petit concert."
  ],
  [
    "En balade",
    "Le voyage commence parfois au bout de la rue voisine."
  ],
  [
    "En balade",
    "Une enseigne ancienne raconte le métier de ceux qui vivaient ici."
  ],
  [
    "En balade",
    "Nous avons reconnu le quartier au parfum de sa boulangerie."
  ],
  [
    "En balade",
    "Les marches de pierre portent la mémoire de milliers de pas."
  ],
  [
    "En balade",
    "Le tramway traverse la ville comme une longue parenthèse."
  ],
  [
    "Bord de mer",
    "Le parasol rayé dessine une île d’ombre sur la plage."
  ],
  [
    "Bord de mer",
    "Les vagues arrivent chacune avec une nouvelle façon de dire bonjour."
  ],
  [
    "Bord de mer",
    "Un cerf volant rouge tire un petit trait de joie dans le ciel."
  ],
  [
    "Bord de mer",
    "Les bateaux se balancent doucement contre le quai endormi."
  ],
  [
    "Bord de mer",
    "Le sel sur nos lèvres prolonge la promenade au bord de l’eau."
  ],
  [
    "Sous les étoiles",
    "Un croissant de lune apparaît entre les deux cheminées."
  ],
  [
    "Sous les étoiles",
    "Le ciel a gardé ses plus belles couleurs pour la fin de la journée."
  ],
  [
    "Sous les étoiles",
    "Une luciole allume son petit phare au bord du chemin."
  ],
  [
    "Sous les étoiles",
    "Les couvertures sortent sur la terrasse pour prolonger la soirée."
  ],
  [
    "Sous les étoiles",
    "La nuit est plus douce quand une voix familière raconte une histoire."
  ],
  [
    "Citations & artistes",
    "L’art n’est que sentiment.",
    {
      "kind": "citation",
      "credit": "Auguste Rodin · L’Art",
      "detail": "Propos du sculpteur rapportés dans ses entretiens avec Paul Gsell.",
      "url": "https://www.musee-rodin.fr/musee/agenda/lart",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "De la musique avant toute chose.",
    {
      "kind": "citation",
      "credit": "Paul Verlaine · Art poétique",
      "detail": "Premier vers du poème publié dans Jadis et Naguère, en 1884.",
      "url": "https://fr.wikisource.org/wiki/Page:Verlaine_-_Jadis_et_Naguère,_Vanier,_1884.djvu/23",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Je pense, donc je suis.",
    {
      "kind": "citation",
      "credit": "René Descartes · Les Principes de la philosophie",
      "detail": "Le doute lui-même suppose une pensée : cette formule sert de point de départ à sa recherche de certitude.",
      "url": "https://fr.wikisource.org/wiki/Page:Descartes_-_Œuvres_philosophiques_(éd._Desrez),_1838.djvu/320",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Il faut imaginer Sisyphe heureux.",
    {
      "kind": "citation",
      "credit": "Albert Camus · Le Mythe de Sisyphe, 1942",
      "detail": "Conclusion de l’essai : Sisyphe devient une figure de la lucidité face à une tâche sans fin.",
      "url": "https://www.mediatheques.strasbourg.eu/doc/RADIOFRANCE/2015C12410S0244/l-espoir-fait-il-vivre-2-4-camus-il-faut-imaginer-sisyphe-heureux",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Rien ne sert de courir ; il faut partir à point.",
    {
      "kind": "citation",
      "credit": "Jean de La Fontaine · Le Lièvre et la Tortue",
      "detail": "La régularité de la tortue triomphe de l’assurance du lièvre. Orthographe modernisée.",
      "url": "https://fr.wikisource.org/wiki/Le_Lièvre_et_la_Tortue",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Elle se hâte avec lenteur.",
    {
      "kind": "citation",
      "credit": "Jean de La Fontaine · Le Lièvre et la Tortue",
      "detail": "Ce vers décrit la tortue : une alliance de mots opposés qui souligne sa progression résolue. Orthographe modernisée.",
      "url": "https://fr.wikisource.org/wiki/Le_Lièvre_et_la_Tortue",
      "date": "",
      "checked": "2026-11-08",
      "recommended": false
    }
  ],
  [
    "Le saviez-vous ?",
    "Une rotation de Vénus dure plus longtemps que son année.",
    {
      "kind": "fait",
      "credit": "NASA",
      "detail": "Rotation sidérale : environ 243 jours terrestres ; révolution autour du Soleil : environ 225. Ce n’est pas la durée entre deux levers du Soleil.",
      "url": "https://science.nasa.gov/venus/venus-facts/",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Le saviez-vous ?",
    "Vénus tourne dans le sens contraire à la plupart des planètes.",
    {
      "kind": "fait",
      "credit": "NASA",
      "detail": "Sa rotation est dite rétrograde.",
      "url": "https://science.nasa.gov/venus/venus-facts/",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Le saviez-vous ?",
    "Vénus ne possède aucune lune.",
    {
      "kind": "fait",
      "credit": "NASA",
      "detail": "La Terre a un satellite naturel ; Vénus n’en a pas.",
      "url": "https://science.nasa.gov/venus/venus-facts/",
      "date": "",
      "checked": "2026-11-08",
      "recommended": false
    }
  ],
  [
    "Le saviez-vous ?",
    "Vénus est plus chaude que Mercure.",
    {
      "kind": "fait",
      "credit": "NASA",
      "detail": "Son atmosphère dense produit un puissant effet de serre, malgré sa plus grande distance au Soleil.",
      "url": "https://science.nasa.gov/venus/venus-facts/",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Le saviez-vous ?",
    "Le Soleil est une étoile.",
    {
      "kind": "fait",
      "credit": "NASA",
      "detail": "Notre étoile est une immense sphère de gaz chauds et de plasma.",
      "url": "https://science.nasa.gov/sun/facts/",
      "date": "",
      "checked": "2026-11-08",
      "recommended": false
    }
  ],
  [
    "Le saviez-vous ?",
    "Le Soleil tire son énergie de la fusion nucléaire.",
    {
      "kind": "fait",
      "credit": "NASA",
      "detail": "Dans son cœur, la fusion transforme de l’hydrogène en hélium.",
      "url": "https://science.nasa.gov/sun/facts/",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Le saviez-vous ?",
    "Le Soleil ne possède pas de surface solide.",
    {
      "kind": "fait",
      "credit": "NASA",
      "detail": "La surface visible, appelée photosphère, n’est pas un sol sur lequel se poser.",
      "url": "https://science.nasa.gov/sun/facts/",
      "date": "",
      "checked": "2026-11-08",
      "recommended": false
    }
  ],
  [
    "Le saviez-vous ?",
    "La lumière du Soleil met environ huit minutes à nous parvenir.",
    {
      "kind": "fait",
      "credit": "NASA",
      "detail": "C’est le temps de trajet entre sa surface et la Terre, à environ 150 millions de kilomètres.",
      "url": "https://pwg.gsfc.nasa.gov/stargaze/wsun.html",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Le saviez-vous ?",
    "La pieuvre possède trois cœurs.",
    {
      "kind": "fait",
      "credit": "NOAA",
      "detail": "Deux alimentent les branchies ; le troisième fait circuler le sang vers le reste du corps.",
      "url": "https://oceanservice.noaa.gov/news/feb26/undersea-creatures-valentines-day.html",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Le saviez-vous ?",
    "Deux des cœurs de la pieuvre alimentent ses branchies.",
    {
      "kind": "fait",
      "credit": "NOAA",
      "detail": "Cette circulation permet au sang de récupérer de l’oxygène.",
      "url": "https://oceanservice.noaa.gov/news/feb26/undersea-creatures-valentines-day.html",
      "date": "",
      "checked": "2026-11-08",
      "recommended": false
    }
  ],
  [
    "Bonnes nouvelles",
    "Le Cap-Vert a été certifié exempt de paludisme.",
    {
      "kind": "nouvelle",
      "credit": "Organisation mondiale de la Santé",
      "detail": "Certification annoncée en janvier 2024. Elle concerne l’interruption de la transmission locale ; la prévention des réintroductions reste nécessaire.",
      "url": "https://www.who.int/news/item/12-01-2024-who-certifies-cabo-verde-as-malaria-free--marking-a-historic-milestone-in-the-fight-against-malaria",
      "date": "12 janvier 2024",
      "checked": "2026-11-08"
    }
  ],
  [
    "Bonnes nouvelles",
    "L’Égypte a obtenu la certification d’élimination du paludisme.",
    {
      "kind": "nouvelle",
      "credit": "Organisation mondiale de la Santé",
      "detail": "Certification obtenue en 2024. Elle ne signifie pas qu’aucun cas importé ne peut survenir.",
      "url": "https://www.who.int/teams/global-malaria-programme/elimination/countries-and-territories-certified-malaria-free-by-who",
      "date": "2024",
      "checked": "2026-11-08"
    }
  ],
  [
    "Bonnes nouvelles",
    "Le Suriname a été certifié exempt de paludisme.",
    {
      "kind": "nouvelle",
      "credit": "Organisation mondiale de la Santé",
      "detail": "En juin 2025, il devient le premier pays de la région amazonienne à recevoir cette certification.",
      "url": "https://www.who.int/news/item/30-06-2025-suriname-certified-malaria-free-by-who",
      "date": "30 juin 2025",
      "checked": "2026-11-08"
    }
  ],
  [
    "Bonnes nouvelles",
    "Les efforts de protection ont fait progresser le lynx ibérique.",
    {
      "kind": "nouvelle",
      "credit": "UICN",
      "detail": "En 2024, son classement passe de « En danger » à « Vulnérable ». Ce progrès est réel, mais l’espèce reste menacée.",
      "url": "https://iucn.org/press-release/202406/iberian-lynx-rebounding-thanks-conservation-action-iucn-red-list",
      "date": "20 juin 2024",
      "checked": "2026-11-08"
    }
  ],
  [
    "Bonnes nouvelles",
    "La couche d’ozone montre des signes de rétablissement.",
    {
      "kind": "nouvelle",
      "credit": "Programme des Nations unies pour l’environnement",
      "detail": "L’évaluation de 2023 prévoit un retour aux niveaux de 1980 vers 2040 pour la majeure partie du monde, si les politiques actuelles restent en place. Plus tard aux pôles.",
      "url": "https://www.unep.org/news-and-stories/press-release/ozone-layer-recovery-track-helping-avoid-global-warming-05degc",
      "date": "9 janvier 2023",
      "checked": "2026-11-08"
    }
  ],
  [
    "Bonnes nouvelles",
    "Les capacités électriques renouvelables ont fortement augmenté en 2024.",
    {
      "kind": "nouvelle",
      "credit": "IRENA",
      "detail": "Le rapport publié en 2025 recense 585 GW de capacité renouvelable supplémentaire en 2024. Il s’agit de puissance installée, pas de production d’électricité.",
      "url": "https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2025/Mar/IRENA_DAT_RE_Capacity_Highlights_2025.pdf",
      "date": "Rapport de mars 2025",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Je fais du sport tous les jours : je cours après mes lunettes.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Mon canapé et moi vivons une relation très stable.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "J’ai demandé du calme à mon réveil. Il a préféré sonner.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Le chocolat ne résout pas tout, mais le chou non plus.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Je range mes idées, mais elles refusent de rester dans les tiroirs.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Mon chat me laisse habiter chez lui en échange de croquettes.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Je suis très ponctuel quand il s’agit de prendre du retard.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Ma liste de choses à faire vient de demander des vacances.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Je connais un raccourci : il rallonge seulement la promenade.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Les chaussettes disparaissent pour fonder une vie indépendante.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Pourquoi mon livre de recettes grossit-il moins vite que moi ?",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Mon frigo est une bibliothèque où je relis toujours les mêmes fromages.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "J’ai une mémoire formidable, mais elle choisit ses horaires.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Le dimanche, même mes bonnes résolutions font la sieste.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Je voulais remettre les pendules à l’heure, mais j’ai oublié l’heure.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Mon cactus est le seul colocataire qui ne réclame pas le wifi.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Je prends la vie du bon côté : celui où se trouve le dessert.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Le jardinage apprend la patience, surtout quand on attend les fraises.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Le café du matin est une réunion urgente avec moi-même.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Humour & sourires",
    "Je ne perds pas mes clés, je leur organise des aventures.",
    {
      "kind": "humour",
      "credit": "Clin d’œil Clairbois",
      "detail": "Une petite blague écrite pour le jeu, sans attribution à une personnalité.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "Une pensée peut changer de direction sans perdre sa valeur.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08",
      "recommended": false
    }
  ],
  [
    "Philosophie & sérénité",
    "Faire une pause peut être une manière de mieux avancer.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "Écouter sans préparer sa réponse laisse plus de place à l’autre.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "La gratitude commence parfois par remarquer ce qui était déjà là.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "On peut prendre soin du monde à la mesure de ses gestes.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "Accepter de ne pas tout savoir ouvre la porte à la découverte.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "La douceur peut être une force qui n’élève pas la voix.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "Le silence laisse parfois entendre ce que le bruit cachait.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "La paix intérieure n’exige pas que toutes les questions soient résolues.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "Un désaccord peut devenir un chemin vers une meilleure compréhension.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "La beauté d’un instant ne dépend pas de sa durée.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "On ne choisit pas chaque vague, mais on peut apprendre à naviguer.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "Une attention sincère vaut parfois davantage qu’un long discours.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "Le présent est le seul endroit où un petit geste peut commencer.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08",
      "recommended": false
    }
  ],
  [
    "Philosophie & sérénité",
    "Le courage peut ressembler à une question posée doucement.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "Il est possible de changer d’avis sans renoncer à être soi.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "La joie se cultive aussi dans les liens que l’on entretient.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "Prendre le temps de respirer peut rendre une décision plus claire.",
    {
      "kind": "pensée",
      "credit": "Pensée originale Clairbois",
      "detail": "Une invitation à réfléchir, libre de toute attribution à un auteur ou à une tradition spirituelle.",
      "url": "",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "À vaincre sans péril, on triomphe sans gloire.",
    {
      "kind": "citation",
      "credit": "Pierre Corneille · Le Cid, acte II, scène II",
      "detail": "Le Comte répond au jeune Rodrigue qui le défie : vaincre un adversaire jugé trop faible lui apporterait peu d’honneur.",
      "url": "https://fr.wikisource.org/wiki/Le_Cid/Édition_Ginn/Acte_II",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "La valeur n’attend point le nombre des années.",
    {
      "kind": "citation",
      "credit": "Pierre Corneille · Le Cid, acte II, scène II",
      "detail": "Rodrigue défend son courage malgré sa jeunesse.",
      "url": "https://fr.wikisource.org/wiki/Le_Cid/Édition_Ginn/Acte_II",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Ce que l’on conçoit bien s’énonce clairement.",
    {
      "kind": "citation",
      "credit": "Nicolas Boileau · L’Art poétique, chant I",
      "detail": "Boileau relie la clarté de l’expression à celle de la pensée.",
      "url": "https://fr.wikisource.org/wiki/Boileau_-_Œuvres_poétiques/L’Art_poétique/Chant_I",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Vingt fois sur le métier remettez votre ouvrage.",
    {
      "kind": "citation",
      "credit": "Nicolas Boileau · L’Art poétique, chant I",
      "detail": "Le métier est ici celui du tisserand : une image du travail patient de révision.",
      "url": "https://fr.wikisource.org/wiki/Boileau_-_Œuvres_poétiques/L’Art_poétique/Chant_I",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Ajoutez quelquefois, et souvent effacez.",
    {
      "kind": "citation",
      "credit": "Nicolas Boileau · L’Art poétique, chant I",
      "detail": "Un conseil aux écrivains : améliorer un texte exige aussi de savoir retirer.",
      "url": "https://fr.wikisource.org/wiki/Boileau_-_Œuvres_poétiques/L’Art_poétique/Chant_I",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Parce que c’était lui ; parce que c’était moi.",
    {
      "kind": "citation",
      "credit": "Michel de Montaigne · Essais, I, 28, De l’amitié",
      "detail": "Montaigne évoque son amitié avec Étienne de La Boétie. Orthographe modernisée.",
      "url": "https://fr.wikisource.org/wiki/Essais/Livre_I/Chapitre_28",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Il faut cultiver notre jardin.",
    {
      "kind": "citation",
      "credit": "Voltaire · Candide, chapitre XXX",
      "detail": "Court extrait de la conclusion du conte, après les voyages et les débats de Candide.",
      "url": "https://www.gutenberg.org/files/4650/4650-h/4650-h.htm",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "On a souvent besoin d’un plus petit que soi.",
    {
      "kind": "citation",
      "credit": "Jean de La Fontaine · Le Lion et le Rat",
      "detail": "Le rat libère le lion en rongeant les mailles du filet qui le retient.",
      "url": "https://fr.wikisource.org/wiki/Fables_de_La_Fontaine_(éd._1874)/Le_Lion_et_le_Rat",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Patience et longueur de temps font plus que force ni que rage.",
    {
      "kind": "citation",
      "credit": "Jean de La Fontaine · Le Lion et le Rat",
      "detail": "Les deux derniers vers de la fable saluent la patience et l’aide du rat.",
      "url": "https://fr.wikisource.org/wiki/Fables_de_La_Fontaine_(éd._1874)/Le_Lion_et_le_Rat",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Il faut manger pour vivre, et non pas vivre pour manger.",
    {
      "kind": "citation",
      "credit": "Molière · L’Avare, acte III, scène I",
      "detail": "Valère reprend cette maxime pour flatter l’avarice d’Harpagon. Il s’agit d’une réplique de théâtre, pas d’un conseil médical.",
      "url": "https://fr.wikisource.org/wiki/Page:Molière_-_L’Avare_1669.djvu/89",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Heureux qui, comme Ulysse, a fait un beau voyage.",
    {
      "kind": "citation",
      "credit": "Joachim du Bellay · Les Regrets, sonnet XXXI",
      "detail": "Le poème associe le voyage au désir de retrouver son pays et ses proches.",
      "url": "https://fr.wikisource.org/wiki/Heureux_qui_comme_Ulysse",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Citations & artistes",
    "Le cœur a ses raisons, que la raison ne connaît point.",
    {
      "kind": "citation",
      "credit": "Blaise Pascal · Pensées, fragment 277, édition Brunschvicg",
      "detail": "Le cœur désigne ici une connaissance qui ne passe pas seulement par la démonstration ; le passage concerne aussi la foi.",
      "url": "https://fr.wikisource.org/wiki/Pensées_(Pascal,_éd._Brunschvicg)/Pensées/Section_IV",
      "date": "",
      "checked": "2026-11-08"
    }
  ],
  [
    "Philosophie & sérénité",
    "La mémoire garde parfois le ton d’une voix et oublie ce qu’elle disait.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "On peut changer d’avis sans trahir la personne qu’on était.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "Un bon conseil arrive parfois trop tôt pour être entendu.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "Quand j’écoute pour répondre, j’entends surtout mes propres idées.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "Une habitude nous fait gagner du temps, puis décide à quoi il servira.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "Le doute donne une chaise de plus à la table de la discussion.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "Il faut parfois connaître le prix d’une chose pour comprendre qu’elle ne nous convient pas.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "Une question sincère peut faire plus de place qu’une longue réponse.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "On reconnaît certaines amitiés au confort de leurs silences.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "Il est plus facile de mesurer le temps gagné que de savoir à quoi on l’a donné.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "Un souvenir change un peu chaque fois que deux personnes le racontent ensemble.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Philosophie & sérénité",
    "Je me méfie des certitudes qui m’épargnent d’écouter.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "J’ai acheté un minuteur pour gagner du temps. Je passe mes soirées à le chercher.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "Le GPS a dit de faire demi-tour. Il ignorait que ma passagère avait raison.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "Mon voisin parle à ses tomates. Elles lui répondent en rougissant.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "Ma liste de courses commence par « prendre la liste ».",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "Mon mot de passe a expiré. Lui aussi avait besoin de vacances.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "J’ai posé mes lunettes bien en vue. C’est là que je les perds le mieux.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "Le chat m’a laissé une place sur le canapé. J’ai remercié le propriétaire.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "J’ai planté du thym pour cuisiner davantage. Pour l’instant, je commande des pizzas au thym.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "Mon agenda est libre jeudi. Moi, je suis encore en train de négocier.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "J’ai enfin rangé le tiroir à câbles. Le seul qui manque est celui dont j’ai besoin.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "J’ai suivi la recette à la lettre. Mon four, lui, a improvisé.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Humour & sourires",
    "Mon parapluie connaît toutes les terrasses de la ville. Il y reste souvent.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Il a plu juste assez pour que les enfants retrouvent leur flaque.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Elle garde les recettes tachées, surtout celles dont elle connaît déjà les mesures.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Le boulanger lui tendit le pain encore tiède. Elle en oublia le froid jusqu’à la maison.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Quand le train a quitté la ville, ils ont enfin déplié la carte.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Il y avait deux places au soleil et trois chaises. On a serré les chaises.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Elle avait prévu de rentrer tôt. Quelqu’un a sorti les vieilles photos.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "La lettre sentait le tiroir où elle avait passé vingt ans.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Le premier qui a vu la mer a fait semblant de ne rien voir, pour laisser la surprise aux autres.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Il a recousu le bouton avec du fil bleu. C’était le seul fil et, finalement, le bon.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Elle a glissé un mot dans le livre avant de le rapporter à la bibliothèque.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Le café avait refroidi pendant qu’ils racontaient leur été.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Scènes de vie",
    "Ils avaient prévu le chemin du retour. Le chien avait prévu le ruisseau.",
    {
      "kind": "original",
      "credit": "Clairbois"
    }
  ],
  [
    "Devinettes",
    "Je voyage de bouche en bouche et je change à chaque escale. Qui suis-je ?",
    {
      "kind": "devinette",
      "credit": "Clairbois",
      "detail": "Une rumeur."
    }
  ],
  [
    "Devinettes",
    "Je suis plein de jours, mais je ne vieillis que d’une page à la fois. Qui suis-je ?",
    {
      "kind": "devinette",
      "credit": "Clairbois",
      "detail": "Un calendrier."
    }
  ],
  [
    "Devinettes",
    "Je reste devant vous dans la glace même quand vous reculez. Qui suis-je ?",
    {
      "kind": "devinette",
      "credit": "Clairbois",
      "detail": "Votre reflet."
    }
  ],
  [
    "Devinettes",
    "J’ai des aiguilles et je ne peux même pas recoudre ma propre housse. Qui suis-je ?",
    {
      "kind": "devinette",
      "credit": "Clairbois",
      "detail": "Une horloge."
    }
  ],
  [
    "Devinettes",
    "Je vous rends les mots que vous criez dans la montagne. Qui suis-je ?",
    {
      "kind": "devinette",
      "credit": "Clairbois",
      "detail": "Un écho. Le son revient après avoir rebondi sur une paroi."
    }
  ],
  [
    "Devinettes",
    "J’ai un dos et des feuilles, et je passe mes nuits debout sur une étagère. Qui suis-je ?",
    {
      "kind": "devinette",
      "credit": "Clairbois",
      "detail": "Un livre."
    }
  ],
  [
    "Devinettes",
    "Je fais le tour de votre jardin sans faire un pas. Qui suis-je ?",
    {
      "kind": "devinette",
      "credit": "Clairbois",
      "detail": "La clôture."
    }
  ],
  [
    "Devinettes",
    "Je peux tomber sur la tête de tout un village sans réveiller personne. Qui suis-je ?",
    {
      "kind": "devinette",
      "credit": "Clairbois",
      "detail": "La nuit."
    }
  ],
  [
    "Citations & artistes",
    "Il faut chercher seulement à penser et à parler juste.",
    {
      "kind": "citation",
      "credit": "La Bruyère · Les Caractères",
      "detail": "La phrase se poursuit par un conseil sur la tentation de vouloir imposer ses goûts aux autres.",
      "url": "https://fr.wikisource.org/wiki/Les_Caract%C3%A8res/%C3%89dition_Flammarion_1880/Des_Ouvrages_de_l%E2%80%99esprit"
    }
  ],
  [
    "Citations & artistes",
    "Tout est dit, et l’on vient trop tard.",
    {
      "kind": "citation",
      "credit": "La Bruyère · Les Caractères",
      "detail": "Ce début du chapitre « Des Ouvrages de l’esprit » joue avec l’idée que les écrivains arrivent après les anciens.",
      "url": "https://fr.wikisource.org/wiki/Les_Caract%C3%A8res/%C3%89dition_Flammarion_1880/Des_Ouvrages_de_l%E2%80%99esprit"
    }
  ],
  [
    "Citations & artistes",
    "Nous avons tous assez de force pour supporter les maux d’autrui.",
    {
      "kind": "citation",
      "credit": "La Rochefoucauld · Maximes",
      "detail": "La formule raille la facilité de se montrer stoïque lorsque la douleur est celle d’un autre.",
      "url": "https://fr.wikisource.org/wiki/Maximes_et_R%C3%A9flexions_morales/R%C3%A9flexions_morales"
    }
  ],
  [
    "Citations & artistes",
    "Nous avons plus de paresse dans l’esprit que dans le corps.",
    {
      "kind": "citation",
      "credit": "La Rochefoucauld · Maximes",
      "detail": "Une invitation à examiner les efforts que l’on évite quand il faut réfléchir.",
      "url": "https://fr.wikisource.org/wiki/Maximes_et_R%C3%A9flexions_morales/R%C3%A9flexions_morales"
    }
  ],
  [
    "Le saviez-vous ?",
    "Sur Mars, le ciel bleuit près du soleil couchant.",
    {
      "kind": "fait",
      "credit": "NASA et JPL",
      "detail": "Les poussières martiennes diffusent une partie de la lumière bleue près du disque solaire. Le reste du ciel peut rester rougeâtre.",
      "url": "https://science.nasa.gov/resource/color-variations-in-the-sky-at-sunset/"
    }
  ],
  [
    "Le saviez-vous ?",
    "La Lune prend doucement ses distances avec la Terre.",
    {
      "kind": "fait",
      "credit": "NASA et JPL",
      "detail": "Les mesures laser indiquent que sa distance moyenne augmente d’environ 3,8 centimètres par an.",
      "url": "https://www.jpl.nasa.gov/news/the-apollo-experiment-that-keeps-on-giving/"
    }
  ],
  [
    "Le saviez-vous ?",
    "Une crevette peut faire claquer une bulle avec sa pince.",
    {
      "kind": "fait",
      "credit": "NOAA Fisheries",
      "detail": "La fermeture rapide de la pince provoque une bulle de cavitation. Son effondrement produit le claquement.",
      "url": "https://www.fisheries.noaa.gov/new-england-mid-atlantic/science-data/fish-and-invertebrate-acoustics"
    }
  ],
  [
    "Bonnes nouvelles",
    "Des condors de Californie volent de nouveau près du Grand Canyon.",
    {
      "kind": "nouvelle",
      "credit": "National Park Service",
      "date": "5 novembre 2003",
      "detail": "Un jeune condor né à l’état sauvage a été observé quittant son nid au Grand Canyon. Le programme de réintroduction avait commencé dans la région en 1996. L’espèce reste menacée.",
      "url": "https://www.nps.gov/grca/learn/nature/condor-reintroduction-and-recovery.htm"
    }
  ]
];
if(typeof module!=="undefined")module.exports=LEVELS;
export default LEVELS;
