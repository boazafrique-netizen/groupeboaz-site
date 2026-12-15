/* LOGICIELS DE BOAZ ACADÉMIE — une seule liste pour tout le site.
   Pour ajouter un logiciel : copier le bloc de KiCad, changer id (sans espace ni accent) et remplir.
   Pour ajouter un ordinateur compatible : ajouter un bloc dans « ordinateurs » du logiciel.
   Vente à 3 niveaux : local (livré par BOAZ), national (partenaire qui expédie ou livre),
   international (expédié directement depuis le magasin du fournisseur). Laisser vide un niveau non disponible.
     {nom:"…", config:"…",
      local:{prix:"… FCFA", delai:"…"},
      national:{prix:"… FCFA", delai:"…"},
      international:{prix:"…", delai:"…", lien:"page du produit sur BeShop (le client paie sur BeShop, le fournisseur expédie)"}}
   Tant que la liste « ordinateurs » est vide, la page affiche « bientôt » avec un bouton WhatsApp. */
window.BOAZ_LOGICIELS=[
 {id:"kicad", nom:"KiCad", categorie:"Électronique", numero:"FASO INDUSTRIE N° 11",
  resume:"Le logiciel libre et gratuit pour dessiner le schéma puis la carte électronique, et produire les fichiers Gerber à envoyer à l'usine.",
  details:[
   "KiCad est utilisé dans le monde entier, des écoles aux grandes entreprises. Il est développé par une communauté internationale et soutenu par le CERN.",
   "Avec lui, tu dessines le schéma électrique de ton montage, tu places les composants sur une carte, tu traces les pistes de cuivre, puis tu vois ta carte en 3D avant de la fabriquer.",
   "À la fin, KiCad produit les fichiers Gerber : c'est ce que l'on envoie à une usine de circuits imprimés pour recevoir de vraies cartes."
  ],
  usages:["Dessiner un schéma électronique","Concevoir une carte (circuit imprimé)","Voir la carte en 3D","Produire les fichiers Gerber pour l'usine"],
  licence:"Logiciel libre (licence GPL) · Windows, macOS, Linux",
  liens:[["Windows","https://www.kicad.org/download/windows/"],["macOS","https://www.kicad.org/download/macos/"],["Linux","https://www.kicad.org/download/linux/"]],
  site:"https://www.kicad.org/",
  fiches:{fr:"/academie/fiches/BOAZ_Academie_Fiche_KiCad_FR.pdf",en:"/academie/fiches/BOAZ_Academie_Fiche_KiCad_EN.pdf",zh:"/academie/fiches/BOAZ_Academie_Fiche_KiCad_ZH.pdf"},
  config:["Processeur 64 bits récent (Intel Core i5 / AMD Ryzen 5 ou mieux)","8 Go de mémoire vive au minimum, 16 Go conseillés","Disque SSD de 256 Go ou plus","Écran Full HD, et une souris","Windows 10/11, macOS ou Linux"],
  ordinateurs:[
  ]}
];
