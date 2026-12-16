# Racines

> Des capteurs plantés dans le sol d'une serre mesurent ce que vivent les racines, et l'arrosage se déclenche au bon moment, sans gaspiller.

**Étude de concept** en objets connectés, conçue et prototypée par Mohamed Jirari, étudiant en réseaux et télécoms.

**[Voir la page et essayer la démo](https://mohjir25.github.io/racines/)**

![Aperçu de la page Racines](docs/apercu.png)

## Le problème

Dans une serre, on arrose souvent à heure fixe ou « au toucher ». Trop d'eau gaspille, pas assez abîme la récolte : sans mesure, on décide à l'aveugle.

- **La surface ment.** Le sol peut être humide dessus et sec à 15 cm, là où sont les racines.
- **Ni prise ni Wi-Fi.** Une serre n'a pas toujours d'électricité ni de réseau partout.
- **Trop de chiffres.** Le serriste veut une tendance, pas un tableau de mesures.

## L'idée

Mesurer l'humidité là où sont les racines, l'envoyer par radio longue portée, et n'arroser que lorsque le sol en a vraiment besoin.

## Comment ça marcherait

Chaque capteur dort presque tout le temps. Il se réveille, mesure, envoie un message de quelques octets et se rendort. C'est ce qui lui permet de tenir des mois sur une pile.

1. **Mesurer.** Toutes les 15 minutes, la sonde mesure l'humidité du sol à hauteur des racines, et la température.
2. **Envoyer.** Le relevé part par radio longue portée (LoRa) jusqu'à une passerelle, même à travers les rangs de plantes.
3. **Décider.** Le serveur regarde le niveau et la tendance : si le sol passe sous le seuil, il programme un arrosage.
4. **Arroser.** La vanne de la zone concernée s'ouvre le temps nécessaire, et seulement elle.

- **Dormir pour durer.** Un capteur qui dort 99 % du temps peut tenir des mois sur une pile. La fréquence des mesures est un compromis entre précision et autonomie.
- **La radio longue portée.** LoRa porte loin avec très peu d'énergie, au prix d'un débit minuscule : parfait pour quelques chiffres toutes les 15 minutes.
- **Le serveur sur place.** Les décisions d'arrosage ne dépendent pas d'Internet : si la connexion tombe, la serre continue d'être arrosée.

## La démo

Une journée de serre en accéléré : la sonde mesure toutes les 30 minutes, et le goutte-à-goutte démarre sous le seuil que vous choisissez.

![Démonstration interactive de Racines](docs/demo.png)

*Simulation : les valeurs sont calculées, pas mesurées.*

## Mon travail

J'ai dimensionné la chaîne complète : le capteur, le cycle d'énergie, la liaison radio, le format des messages et la règle d'arrosage.

### 1. Choisir le capteur

Sonde capacitive plutôt que résistive, qui s'oxyde dans un sol humide. Lue par le convertisseur analogique-numérique de l'ESP32, calibrée entre sol sec et sol saturé.

### 2. Faire le bilan d'énergie

Cycle de 15 minutes : réveil, mesure en quelques dizaines de millisecondes, émission, puis sommeil profond autour de 10 µA. C'est le sommeil qui fait tenir la pile des mois.

### 3. Régler la radio

LoRa en 868 MHz. Un facteur d'étalement plus élevé porte plus loin mais allonge le temps d'émission et la consommation, sous un rapport cyclique limité à 1 % en Europe.

### 4. Compacter le message

Quelques octets seulement (humidité, température, tension de pile, compteur), loin des 51 octets autorisés aux débits LoRa les plus lents.

### 5. Piloter l'arrosage

Seuil avec hystérésis côté serveur : l'électrovanne s'ouvre sous le seuil et ne se referme qu'au-dessus d'une marge, ce qui évite les cycles courts qui l'usent.

## Compétences mobilisées

| Réseaux et télécoms | Développement | Conception |
|---|---|---|
| LoRa 868 MHz | ESP32 (ADC, sommeil profond) | Seuils et hystérésis |
| Facteur d'étalement | JavaScript | Tendances plutôt que chiffres |
| Rapport cyclique | SVG |  |
| Bilan de liaison | Simulation |  |
| Basse consommation |  |  |

## Décisions de conception

| Décision | Pourquoi | Option écartée |
|---|---|---|
| **La pile avant tout** | Chaque milliseconde éveillée compte : mesure rapide, message court, sommeil profond. | Un envoi des mesures en continu. |
| **LoRa plutôt que Wi-Fi** | Le Wi-Fi porte mal dans une serre et vide une pile en quelques jours. | Le Wi-Fi, plus simple à programmer. |
| **Des tendances, pas des chiffres** | « Le sol sèche plus vite depuis jeudi » aide à décider ; « 31,7 % » non. | Un tableau de relevés bruts. |
| **La main reste au serriste** | Un mode manuel et un bouton « arroser maintenant » sont toujours là : l'automatisme ne doit jamais bloquer. | Un arrosage entièrement automatique, sans reprise en main. |

## Ce que j'en retiens

- Mesurer la consommation d'un objet connecté et la réduire.
- Les compromis de la radio longue portée : portée, débit, énergie.
- Présenter des données pour qu'elles aident à décider.

> Je raisonne en contraintes réelles (portée, énergie, débit) et je fais des compromis assumés plutôt que des promesses.

### Prochaines étapes

- **La portée réelle** : Tester la radio dans une serre pleine de plantes.
- **Comparer les sondes** : Suivre plusieurs capteurs d'humidité dans le temps.
- **La météo** : Ajouter la prévision locale pour anticiper.

## Contenu du dépôt

```
index.html          la page de présentation
assets/demo.js      la démonstration interactive (JavaScript natif, sans bibliothèque)
assets/*.css        les styles
assets/effets.js    les animations de la page (désactivées si « réduire les animations » est actif)
assets/gadgets.js   la palette de commandes (Ctrl K) et le thème jour ou nuit
docs/               les captures de ce README
```

Aucune dépendance, aucun outil de build, aucune ressource externe : la page fonctionne hors ligne. Pour la lancer en local, ouvrez `index.html` dans un navigateur, ou servez le dossier :

```
npx serve .
```

## Les autres études

- [Quai](https://github.com/mohjir25/quai)
- [Sentinelle](https://github.com/mohjir25/sentinelle)
- [Scellé](https://github.com/mohjir25/scelle)
