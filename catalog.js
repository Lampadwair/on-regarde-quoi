// id|titre|année|s = série, f = film|minutes|g = pépite, m = mini-série|genres puis thèmes|résumé
// Ne jamais changer un id : les réponses enregistrées s'y rattachent.
// S'y ajoute data/catalog.json, fabriqué chaque semaine par scripts/build-catalog.mjs.
const BASE = `office|The Office (US)|2005|s|22||comedie romance travail mocku|Le quotidien absurde d'une agence de papier, filmé comme un documentaire.
diplomate|La Diplomate|2023|s|50||pouvoir suspense romance politique|Une ambassadrice gère une crise mondiale et un mariage compliqué.
got|Game of Thrones|2011|s|57||fantastique pouvoir drame violent famille guerre|Des familles nobles se disputent un trône, sans pitié.
blacklist|Blacklist|2013|s|43||policier suspense espions complot|Un criminel recherché livre d'autres criminels au FBI.
slow|Slow Horses|2022|s|48||espions comedie suspense brit travail satire|Les ratés du MI5, menés par le pire chef de Londres.
altered|Altered Carbon|2018|s|52||sf policier action violent cyber enquete|Dans un futur où l'on change de corps, un homme enquête sur un meurtre.
downton|Downton Abbey|2010|s|50||costumes drame romance brit manoir famille|Une famille noble anglaise et ses domestiques, à l'étage et en cuisine.
gentlemen|The Gentlemen|2024|s|50||gangsters comedie suspense brit manoir famille|Un duc hérite d'un domaine et des trafiquants installés dessous.
shogun|Shōgun|2024|s|58||pouvoir costumes drame romance violent japon guerre|Un marin anglais pris dans les luttes du Japon féodal.
guinness|House of Guinness|2025|s|50||costumes pouvoir drame romance famille|Quatre héritiers et une brasserie, à Dublin en 1868.
severance|Severance|2022|s|48||sf suspense comedie etrange lent travail dystopie|Des employés ont deux mémoires : une au bureau, une dehors.
great|The Great|2020|s|50||costumes comedie pouvoir romance satire cour|L'ascension très libre et très drôle de Catherine de Russie.
chuck|Chuck|2007|s|43||espions comedie romance action travail amitie|Un vendeur d'informatique devient espion malgré lui.
omitb|Only Murders in the Building|2021|s|33||comedie suspense enquete amitie|Trois voisins enquêtent sur un meurtre dans leur immeuble.
peaky|Peaky Blinders|2013|s|58||gangsters drame pouvoir costumes violent brit famille|Une famille de gangsters à Birmingham après la guerre de 14.
bridgerton|La Chronique des Bridgerton|2020|s|60||costumes romance brit cour|Bals, rumeurs et mariages dans la haute société londonienne.
crown|The Crown|2016|s|57||costumes drame pouvoir lent brit famille politique cour|Le règne d'Elizabeth II, vu de l'intérieur du palais.
gilded|The Gilded Age|2022|s|52||costumes drame pouvoir famille manoir|Anciennes et nouvelles fortunes s'affrontent à New York en 1882.
outlander|Outlander|2014|s|58||romance costumes fantastique action temps guerre|Une infirmière de 1945 se réveille dans l'Écosse de 1743.
lupin|Lupin|2021|s|47||action suspense comedie braquage france|Un cambrioleur élégant venge son père, à Paris.
casa|La Casa de Papel|2017|s|48||action suspense romance braquage|Huit braqueurs s'enferment dans la fabrique de la monnaie.
killingeve|Killing Eve|2018|s|43||espions suspense comedie violent brit|Une agente et une tueuse s'obsèdent l'une l'autre.
smith|Mr. & Mrs. Smith|2024|s|48||espions romance action comedie couple|Deux inconnus espions doivent jouer le couple marié.
nobody|Nobody Wants This|2024|s|26||romance comedie couple|Une podcasteuse sans filtre tombe amoureuse d'un rabbin.
fleabag|Fleabag|2016|s|27||comedie drame romance brit famille|Une Londonienne dérape et nous prend à témoin.
tedlasso|Ted Lasso|2020|s|40||comedie romance brit travail amitie|Un coach américain débarque dans le foot anglais.
b99|Brooklyn Nine-Nine|2013|s|22||comedie policier romance travail amitie|Un commissariat où l'on fait surtout des blagues.
parks|Parks and Recreation|2009|s|22||comedie romance travail mocku politique|Une fonctionnaire ultra motivée dans une petite ville.
goodplace|The Good Place|2016|s|23||comedie fantastique romance amitie|Une femme arrive au paradis par erreur.
shrinking|Shrinking|2023|s|33||comedie drame travail amitie|Un psy en deuil se met à dire tout ce qu'il pense.
whitelotus|The White Lotus|2021|s|60||suspense comedie drame satire|Des riches en vacances, et un mort à la fin.
succession|Succession|2018|s|62||pouvoir drame comedie famille satire|Quatre enfants se battent pour l'empire de leur père.
bodyguard|Bodyguard|2018|s|60|m|suspense espions action brit politique|Un garde du corps protège une ministre qu'il déteste.
nightmanager|The Night Manager|2016|s|58||espions suspense romance brit|Un directeur d'hôtel infiltre un marchand d'armes.
bureau|Le Bureau des légendes|2015|s|52||espions suspense drame romance lent france travail|Un agent de la DGSE n'arrive plus à quitter sa légende.
silo|Silo|2023|s|50||sf suspense drame dystopie enquete|Dix mille personnes vivent sous terre, sans savoir pourquoi.
darkmatter|Dark Matter|2024|s|52||sf suspense romance couple|Un homme kidnappé cherche à rentrer dans sa propre vie.
dark|Dark|2017|s|55||sf suspense drame etrange temps famille|Une disparition révèle des secrets à travers le temps.
arcane|Arcane|2021|s|41||fantastique action drame animation famille|Deux sœurs dans deux villes au bord de la guerre, en animation.
hotd|House of the Dragon|2022|s|60||fantastique pouvoir drame violent famille guerre cour|Une famille royale et ses dragons se déchirent.
witcher|The Witcher|2019|s|60||fantastique action romance violent guerre|Un chasseur de monstres lié à une princesse.
goodomens|Good Omens|2019|s|52||fantastique comedie brit amitie|Un ange et un démon s'allient pour éviter la fin du monde.
wednesday|Mercredi|2022|s|50||fantastique comedie suspense enquete|Une ado lugubre enquête dans une école très spéciale.
sherlock|Sherlock|2010|s|88||policier suspense comedie brit enquete|Sherlock Holmes dans le Londres d'aujourd'hui.
badsisters|Bad Sisters|2022|s|52||comedie suspense drame famille|Quatre sœurs irlandaises et un beau-frère de trop.
couteaux|À couteaux tirés|2019|f|130||policier comedie suspense enquete manoir famille|Un détective face à une famille riche et menteuse.
budapest|The Grand Budapest Hotel|2014|f|100||comedie costumes action braquage|Un concierge de palace, un tableau volé et une fuite.
favourite|La Favorite|2018|f|119||costumes comedie pouvoir etrange brit cour satire|Deux femmes rivalisent pour les faveurs de la reine Anne.
orgueil|Orgueil et Préjugés|2005|f|127||costumes romance drame brit manoir famille|Elizabeth Bennet et M. Darcy se trompent l'un sur l'autre.
montecristo|Le Comte de Monte-Cristo|2024|f|178||costumes action drame france vengeance|Trahi et emprisonné, un homme revient se venger.
kingsman|Kingsman : Services secrets|2014|f|129||espions action comedie violent brit|Un jeune de banlieue recruté par des espions en costume.
gentf|The Gentlemen (le film)|2019|f|113||gangsters comedie action violent brit|Un baron de la drogue veut vendre. Tout le monde veut acheter.
about|Il était temps|2013|f|123||romance comedie fantastique brit temps famille|Un homme peut remonter le temps pour réussir sa vie amoureuse.
lalaland|La La Land|2016|f|128||romance drame couple|Une actrice et un pianiste tentent leur chance à Los Angeles.
inception|Inception|2010|f|148||sf action suspense braquage|Des voleurs s'introduisent dans les rêves.
dune|Dune : Première partie|2021|f|155||sf pouvoir action famille guerre|Une famille noble hérite d'une planète et d'un piège.
oss|OSS 117 : Le Caire, nid d'espions|2006|f|99||comedie espions costumes france satire|L'espion français le plus sûr de lui, et le moins compétent.
prestige|Le Prestige|2006|f|130||suspense costumes drame brit|Deux magiciens rivaux vont beaucoup trop loin.
palm|Palm Springs|2020|f|90||comedie romance sf temps couple|Deux invités coincés dans le même jour de mariage.
gamenight|Game Night|2018|f|100||comedie action suspense couple amitie|Une soirée jeux entre couples tourne au vrai kidnapping.
afterparty|The Afterparty|2022|s|35|g|comedie policier enquete amitie|Un meurtre, et chaque suspect le raconte dans un style de film différent.
counterpart|Counterpart|2017|s|55|g|espions sf suspense travail|À Berlin, un petit fonctionnaire découvre son double, espion dans un monde parallèle.
patriot|Patriot|2015|s|52|g|espions comedie etrange travail famille|Un espion déprimé sous couverture dans une entreprise de tuyauterie.
thespy|The Spy|2019|s|55|m|espions drame suspense|Dans les années 60, un employé de bureau infiltre l'élite syrienne.
londonspy|London Spy|2015|s|58|gm|espions romance drame suspense brit|Un jeune homme découvre que l'amour de sa vie était un agent secret.
dix|Dix pour cent|2015|s|52||comedie romance travail france satire|Des agents de stars jonglent entre caprices et catastrophes.
asf|Au service de la France|2015|s|26|g|comedie espions travail france satire|Les services secrets français des années 60, sûrs d'eux et dépassés.
hpi|HPI|2021|s|52||policier comedie france travail|Une femme de ménage surdouée devient consultante pour la police.
detectorists|Detectorists|2014|s|29|g|comedie lent brit amitie|Deux amis et leurs détecteurs de métaux rêvent d'un trésor.
derry|Derry Girls|2018|s|23||comedie brit amitie famille|Quatre lycéennes et un cousin anglais dans l'Irlande du Nord des années 90.
ghosts|Ghosts (UK)|2019|s|29|g|comedie fantastique brit manoir couple|Un jeune couple hérite d'un manoir, et de tous ses fantômes.
period|Another Period|2015|s|21|g|comedie costumes satire manoir famille mocku|Des héritières prêtes à tout pour être célèbres, en 1902.
dickinson|Dickinson|2019|s|30|g|costumes comedie romance famille|La jeunesse rebelle de la poétesse Emily Dickinson, avec un ton très actuel.
gjack|Gentleman Jack|2019|s|58|g|costumes romance drame brit manoir|En 1832, une propriétaire terrienne vit et aime comme elle l'entend.
harlots|Harlots|2017|s|47|g|costumes drame pouvoir brit famille|Deux maisons closes rivales dans le Londres du XVIIIe siècle.
versailles|Versailles|2015|s|52||costumes pouvoir drame romance cour|Louis XIV bâtit un palais pour mieux tenir sa noblesse.
tudors|Les Tudors|2007|s|52||costumes pouvoir romance drame cour|Henri VIII, ses épouses et ceux qui veulent son oreille.
rome|Rome|2005|s|52||pouvoir drame violent guerre politique|Deux soldats traversent la chute de la République romaine.
kingdomlast|The Last Kingdom|2015|s|56||action pouvoir drame violent guerre brit|Un Saxon élevé par les Vikings doit choisir son camp.
vikings|Vikings|2013|s|45||action pouvoir drame violent guerre famille|Un fermier scandinave part piller plus loin que tout le monde.
blacksails|Black Sails|2014|s|54|g|action pouvoir drame violent guerre|Des pirates, un galion espagnol et beaucoup de trahisons.
serpent|The Serpent Queen|2022|s|55|g|costumes pouvoir drame cour satire|Catherine de Médicis raconte comment elle a survécu à la cour.
marygeorge|Mary & George|2024|s|50|gm|costumes pouvoir drame brit cour satire|Une mère forme son fils pour séduire le roi d'Angleterre.
belgravia|Belgravia|2020|s|47|gm|costumes drame romance brit manoir famille|Un secret né la veille de Waterloo rattrape deux familles londoniennes.
imperatrice|L'Impératrice|2022|s|55||costumes romance pouvoir cour|Elisabeth, future Sissi, débarque à la cour de Vienne.
charlotte|La Reine Charlotte|2023|s|60|m|costumes romance drame brit cour|Le mariage arrangé d'une jeune reine avec un roi qui cache un secret.
northsouth|North & South|2004|s|58|gm|costumes romance drame brit|Une fille de pasteur affronte un patron de filature, dans l'Angleterre ouvrière.
wolfhall|Wolf Hall|2015|s|62|g|costumes pouvoir drame lent brit cour|Thomas Cromwell manœuvre dans l'ombre d'Henri VIII.
moscou|Un gentleman à Moscou|2024|s|48|gm|costumes drame romance|Un comte russe assigné à vie dans un hôtel de luxe.
guerrepaix|Guerre et Paix|2016|s|60|m|costumes romance drame guerre famille|Amours et destins de l'aristocratie russe face à Napoléon.
drummer|The Little Drummer Girl|2018|s|58|gm|espions romance suspense|Une actrice est recrutée pour le rôle le plus risqué de sa vie.
americans|The Americans|2013|s|47|g|espions drame suspense couple famille|Un couple de banlieue américaine, deux enfants et un employeur : le KGB.
homeland|Homeland|2011|s|50||espions suspense drame politique|Une agente de la CIA doute d'un héros de guerre de retour.
nightagent|The Night Agent|2023|s|50||espions action suspense complot politique|Un agent de permanence décroche un téléphone qui ne sonne jamais.
doves|Black Doves|2024|s|52||espions action comedie violent brit amitie|Une épouse de ministre vend des secrets, et son ami tueur la protège.
agency|The Agency|2024|s|50||espions suspense romance drame travail|Un agent de la CIA rappelé à Londres retrouve un amour interdit.
oldman|The Old Man|2022|s|55|g|espions action suspense|Un ancien de la CIA planqué depuis trente ans doit reprendre la fuite.
jackal|The Day of the Jackal|2024|s|52||espions suspense action brit|Un tueur insaisissable et l'agente qui refuse de lâcher sa trace.
utopia|Utopia (UK)|2013|s|52|g|suspense etrange violent brit complot|Des fans d'une BD culte découvrent qu'elle dit la vérité.
hustle|Hustle|2004|s|52|g|comedie braquage brit amitie|Une bande d'arnaqueurs chic ne vise que les riches malhonnêtes.
leverage|Leverage|2008|s|43|g|action comedie braquage amitie|D'anciens voleurs montent des coups pour venger les victimes.
duo|FBI : Duo très spécial|2009|s|43||policier comedie romance braquage amitie|Un faussaire charmeur aide l'agent qui l'a arrêté.
burn|Burn Notice|2007|s|43|g|espions action comedie famille|Un espion grillé se retrouve coincé à Miami, près de sa mère.
mentalist|Mentalist|2008|s|43||policier comedie romance suspense|Un ancien faux médium lit les suspects comme un livre.
castle|Castle|2009|s|43||policier comedie romance|Un romancier colle aux basques d'une enquêtrice new-yorkaise.
barry|Barry|2018|s|31||comedie gangsters drame violent|Un tueur à gages se découvre une passion pour le théâtre.
gangs|Gangs of London|2020|s|58||gangsters action pouvoir violent brit famille|La mort d'un parrain fait exploser l'équilibre de Londres.
mobland|MobLand|2025|s|50||gangsters pouvoir drame violent brit famille|Un homme de confiance éteint les incendies d'un clan londonien.
boardwalk|Boardwalk Empire|2010|s|55||gangsters costumes pouvoir drame violent politique|Atlantic City sous la Prohibition, tenue par un élu très occupé.
soprano|Les Soprano|1999|s|55||gangsters drame comedie violent famille|Un parrain du New Jersey commence une thérapie.
breaking|Breaking Bad|2008|s|47||gangsters suspense drame violent famille|Un prof de chimie malade se lance dans la drogue.
saul|Better Call Saul|2015|s|48||gangsters drame comedie lent|La lente dérive d'un avocat débrouillard.
fargo|Fargo|2014|s|53||policier suspense comedie violent|Des gens ordinaires, de la neige et de très mauvaises décisions.
ozark|Ozark|2017|s|60||gangsters suspense drame famille couple|Un comptable blanchit l'argent d'un cartel au bord d'un lac.
tulsa|Tulsa King|2022|s|42||gangsters comedie drame|Un mafieux new-yorkais recommence à zéro dans l'Oklahoma.
expanse|The Expanse|2015|s|44|g|sf pouvoir suspense politique enquete guerre|Une disparition menace la paix entre la Terre, Mars et la Ceinture.
westworld|Westworld|2016|s|60||sf suspense violent etrange cyber|Dans un parc du Far West, les robots commencent à se souvenir.
mirror|Black Mirror|2011|s|60||sf suspense satire dystopie cyber brit|Des histoires indépendantes sur la technologie qui dérape.
devs|Devs|2020|s|48|gm|sf suspense lent etrange travail|Une ingénieure enquête sur la division secrète de son employeur.
humans|Humans|2015|s|46|g|sf drame famille brit cyber|Une famille achète un robot domestique un peu trop humain.
bebop|Cowboy Bebop (anime)|1998|s|24||sf action comedie animation amitie|Des chasseurs de primes fauchés traversent le système solaire.
edgerunners|Cyberpunk : Edgerunners|2022|s|25|m|sf action romance violent animation cyber|Un gamin des rues devient mercenaire bardé d'implants.
firefly|Firefly|2002|s|44|g|sf action comedie amitie|Un équipage de contrebandiers cache deux fugitifs.
foundation|Foundation|2021|s|55||sf pouvoir drame guerre cour|Un mathématicien prédit la chute de l'Empire galactique.
andor|Andor|2022|s|45||sf espions pouvoir suspense guerre politique|Comment un voleur devient un rebelle, dans l'univers de Star Wars.
fallout|Fallout|2024|s|58||sf action comedie violent dystopie|Une jeune femme quitte son abri deux siècles après la bombe.
pluribus|Pluribus|2025|s|50||sf drame etrange comedie dystopie|Une romancière grincheuse résiste quand tout le monde devient heureux.
murderbot|Murderbot|2025|s|25|g|sf comedie action cyber travail|Un robot de sécurité libre préférerait regarder ses feuilletons.
112263|11.22.63|2016|s|52|gm|sf suspense romance temps|Un professeur remonte le temps pour sauver Kennedy.
travelers|Les Voyageurs du temps|2016|s|45|g|sf suspense drame temps|Des agents du futur habitent la vie de gens d'aujourd'hui.
poupee|Poupée russe|2019|s|27||comedie etrange drame temps|Une New-Yorkaise meurt en boucle le soir de son anniversaire.
upload|Upload|2020|s|30|g|comedie sf romance cyber satire|Un au-delà numérique payant, et une employée du service client.
maniac|Maniac|2018|s|40|gm|sf comedie drame etrange|Deux inconnus se retrouvent liés par un essai de médicament.
catastrophe|Catastrophe|2015|s|25|g|comedie romance brit couple|Une aventure d'une semaine, une grossesse, et on improvise.
starstruck|Starstruck|2021|s|22|g|comedie romance brit couple|Elle réalise au réveil que son coup d'un soir est une star de cinéma.
lovesick|Lovesick|2014|s|25|g|comedie romance brit amitie|Un éternel amoureux doit recontacter toutes ses ex.
newgirl|New Girl|2011|s|22||comedie romance amitie|Une prof fantasque emménage avec trois colocataires.
himym|How I Met Your Mother|2005|s|22||comedie romance amitie|Un père raconte, sans se presser, comment il a rencontré leur mère.
modern|Modern Family|2009|s|22||comedie famille mocku couple|Trois foyers d'une même famille face caméra.
abbott|Abbott Elementary|2021|s|22|g|comedie romance travail mocku|Des instits motivés dans une école sans moyens.
superstore|Superstore|2015|s|22|g|comedie romance travail amitie|La vie absurde des employés d'un hypermarché.
itcrowd|The IT Crowd|2006|s|25|g|comedie travail brit amitie|Le service informatique oublié au sous-sol d'une grande entreprise.
officeuk|The Office (UK)|2001|s|30||comedie travail brit mocku satire|La version d'origine, plus courte et plus grinçante.
shadows|What We Do in the Shadows|2019|s|24|g|comedie fantastique mocku satire manoir|Des vampires centenaires en colocation, filmés au quotidien.
mythic|Mythic Quest|2020|s|30|g|comedie travail amitie|L'équipe ingérable d'un jeu vidéo à succès.
schitt|Schitt's Creek|2015|s|22||comedie romance famille|Une famille ruinée s'installe dans le motel d'un village perdu.
maisel|La Fabuleuse Mme Maisel|2017|s|55||comedie costumes romance famille|Dans les années 50, une femme quittée se lance dans le stand-up.
hacks|Hacks|2021|s|32||comedie drame travail satire|Une légende de l'humour et une jeune autrice forcées de s'entendre.
bear|The Bear|2022|s|34||drame comedie travail famille|Un grand chef reprend la sandwicherie de son frère.
studio|The Studio|2025|s|35||comedie travail satire|Un patron de studio adore le cinéma et l'abîme chaque jour.
colin|Colin from Accounts|2022|s|27|g|comedie romance couple|Deux célibataires adoptent le chien qu'ils ont blessé.
extraordinary|Extraordinary|2023|s|30|g|comedie fantastique romance brit amitie|Tout le monde a un pouvoir, sauf elle.
flag|Our Flag Means Death|2022|s|31|g|comedie romance costumes amitie|Un gentilhomme plaque tout pour devenir un très mauvais pirate.
bodies|Bodies|2023|s|55|m|policier sf suspense brit temps|Le même corps apparaît à quatre époques différentes.
residence|The Residence|2025|s|55|m|comedie policier enquete manoir politique|Un meurtre à la Maison-Blanche pendant un dîner d'État.
poker|Poker Face|2023|s|50|g|comedie suspense enquete|Sur la route, une serveuse repère chaque mensonge.
magpie|Magpie Murders|2022|s|47|g|policier suspense enquete brit manoir|Une éditrice cherche le dernier chapitre d'un roman à énigme.
landscapers|Landscapers|2021|s|48|gm|drame romance etrange brit couple|Un couple anglais très doux et deux corps dans le jardin.
dame|Le Jeu de la dame|2020|s|56|m|drame costumes|Une orpheline prodige bouscule le monde des échecs.
chernobyl|Chernobyl|2019|s|65|m|drame suspense politique|La catastrophe, et ceux qui ont voulu dire la vérité.
ripley|Ripley|2024|s|55|m|suspense drame lent|Un petit escroc s'installe dans la vie d'un riche héritier.
normal|Normal People|2020|s|28|gm|romance drame lent couple|Deux Irlandais se cherchent du lycée à l'université.
unjour|Un jour|2024|s|32|m|romance drame brit couple|Deux amis retrouvés à la même date, année après année.
crash|Crash Landing on You|2019|s|80|g|romance comedie coree|Une héritière sud-coréenne atterrit par accident au Nord.
kingdom|Kingdom|2019|s|50|g|fantastique pouvoir action violent coree cour|Un prince coréen affronte un complot et des morts-vivants.
blueeye|Blue Eye Samurai|2023|s|45|g|action drame violent animation japon vengeance|Une guerrière métisse traque ceux qui ont ruiné sa vie.
warrior|Warrior|2019|s|48|g|action gangsters violent guerre|Un expert en arts martiaux dans les guerres de gangs de San Francisco.
grisha|Shadow and Bone|2021|s|50||fantastique romance action braquage guerre|Une soldate découvre un pouvoir que tout un pays attendait.
carnival|Carnival Row|2019|s|55|g|fantastique policier romance costumes enquete|Un inspecteur et une fée dans une ville au bord de l'émeute.
penny|Penny Dreadful|2014|s|52|g|fantastique costumes romance violent brit|Les monstres de la littérature se croisent dans le Londres victorien.
nevers|The Nevers|2021|s|55|g|costumes sf fantastique action brit|Des femmes du Londres victorien se découvrent des dons étranges.
loki|Loki|2021|s|48||sf comedie fantastique temps travail|Le dieu de la ruse face à la bureaucratie du temps.
borgen|Borgen|2010|s|58|g|pouvoir drame politique famille|Une femme devient Première ministre du Danemark, à la surprise générale.
cards|House of Cards|2013|s|50||pouvoir suspense drame politique couple|Un élu trahi décide de prendre tout le pouvoir.
veep|Veep|2012|s|28||comedie politique satire travail|Une vice-présidente et son équipe, champions de la gaffe.
baron|Baron noir|2016|s|52|g|pouvoir drame politique france|Un élu du Nord prépare sa revanche jusqu'à l'Élysée.
niceguys|The Nice Guys|2016|f|116|g|comedie policier action enquete amitie|Deux détectives minables sur une affaire trop grosse, en 1977.
kisskiss|Kiss Kiss Bang Bang|2005|f|103|g|comedie policier suspense enquete|Un voleur pris pour un acteur se retrouve dans un vrai crime.
snatch|Snatch|2000|f|104||gangsters comedie violent brit braquage|Un diamant, des boxeurs et beaucoup d'incompétents.
botanique|Arnaques, Crimes et Botanique|1998|f|107||gangsters comedie violent brit amitie|Quatre amis perdent une fortune aux cartes et improvisent.
rocknrolla|RocknRolla|2008|f|114|g|gangsters comedie action brit|Un tableau volé agite toute la pègre londonienne.
layer|Layer Cake|2004|f|105|g|gangsters suspense drame violent brit|Un trafiquant prudent voudrait prendre sa retraite.
bruges|Bons baisers de Bruges|2008|f|107|g|gangsters comedie drame violent amitie|Deux tueurs attendent les ordres dans une ville de carte postale.
uncle|Agents très spéciaux : Code U.N.C.L.E.|2015|f|116|g|espions comedie action romance|En 1963, un Américain et un Russe doivent faire équipe, avec style.
insider|The Insider|2025|f|94|g|espions suspense romance brit couple|Un espion doit enquêter sur sa propre femme.
taupe|La Taupe|2011|f|127||espions suspense lent brit travail|Un retraité du renseignement cherche le traître au sommet.
pont|Le Pont des espions|2015|f|142||espions drame politique|Un avocat négocie un échange d'espions à Berlin.
ocean|Ocean's Eleven|2001|f|117||action comedie braquage amitie|Onze hommes, trois casinos, une seule nuit.
baby|Baby Driver|2017|f|113||action romance braquage|Un pilote de braquages vit au rythme de ses écouteurs.
logan|Logan Lucky|2017|f|119|g|comedie action braquage famille|Deux frères malchanceux braquent un circuit automobile.
mademoiselle|Mademoiselle|2016|f|145|g|costumes romance suspense coree manoir|Une servante est envoyée pour escroquer une riche héritière.
parasite|Parasite|2019|f|132||suspense comedie drame coree satire famille|Une famille pauvre s'installe peu à peu chez une famille riche.
onion|Glass Onion|2022|f|139||comedie policier enquete satire|Un détective invité sur l'île d'un milliardaire.
theatre|Coup de théâtre|2022|f|98|g|comedie policier costumes enquete brit|Un meurtre dans les coulisses d'une pièce policière, à Londres en 1953.
gosford|Gosford Park|2001|f|137|g|costumes policier drame manoir brit satire|Maîtres et domestiques, un week-end de chasse et un mort.
staline|La Mort de Staline|2017|f|107|g|comedie pouvoir politique satire|Le dictateur meurt, ses ministres paniquent.
emma|Emma.|2020|f|124||costumes comedie romance brit manoir|Une jeune femme riche arrange les amours des autres, mal.
loveandf|Love & Friendship|2016|f|93|g|costumes comedie romance brit satire manoir|Une veuve redoutable cherche deux maris, dont un pour sa fille.
feu|Portrait de la jeune fille en feu|2019|f|122||costumes romance drame lent france|Une peintre doit faire le portrait d'une femme qui refuse de poser.
illusions|Illusions perdues|2021|f|149||costumes drame pouvoir france satire|Un jeune poète découvre la presse et le cynisme de Paris.
ridicule|Ridicule|1996|f|102|g|costumes pouvoir comedie france cour satire|À Versailles, un bon mot peut faire ou défaire une vie.
adieu|Adieu les cons|2020|f|87||comedie drame romance france|Une femme malade cherche son enfant avec l'aide d'un informaticien.
epoque|La Belle Époque|2019|f|115|g|romance comedie drame france temps couple|Un homme s'offre la reconstitution du jour où il a aimé.
cevennes|Antoinette dans les Cévennes|2020|f|97|g|comedie romance france|Une institutrice, un amant marié et surtout un âne.
contact|Premier Contact|2016|f|116||sf drame lent temps|Une linguiste apprend à parler avec des visiteurs.
machina|Ex Machina|2014|f|108||sf suspense cyber travail|Un programmeur teste une intelligence artificielle très troublante.
blade|Blade Runner 2049|2017|f|163||sf suspense lent cyber enquete dystopie|Un policier du futur déterre un secret vieux de trente ans.
edge|Edge of Tomorrow|2014|f|113||sf action guerre temps|Un soldat revit sans cesse la même bataille.
upgrade|Upgrade|2018|f|100|g|sf action violent cyber vengeance|Une puce rend un homme paralysé capable de se venger.
predest|Predestination|2014|f|97|g|sf suspense etrange temps|Un agent temporel poursuit le criminel qui lui échappe toujours.
coherence|Coherence|2013|f|89|g|sf suspense etrange couple amitie|Un dîner entre amis déraille au passage d'une comète.
her|Her|2013|f|126||sf romance drame cyber|Un homme seul tombe amoureux de son assistant vocal.
eternal|Eternal Sunshine of the Spotless Mind|2004|f|108||romance sf drame etrange couple|Deux ex se font effacer l'un l'autre de leur mémoire.
safety|Safety Not Guaranteed|2012|f|86|g|comedie romance sf temps|Une petite annonce cherche un partenaire pour voyager dans le temps.
bigsick|The Big Sick|2017|f|120|g|comedie romance drame couple famille|Il rencontre ses beaux-parents pendant qu'elle est dans le coma.
crazy|Crazy, Stupid, Love|2011|f|118||comedie romance couple|Un séducteur apprend à draguer à un homme fraîchement quitté.
rye|Rye Lane|2023|f|82|g|comedie romance brit couple|Deux cœurs brisés passent une journée à Londres.
fallguy|The Fall Guy|2024|f|126||action comedie romance couple|Un cascadeur cherche une star disparue, et à récupérer son ex.
princess|Princess Bride|1987|f|98||fantastique comedie romance action|Duels, géant, pirate et grand amour, avec beaucoup d'ironie.
stardust|Stardust, le mystère de l'étoile|2007|f|127|g|fantastique romance comedie action|Un jeune homme part chercher une étoile tombée, qui a son caractère.
ricky|À la poursuite de Ricky Baker|2016|f|101|g|comedie drame action famille|Un ado placé et un vieux grincheux en cavale dans la forêt.
gone|Gone Girl|2014|f|149||suspense policier drame couple|Une femme disparaît, et son mari a l'air bien coupable.
sauvages|Les Nouveaux Sauvages|2014|f|122|g|comedie violent satire vengeance|Six histoires de gens qui craquent pour de bon.
accuse|L'Accusé|2016|f|106|g|suspense policier enquete|Un homme d'affaires a trois heures pour expliquer un crime impossible.
menu|Le Menu|2022|f|107||suspense comedie satire etrange|Un dîner très cher, sur une île, avec un chef inquiétant.
conclave|Conclave|2024|f|120||pouvoir suspense drame politique|Des cardinaux enfermés, un vote et des secrets.`.split('\n').map(line => {
  const [id, t, y, k, m, f, g, d] = line.split('|');
  return { id, t, y, k, m: +m, gem: f.includes('g'), mini: f.includes('m'), g: g.split(' '), d };
});

const MAIN = ['comedie', 'romance', 'suspense', 'espions', 'policier', 'costumes', 'sf', 'fantastique', 'gangsters', 'pouvoir', 'drame', 'action'];
const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
// Les données viennent d'API publiques : on ne garde que des champs propres et typés
function clean(x) {
  const g = Array.isArray(x?.g) ? x.g.filter(v => typeof v === 'string' && /^[a-z]{2,14}$/.test(v)).slice(0, 7) : [];
  const p = str(x?.p, 300);
  if (!/^x-[a-z0-9-]{1,70}$/.test(x?.id) || !str(x.t, 1) || !['s', 'f'].includes(x.k) || !MAIN.includes(g[0])) return null;
  return { id: x.id, t: str(x.t, 90), y: Number.isInteger(x.y) ? x.y : 0, k: x.k, m: Math.min(400, Math.max(1, +x.m || 45)), gem: x.gem === true, mini: x.mini === true, g, d: str(x.d, 220), p: /^https:\/\//.test(p) ? p : '' };
}
let extra = [];
try {
  const r = await fetch(new URL('data/catalog.json', import.meta.url));
  if (r.ok) extra = (await r.json()).items.map(clean).filter(Boolean);
} catch {}
const ids = new Set(BASE.map(t => t.id));
export const CATALOG = BASE.concat(extra.filter(t => !ids.has(t.id) && ids.add(t.id)));
