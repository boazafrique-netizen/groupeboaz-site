/* FASO INDUSTRIE — liste des séries et des épisodes.
   Publier un épisode : coller l'identifiant YouTube dans "yt".
   Exemple : https://youtu.be/AbC123xyz  ->  yt: "AbC123xyz"
   Nouvelle série : copier un bloc { titre:..., episodes:[...] } et le remplir. */
/* Liens d'abonnement : remplir quand ils existent (laisser "" sinon, le bouton reste caché). */
var ABONNEMENT = {
  youtube: "",          /* ex. https://www.youtube.com/@ifocus?sub_confirmation=1 */
  telegram: "",         /* ex. https://t.me/fasoindustrie */
  whatsappChaine: ""    /* ex. https://whatsapp.com/channel/XXXX */
};
var SERIES = [
  {
    titre: "Série 1 · De la matière première au poste radio",
    resume: "15 numéros, une pièce par numéro : nous démontons un poste radio et remontons chaque composant jusqu'à la mine.",
    episodes: [
      {n:"Spécial 01", t:"Qui fabrique nos machines ?", d:"Le Burkina a rapatrié ses données dans ses data centers. Mais qui fabrique les machines ? L'introduction de la série.", yt:"fcvvrqfSjDQ"},
      {n:"N° 01", t:"La résistance", d:"Une pièce minuscule qui n'a rien de simple.", yt:"rXOVw4EOd2Q"},
      {n:"N° 02", t:"Le condensateur céramique", d:"Des centaines de couches cuites à plus de 1 000 °C, et lire « 104 » comme un technicien.", yt:"Plx0NtlhzHA"},
      {n:"N° 03", t:"Le condensateur électrolytique", d:"Le réservoir d'énergie du poste radio.", yt:"5KO8QjAwrTY"},
      {n:"N° 04", t:"Le condensateur variable", d:"La pièce qui permet de choisir sa station.", yt:"6cyjnTvSkgQ"},
      {n:"N° 05", t:"La bobine, le cuivre qui chante", d:"Comment une bobine stocke l'énergie, et le voyage du cuivre de la mine au fil émaillé.", yt:"twk0JnNhOaE"},
      {n:"N° 06", t:"La ferrite, la pierre qui attrape les ondes", d:"Une céramique cuite à plus de 1 000 °C qui capte les stations AM : ses matières, ses 7 étapes de fabrication, et ce que le Burkina peut faire.", yt:"HcC1SbQkx4Q"}, {n:"N° 07", t:"La céramique qui vibre", d:"Le filtre céramique du poste radio : la piézoélectricité, la « cloche électrique » qui trie les stations, et le voyage du plomb, du zirconium et du titane jusqu'à l'usine.", yt:"uqTEKXXNKUc"}, {n:"N° 08", t:"Du sable au silicium", d:"Du quartz à la plaquette polie comme un miroir : pourquoi le silicium est le roi des semi-conducteurs, et ce que le Burkina peut déjà faire.", yt:"G6XEPwv50f4"},
      {n:"Spécial", t:"Les matières premières de l'Afrique produisent des richesses ailleurs", d:"Numéro spécial de sensibilisation sur l'industrialisation de l'Afrique, entre le N° 08 et le N° 09.", yt:"rgVUdCIKUzI"},
      {n:"N° 09", t:"Le transistor, interrupteur invisible", d:"Le fil d'or plus fin qu'un cheveu, la salle blanche, l'assemblage et les tests : comment on fabrique l'objet le plus produit de l'histoire.", yt:"1PifkMRaJ9w"}, {n:"N° 10", t:"La radio dans une puce", d:"Comment toute une radio tient dans une puce plus petite qu'un ongle : de la conception sur ordinateur à la fonderie, et pourquoi la conception est déjà à notre portée.", yt:"gKUCkGiLhlw"}, {n:"N° 11", t:"La carte verte", d:"Il a eu l'idée d'imprimer les fils d'une radio et n'en a jamais fait fortune : Paul Eisler, inventeur du circuit imprimé. Le casse-tête des trois maisons, les matières de la carte, l'usine en trois actes, et ce qui est déjà à notre portée, de KiCad aux fab labs comme Ouagalab.", yt:"cOMD6XHni2A"},
      {n:"N° 12", t:"L'étain qui relie tout", d:"Le jeu des trois soudures, de la cassitérite lavée comme l'or jusqu'à l'étain, l'alliage qui fond plus bas que ses ingrédients, la résine de pin qui nettoie le métal et la vague de métal liquide qui fait des centaines de soudures en quelques secondes.", yt:"b994SH34W3E"}, {n:"N° 13", t:"Faire vibrer l'air", d:"Le haut-parleur : l'aimant, la bobine et la membrane qui transforment le courant en son, comment on le fabrique, et pourquoi il devient un micro quand on parle devant.", yt:"YmRE8G1hl-w"}, {n:"N° 14", t:"Les pièces qu'on oublie", d:"Le potentiomètre et sa courbe logarithmique, l'antenne de 75 cm, les contacts de pile, les ressorts et les vis : la presse à outil à suivre, la machine à ressorts, le roulage des vis, et ce que nos forgerons et réparateurs peuvent fabriquer.", yt:"U2IV5BQSiYU"},
      {n:"N° 15", t:"Du pétrole au boîtier", d:"Le boîtier en plastique : du pétrole raffiné au naphta, le vapocraquage, les granulés, le moule d'acier creusé par électroérosion, l'injection, les secrets du mouleur (épaisseur, dépouille, anti-UV) et ce que nous pouvons faire chez nous avec le recyclage.", yt:"JSMZWhOzwoI"}
    ]
  },
  {
    titre: "Machines & énergie · hors-série",
    horsSerie: true,
    resume: "Le fonctionnement détaillé de machines industrielles et d'équipements, en 3D.",
    episodes: [
      {n:"Vidéo 01", t:"Le fonctionnement de la presse à pavés", d:"Une machine de chez nous expliquée pas à pas, en 3D.", yt:""},
      {n:"Vidéo 02", t:"Comment fonctionne un panneau solaire", d:"De la lumière au courant : chaque partie expliquée et schématisée.", yt:""}
    ]
  },
  {
    titre: "Prochaines séries",
    resume: "D'autres secteurs, d'autres usines, d'autres secrets. Les prochaines séries apparaîtront ici.",
    episodes: [ {n:"Bientôt", t:"Nouvelle série en préparation", d:"", yt:""} ]
  }
];
