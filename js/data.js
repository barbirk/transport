const APP_DATA={
glossary:[
{term:{fr:'Charrette',en:'Horse-drawn cart'},def:{fr:'Véhicule à roues tiré par un ou plusieurs chevaux.',en:'A wheeled vehicle pulled by one or more horses.'}},
{term:{fr:'Tramway',en:'Streetcar'},def:{fr:'Moyen de transport en commun sur rails dans les villes.',en:'Public transit vehicle running on rails through city streets.'}},
{term:{fr:'Canal de Lachine',en:'Lachine Canal'},def:{fr:'Canal important près de Montréal pour le transport de marchandises.',en:'Major canal near Montreal used for transporting goods.'}},
{term:{fr:'Fleuve Saint-Laurent',en:'St. Lawrence River'},def:{fr:'Le plus grand fleuve du Québec, voie de communication majeure.',en:'Quebec\'s largest river and a major waterway for transportation.'}},
{term:{fr:'Port de Montréal',en:'Port of Montreal'},def:{fr:'Porte d\'entrée pour les immigrants, touristes et marchandises.',en:'Gateway for immigrants, tourists, and goods entering Quebec.'}},
{term:{fr:'Chemin de fer',en:'Railway'},def:{fr:'Voie de transport constituée de rails sur lesquels circulent les trains.',en:'A transportation route made of tracks on which trains travel.'}},
{term:{fr:'Locomotive',en:'Locomotive'},def:{fr:'Machine à vapeur qui tire les wagons d\'un train.',en:'A steam-powered engine that pulls train cars.'}},
{term:{fr:'Vapeur',en:'Steam'},def:{fr:'Eau transformée en gaz utilisée pour faire fonctionner les machines.',en:'Water turned into gas, used to power machines and engines.'}},
{term:{fr:'Marchandises',en:'Goods'},def:{fr:'Produits transportés pour le commerce.',en:'Products transported for trade and commerce.'}},
{term:{fr:'Congestion',en:'Traffic congestion'},def:{fr:'Embouteillage causé par trop de véhicules.',en:'Traffic jam caused by too many vehicles on the road.'}},
{term:{fr:'Feu de circulation',en:'Traffic light'},def:{fr:'Signal lumineux pour diriger la circulation.',en:'A light signal used to direct traffic at intersections.'}},
{term:{fr:'Le Grand Tronc',en:'The Grand Trunk'},def:{fr:'Un des premiers grands chemins de fer au Canada.',en:'One of the first major railways in Canada.'}},
{term:{fr:'L\'Intercolonial',en:'The Intercolonial'},def:{fr:'Chemin de fer reliant les provinces maritimes au reste du Canada.',en:'Railway connecting the Maritime provinces to the rest of Canada.'}},
{term:{fr:'Le Transcontinental',en:'The Transcontinental'},def:{fr:'Chemin de fer traversant le Canada d\'est en ouest.',en:'Railway crossing Canada from east to west.'}},
{term:{fr:'Gaspésie',en:'Gaspé Peninsula'},def:{fr:'Région à l\'est du Québec où l\'on construisait des chemins de fer.',en:'Region in eastern Quebec where railways were being built.'}}
],
lessons:[
{id:'terrestre',title:{fr:'Le transport terrestre',en:'Land Transportation'},color:'var(--accent-orange)',icon:'🐴',
sections:[
{id:'defis',title:{fr:'Se déplacer en 1905',en:'Getting Around in 1905'},
cards:[
{type:'info',title:{fr:'Un vrai défi!',en:'A Real Challenge!'},content:{fr:"En 1905, il n'est pas toujours facile de se déplacer au Québec. Les routes sont souvent enneigées ou en mauvais état. Aussi, comme les cours d'eau sont gelés en hiver, la navigation est impossible à certains endroits.",en:"In 1905, getting around Quebec isn't always easy. Roads are often snow-covered or in poor condition. Also, since waterways freeze over in winter, navigation becomes impossible in some areas."}},
{type:'stats',title:{fr:'Les obstacles',en:'The Obstacles'},stats:[
{label:{fr:'Routes enneigées',en:'Snowy roads'},value:'❄️',icon:'🛤️'},
{label:{fr:'Mauvais état',en:'Poor conditions'},value:'🕳️',icon:'🛣️'},
{label:{fr:'Cours d\'eau gelés',en:'Frozen waterways'},value:'🧊',icon:'🌊'}
]}
]},
{id:'campagne',title:{fr:'À la campagne',en:'In the Countryside'},
cards:[
{type:'info',title:{fr:'La charrette',en:'The Horse-drawn Cart'},content:{fr:"Les gens de la campagne se déplacent surtout en charrette tirée par un ou des chevaux. Lorsqu'ils vont à la ville, ils prennent parfois le train.",en:"Country folk mostly travel by horse-drawn cart. When they head to the city, they sometimes take the train."}},
{type:'flip',front:{fr:'🐴 Chevaux effrayés!',en:'🐴 Scared Horses!'},back:{fr:"Quand les gens de la campagne se rendent en ville en charrette, leurs chevaux sont souvent effrayés par les automobiles et les tramways!",en:"When country people ride their carts into the city, their horses are often spooked by cars and streetcars!"}},
{type:'callout',emoji:'🚦',content:{fr:"Plus il y a de véhicules sur les routes, plus les risques de congestion augmentent. C'est en 1931 que le premier feu de circulation est installé à Montréal!",en:"As the number of vehicles on the road grows, so does the risk of traffic jams. The first traffic light in Montreal wasn't installed until 1931!"}}
]}
]},
{id:'ferroviaire',title:{fr:'Les chemins de fer',en:'Railways'},color:'var(--accent-red)',icon:'🚂',
sections:[
{id:'reseau',title:{fr:'Le réseau ferroviaire',en:'The Railway Network'},
cards:[
{type:'info',title:{fr:'Un réseau en expansion',en:'A Growing Network'},content:{fr:"Vers 1905, le réseau de chemin de fer est de plus en plus étendu au Québec. Il permet les déplacements entre les villes et les régions. Il favorise aussi le transport des marchandises sur de longues distances.",en:"By 1905, Quebec's railway network is expanding rapidly. It enables travel between cities and regions, and also supports the shipment of goods over long distances."}},
{type:'stats',title:{fr:'Les grandes lignes',en:'The Major Lines'},stats:[
{label:{fr:'Le Grand Tronc',en:'The Grand Trunk'},value:'🚂',icon:'🛤️'},
{label:{fr:'L\'Intercolonial',en:'The Intercolonial'},value:'🚃',icon:'🗺️'},
{label:{fr:'Le Transcontinental',en:'The Transcontinental'},value:'🚄',icon:'🌎'}
]},
{type:'callout',emoji:'❄️',content:{fr:"De plus, le train fonctionne même l'hiver! C'est un grand avantage par rapport aux routes enneigées et aux cours d'eau gelés.",en:"What's more, trains run even in winter! That's a huge advantage over snow-covered roads and frozen waterways."}}
]},
{id:'construction',title:{fr:'Construire le chemin de fer',en:'Building the Railway'},
cards:[
{type:'flip',front:{fr:'🏗️ La construction en Gaspésie',en:'🏗️ Building in Gaspésie'},back:{fr:"Vers 1900, on construit un chemin de fer en Gaspésie. C'est un travail très difficile : il faut couper à travers la forêt et les montagnes!",en:"Around 1900, a railway is being built in the Gaspé Peninsula. It's incredibly tough work — crews have to cut through forests and mountains!"}},
{type:'callout',emoji:'👷',content:{fr:"\"Je conduis des locomotives depuis plusieurs années. Parfois, l'hiver, je dois demander aux passagers de sortir du train pour nous aider à dégager la voie.\" — Un conducteur de locomotive",en:"\"I've been driving locomotives for years. Sometimes in winter, I have to ask passengers to get off the train and help us clear the tracks.\" — A locomotive driver"}}
]}
]},
{id:'maritime',title:{fr:'Le transport maritime',en:'Maritime Transportation'},color:'var(--accent-teal)',icon:'🚢',
sections:[
{id:'fleuve',title:{fr:'Le fleuve Saint-Laurent',en:'The St. Lawrence River'},
cards:[
{type:'info',title:{fr:'Une voie essentielle',en:'A Vital Waterway'},content:{fr:"Vers 1905, le fleuve Saint-Laurent est une voie de communication très importante. Le canal de Lachine est très fréquenté. C'est entre autres par ce canal que les céréales cultivées dans l'Ouest canadien arrivent dans les principaux ports du Québec.",en:"Around 1905, the St. Lawrence River is a vital transportation route. The Lachine Canal sees heavy traffic — it's one of the main routes through which grain grown in Western Canada reaches Quebec's major ports."}},
{type:'flip',front:{fr:'⚓ Le canal de Lachine',en:'⚓ The Lachine Canal'},back:{fr:"Le canal de Lachine permet aux bateaux de contourner les rapides de Lachine près de Montréal. Il est essentiel pour le commerce entre l'Ouest et l'Est du Canada!",en:"The Lachine Canal allows ships to bypass the Lachine Rapids near Montreal. It's essential for trade between Western and Eastern Canada!"}}
]},
{id:'port',title:{fr:'Le port de Montréal',en:'The Port of Montreal'},
cards:[
{type:'info',title:{fr:'La porte d\'entrée du Canada',en:'Canada\'s Gateway'},content:{fr:"Le port de Montréal est la porte d'entrée pour les immigrants, les touristes et les marchandises qui approvisionnent les usines.",en:"The Port of Montreal serves as the gateway for immigrants, tourists, and goods that supply the country's factories."}},
{type:'comparison',title:{fr:'Le port, un lieu multifonction',en:'A Multi-purpose Hub'},
item1:{title:{fr:'Commerce',en:'Trade'},content:{fr:'Marché public et échanges de marchandises.',en:'Public market and goods exchange.'},icon:'🏪'},
item2:{title:{fr:'Transport',en:'Transport'},content:{fr:'Voies ferrées pour acheminer les produits à l\'intérieur des terres.',en:'Rail lines to ship products inland.'},icon:'🛤️'}},
{type:'stats',title:{fr:'Le bateau à vapeur',en:'The Steamship'},stats:[
{label:{fr:'Énergie',en:'Power'},value:'💨',icon:'♨️'},
{label:{fr:'Cargaison',en:'Cargo'},value:'📦',icon:'🚢'},
{label:{fr:'Passagers',en:'Passengers'},value:'👥',icon:'🎫'}
]},
{type:'callout',emoji:'🌍',content:{fr:"Le port de Montréal accueille des immigrants venus de partout dans le monde! C'est souvent leur tout premier contact avec le Canada.",en:"The Port of Montreal welcomes immigrants from all over the world! It's often their very first glimpse of Canada."}}
]}
]}
],
quizzes:[
{id:'terrestre',title:{fr:'Transport terrestre',en:'Land Transportation'},color:'var(--accent-orange)',icon:'🐴',
questions:[
{q:{fr:'Pourquoi est-il difficile de se déplacer au Québec en 1905?',en:'Why is it hard to get around Quebec in 1905?'},opts:{fr:['Les voitures vont trop vite','Les routes sont enneigées et les cours d\'eau sont gelés','Il n\'y a pas de chevaux'],en:['Cars are going too fast','Roads are snowy and waterways are frozen','There are no horses']},a:1,exp:{fr:'Les routes sont en mauvais état et l\'eau gèle en hiver!',en:'Roads are in poor shape and waterways freeze in winter!'}},
{q:{fr:'Comment se déplacent les gens de la campagne?',en:'How do country people get around?'},opts:{fr:['En automobile','En charrette tirée par des chevaux','En tramway'],en:['By car','By horse-drawn cart','By streetcar']},a:1,exp:{fr:'La charrette tirée par un cheval est le moyen principal.',en:'A horse-drawn cart is the main way to travel.'}},
{q:{fr:'En quelle année le premier feu de circulation est-il installé à Montréal?',en:'In what year was Montreal\'s first traffic light installed?'},opts:{fr:['1905','1931','1950'],en:['1905','1931','1950']},a:1,exp:{fr:'Le premier feu de circulation à Montréal date de 1931!',en:'Montreal\'s first traffic light was installed in 1931!'}},
{q:{fr:'Pourquoi les chevaux ont-ils peur en ville?',en:'Why are horses afraid in the city?'},opts:{fr:['À cause des chiens','À cause des automobiles et tramways','À cause du bruit du port'],en:['Because of dogs','Because of cars and streetcars','Because of the noise from the port']},a:1,exp:{fr:'Les automobiles et les tramways effraient les chevaux!',en:'Cars and streetcars spook the horses!'}}
]},
{id:'ferroviaire',title:{fr:'Les chemins de fer',en:'Railways'},color:'var(--accent-red)',icon:'🚂',
questions:[
{q:{fr:'Que permet le réseau de chemin de fer?',en:'What does the railway network enable?'},opts:{fr:['Les déplacements entre villes et le transport de marchandises','La pêche en rivière','La construction de routes'],en:['Travel between cities and goods transport','River fishing','Road construction']},a:0,exp:{fr:'Le train permet de voyager et de transporter des marchandises sur de longues distances!',en:'Trains enable travel and goods transport over long distances!'}},
{q:{fr:'Quel est un grand avantage du train?',en:'What is a major advantage of the train?'},opts:{fr:['Il est gratuit','Il fonctionne même en hiver','Il va plus vite qu\'un avion'],en:['It\'s free','It runs even in winter','It\'s faster than a plane']},a:1,exp:{fr:'Le train fonctionne même quand les routes sont enneigées!',en:'Trains keep running even when roads are buried in snow!'}},
{q:{fr:'Où construisait-on un chemin de fer vers 1900?',en:'Where was a railway being built around 1900?'},opts:{fr:['À Montréal','En Gaspésie','À Québec'],en:['In Montreal','In Gaspésie','In Quebec City']},a:1,exp:{fr:'On construisait un chemin de fer en Gaspésie vers 1900.',en:'A railway was being built in the Gaspé Peninsula around 1900.'}},
{q:{fr:'Nomme une des grandes lignes de chemin de fer.',en:'Name one of the major railway lines.'},opts:{fr:['Le Grand Tronc','Le Canal de Lachine','Le Port de Montréal'],en:['The Grand Trunk','The Lachine Canal','The Port of Montreal']},a:0,exp:{fr:'Le Grand Tronc est un des premiers grands chemins de fer!',en:'The Grand Trunk was one of the first major railways!'}}
]},
{id:'maritime',title:{fr:'Transport maritime',en:'Maritime Transportation'},color:'var(--accent-teal)',icon:'🚢',
questions:[
{q:{fr:'Quel fleuve est une voie de communication très importante?',en:'Which river is a major transportation route?'},opts:{fr:['Le fleuve Saint-Laurent','La rivière Rouge','Le fleuve Mississippi'],en:['The St. Lawrence River','The Red River','The Mississippi River']},a:0,exp:{fr:'Le fleuve Saint-Laurent est essentiel pour le transport!',en:'The St. Lawrence River is essential for transportation!'}},
{q:{fr:'Qu\'est-ce qui passe par le canal de Lachine?',en:'What passes through the Lachine Canal?'},opts:{fr:['Des automobiles','Des céréales de l\'Ouest canadien','Des trains'],en:['Cars','Grain from Western Canada','Trains']},a:1,exp:{fr:'Les céréales de l\'Ouest arrivent par le canal de Lachine.',en:'Grain from Western Canada arrives through the Lachine Canal.'}},
{q:{fr:'Le port de Montréal est la porte d\'entrée pour…',en:'The Port of Montreal is the gateway for…'},opts:{fr:['Les ours polaires','Les immigrants, touristes et marchandises','Les avions'],en:['Polar bears','Immigrants, tourists, and goods','Airplanes']},a:1,exp:{fr:'Le port accueille les immigrants, touristes et marchandises!',en:'The port welcomes immigrants, tourists, and goods!'}},
{q:{fr:'Quel type de bateau utilise-t-on vers 1905?',en:'What type of boat is used around 1905?'},opts:{fr:['Un bateau à voile','Un bateau à vapeur','Un sous-marin'],en:['A sailboat','A steamship','A submarine']},a:1,exp:{fr:'Les bateaux à vapeur transportent marchandises et passagers!',en:'Steamships carry both goods and passengers!'}}
]},
{id:'mixte',title:{fr:'Quiz complet',en:'Comprehensive Quiz'},color:'var(--accent-purple)',icon:'🏆',
questions:[
{q:{fr:'Quel moyen de transport fonctionne même en hiver?',en:'Which mode of transport works even in winter?'},opts:{fr:['Le bateau','Le train','La charrette sur l\'eau'],en:['Boats','Trains','Carts on water']},a:1,exp:{fr:'Le train est le seul qui fonctionne même quand tout est gelé!',en:'Trains are the only ones that keep running when everything is frozen!'}},
{q:{fr:'Que transporte-t-on par le canal de Lachine?',en:'What is transported through the Lachine Canal?'},opts:{fr:['Des passagers seulement','Des céréales de l\'Ouest canadien','Des automobiles'],en:['Only passengers','Grain from Western Canada','Cars']},a:1,exp:{fr:'Les céréales de l\'Ouest passent par le canal de Lachine.',en:'Western Canadian grain passes through the Lachine Canal.'}},
{q:{fr:'Pourquoi y a-t-il de la congestion sur les routes?',en:'Why is there traffic congestion on the roads?'},opts:{fr:['Trop de piétons','Trop de véhicules différents','Les routes sont trop larges'],en:['Too many pedestrians','Too many different vehicles','The roads are too wide']},a:1,exp:{fr:'Le mélange de charrettes, automobiles et tramways cause la congestion!',en:'The mix of carts, cars, and streetcars causes traffic jams!'}}
]}
],
games:[
{id:'match-transport',type:'match',icon:'🔗',title:{fr:'🔗 Associe les transports',en:'🔗 Match the Transports'},color:'var(--accent-teal)',xp:20,
pairs:[
{term:{fr:'Charrette',en:'Horse-drawn cart'},def:{fr:'Transport à la campagne',en:'Country travel'}},
{term:{fr:'Train',en:'Train'},def:{fr:'Fonctionne même en hiver',en:'Runs even in winter'}},
{term:{fr:'Bateau à vapeur',en:'Steamship'},def:{fr:'Transporte marchandises et passagers sur le fleuve',en:'Carries goods and passengers on the river'}},
{term:{fr:'Tramway',en:'Streetcar'},def:{fr:'Transport en commun en ville sur rails',en:'Public transit on city rails'}},
{term:{fr:'Canal de Lachine',en:'Lachine Canal'},def:{fr:'Voie navigable pour les céréales de l\'Ouest',en:'Waterway for Western grain'}}
]},
{id:'timeline-transport',type:'timeline',icon:'⏰',title:{fr:'⏰ Ligne du temps',en:'⏰ Timeline'},color:'var(--accent-purple)',xp:25,
events:[
{id:1,year:1856,label:{fr:'Ouverture du Grand Tronc',en:'Grand Trunk Railway opens'}},
{id:2,year:1876,label:{fr:'L\'Intercolonial relie les provinces',en:'The Intercolonial links the provinces'}},
{id:3,year:1900,label:{fr:'Construction du chemin de fer en Gaspésie',en:'Railway construction in Gaspésie'}},
{id:4,year:1905,label:{fr:'Le port de Montréal en pleine croissance',en:'Port of Montreal is booming'}},
{id:5,year:1931,label:{fr:'Premier feu de circulation à Montréal',en:'First traffic light in Montreal'}}
]},
{id:'scramble-transport',type:'scramble',icon:'🔤',title:{fr:'🔤 Mots mélangés',en:'🔤 Word Scramble'},color:'var(--accent-orange)',xp:15,
words:[
{word:'CHARRETTE',hint:{fr:'Véhicule tiré par des chevaux',en:'Vehicle pulled by horses'}},
{word:'LOCOMOTIVE',hint:{fr:'Machine à vapeur qui tire le train',en:'Steam engine that pulls the train'}},
{word:'VAPEUR',hint:{fr:'Énergie qui fait avancer les bateaux',en:'Energy that powers the ships'}},
{word:'LACHINE',hint:{fr:'Nom du célèbre canal près de Montréal',en:'Name of the famous canal near Montreal'}},
{word:'TRAMWAY',hint:{fr:'Transport en commun sur rails en ville',en:'Public transit on rails in the city'}}
]},
{id:'sort-transport',type:'sort',icon:'📦',title:{fr:'📦 Trie les transports',en:'📦 Sort the Transports'},color:'var(--accent-red)',xp:20,
categories:[
{id:'terre',label:{fr:'Transport terrestre',en:'Land Transport'},icon:'🐴'},
{id:'eau',label:{fr:'Transport maritime',en:'Maritime Transport'},icon:'🚢'},
{id:'rail',label:{fr:'Chemin de fer',en:'Railway'},icon:'🚂'}
],
items:[
{label:{fr:'Charrette à cheval',en:'Horse-drawn cart'},category:'terre',icon:'🐴'},
{label:{fr:'Automobile',en:'Car'},category:'terre',icon:'🚗'},
{label:{fr:'Bateau à vapeur',en:'Steamship'},category:'eau',icon:'🚢'},
{label:{fr:'Canal de Lachine',en:'Lachine Canal'},category:'eau',icon:'⚓'},
{label:{fr:'Le Grand Tronc',en:'Grand Trunk'},category:'rail',icon:'🛤️'},
{label:{fr:'Locomotive',en:'Locomotive'},category:'rail',icon:'🚂'}
]},
{id:'fillin-transport',type:'fillin',icon:'✏️',title:{fr:'✏️ Complète la phrase',en:'✏️ Fill in the Blank'},color:'var(--accent-purple)',xp:25,
questions:[
{sentence:{fr:'Les gens de la campagne se déplacent en ___ tirée par des chevaux.',en:'Country people travel by horse-drawn ___.'},choices:{fr:['charrette','locomotive','tramway'],en:['cart','locomotive','streetcar']},answer:{fr:'charrette',en:'cart'},explanation:{fr:'La charrette est le moyen de transport principal à la campagne.',en:'The horse-drawn cart is the main way to travel in the countryside.'}},
{sentence:{fr:'Le ___ fonctionne même en hiver, contrairement aux bateaux.',en:'The ___ runs even in winter, unlike boats.'},choices:{fr:['bateau','train','cheval'],en:['boat','train','horse']},answer:{fr:'train',en:'train'},explanation:{fr:'Le train est fiable même quand tout est gelé!',en:'The train is reliable even when everything is frozen!'}},
{sentence:{fr:'Le port de Montréal accueille des ___, des touristes et des marchandises.',en:'The Port of Montreal welcomes ___, tourists, and goods.'},choices:{fr:['immigrants','animaux','soldats'],en:['immigrants','animals','soldiers']},answer:{fr:'immigrants',en:'immigrants'},explanation:{fr:'Le port est la porte d\'entrée du Canada pour les immigrants!',en:'The port is Canada\'s gateway for immigrants!'}},
{sentence:{fr:'Les céréales de l\'Ouest arrivent par le canal de ___.',en:'Grain from the West arrives through the ___ Canal.'},choices:{fr:['Lachine','Rideau','Beauharnois'],en:['Lachine','Rideau','Beauharnois']},answer:{fr:'Lachine',en:'Lachine'},explanation:{fr:'Le canal de Lachine est la voie principale pour les céréales!',en:'The Lachine Canal is the main route for grain!'}}
]},
{id:'truefalse-transport',type:'truefalse',icon:'✅',title:{fr:'✅ Vrai ou Faux',en:'✅ True or False'},color:'var(--accent-teal)',xp:20,
statements:[
{text:{fr:'En 1905, les routes du Québec sont toujours en bon état.',en:'In 1905, Quebec\'s roads are always in good condition.'},answer:false,explanation:{fr:'Les routes sont souvent enneigées ou en mauvais état!',en:'Roads are often snowy or in poor condition!'}},
{text:{fr:'Le train fonctionne même en hiver.',en:'Trains run even in winter.'},answer:true,explanation:{fr:'Oui! C\'est un grand avantage du train.',en:'Yes! That\'s a major advantage of the train.'}},
{text:{fr:'Le premier feu de circulation à Montréal date de 1905.',en:'Montreal\'s first traffic light was installed in 1905.'},answer:false,explanation:{fr:'Non, c\'est en 1931 que le premier feu a été installé!',en:'Nope — it wasn\'t installed until 1931!'}},
{text:{fr:'Le port de Montréal accueille des immigrants.',en:'The Port of Montreal welcomes immigrants.'},answer:true,explanation:{fr:'Oui! C\'est la porte d\'entrée du Canada.',en:'Yes! It\'s Canada\'s main gateway.'}},
{text:{fr:'Les chevaux n\'ont pas peur des automobiles.',en:'Horses aren\'t afraid of cars.'},answer:false,explanation:{fr:'Les chevaux sont souvent effrayés par les autos et tramways!',en:'Horses are often spooked by cars and streetcars!'}},
{text:{fr:'Le canal de Lachine transporte des céréales de l\'Ouest.',en:'The Lachine Canal transports grain from the West.'},answer:true,explanation:{fr:'Les céréales de l\'Ouest passent par ce canal.',en:'Western grain passes through this canal.'}}
]}
]};
