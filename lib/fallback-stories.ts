import type { StoryData } from './domain'

export const fallbackStories: StoryData[] = [
  {
    backstory: "A man walks into a bar and asks the bartender for a glass of water. The bartender pulls out a gun and points it at him. The man says 'thank you' and walks out.",
    backstory_es: "Un hombre entra a un bar y le pide al cantinero un vaso de agua. El cantinero saca un arma y le apunta. El hombre dice 'gracias' y se va.",
    solution: "The man had hiccups. He asked for water to cure them, but the bartender realized a good scare would work faster. He pulled out the gun to frighten the man, curing his hiccups. The man thanked him and left.",
    solution_es: "El hombre tenia hipo. Pidio agua para curarlo, pero el cantinero se dio cuenta de que un buen susto funcionaria mas rapido. Saco el arma para asustarlo, curandole el hipo. El hombre le agradecio y se fue.",
    difficulty: "easy",
    valid_clue_keywords: ["hiccups", "scare", "water", "cure", "fright"],
    valid_clue_keywords_es: ["hipo", "susto", "agua", "cura", "miedo"],
    image_prompt: "black and white sketch, a man at a bar counter with a startled expression, bartender holding something behind the counter, noir atmosphere, minimal lines"
  },
  {
    backstory: "A woman pushes her car to a hotel and tells the owner she's bankrupt. The owner smiles and hands her money.",
    backstory_es: "Una mujer empuja su auto hasta un hotel y le dice al dueno que esta en bancarrota. El dueno sonrie y le entrega dinero.",
    solution: "They are playing Monopoly. The woman landed on the hotel property but couldn't pay, so in the game she went bankrupt. But in the broader context of the game session, she was actually winning overall and the owner was conceding.",
    solution_es: "Estan jugando Monopoly. La mujer cayo en la propiedad del hotel pero no podia pagar, asi que en el juego quedo en bancarrota. Pero en el contexto general de la partida, ella en realidad estaba ganando y el dueno estaba concediendo.",
    difficulty: "easy",
    valid_clue_keywords: ["monopoly", "game", "board", "dice", "property"],
    valid_clue_keywords_es: ["monopoly", "juego", "tablero", "dados", "propiedad"],
    image_prompt: "black and white sketch, hands pushing a small car piece on a board game, hotel piece visible, minimal noir style"
  },
  {
    backstory: "A man is found dead in a field. Next to him is an unopened package. There are no other people or animals around for miles.",
    backstory_es: "Un hombre es encontrado muerto en un campo. Junto a el hay un paquete sin abrir. No hay otras personas ni animales en kilometros a la redonda.",
    solution: "The man was skydiving and his parachute failed to open. The unopened package is his parachute pack. He fell to his death in the empty field.",
    solution_es: "El hombre estaba haciendo paracaidismo y su paracaidas no se abrio. El paquete sin abrir es su mochila de paracaidas. Cayo a su muerte en el campo vacio.",
    difficulty: "easy",
    valid_clue_keywords: ["parachute", "skydiving", "fall", "sky", "jump"],
    valid_clue_keywords_es: ["paracaidas", "paracaidismo", "caida", "cielo", "salto"],
    image_prompt: "black and white sketch, aerial view of a lone figure in an empty field, a package beside them, dramatic perspective, noir atmosphere"
  },
  {
    backstory: "A man lives on the 30th floor of a building. Every day he takes the elevator down to go to work. When he returns, he takes the elevator to the 20th floor and walks up the remaining 10 floors. On rainy days, he takes the elevator all the way up.",
    backstory_es: "Un hombre vive en el piso 30 de un edificio. Cada dia toma el ascensor para bajar al trabajo. Cuando regresa, toma el ascensor hasta el piso 20 y sube los 10 pisos restantes caminando. En dias lluviosos, toma el ascensor hasta arriba.",
    solution: "The man is very short. He can only reach the button for the 20th floor. On rainy days, he has an umbrella which he uses to press the 30th floor button.",
    solution_es: "El hombre es muy bajo de estatura. Solo puede alcanzar el boton del piso 20. En dias lluviosos, tiene un paraguas que usa para presionar el boton del piso 30.",
    difficulty: "medium",
    valid_clue_keywords: ["short", "height", "reach", "button", "umbrella"],
    valid_clue_keywords_es: ["bajo", "altura", "alcanzar", "boton", "paraguas"],
    image_prompt: "black and white sketch, interior of an elevator with buttons, a short figure reaching up, minimal noir style"
  },
  {
    backstory: "Two sisters arrive home. They both go to the kitchen. One opens the fridge, takes out a bottle, pours a drink and gives it to the other sister. Ten minutes later, one sister is dead. The other one is fine.",
    backstory_es: "Dos hermanas llegan a casa. Ambas van a la cocina. Una abre el refrigerador, saca una botella, sirve una bebida y se la da a la otra hermana. Diez minutos despues, una hermana esta muerta. La otra esta bien.",
    solution: "The drink was poisoned with slow-acting ice cubes. The sister who drank quickly finished before the ice melted. The other sister drank slowly, and the poison dissolved from the melting ice into her drink.",
    solution_es: "La bebida fue envenenada con cubos de hielo de accion lenta. La hermana que bebio rapido termino antes de que el hielo se derritiera. La otra hermana bebio lentamente, y el veneno se disolvio del hielo derretido en su bebida.",
    difficulty: "medium",
    valid_clue_keywords: ["ice", "poison", "slow", "melt", "dissolve", "cubes"],
    valid_clue_keywords_es: ["hielo", "veneno", "lento", "derretir", "disolver", "cubos"],
    image_prompt: "black and white sketch, two glasses on a kitchen counter, ice cubes in one, shadowy atmosphere, noir style"
  },
  {
    backstory: "A man enters a lighthouse. He goes upstairs and turns off the light. The next morning, he wakes up to discover that a ship has crashed on the rocks and many people have died. He kills himself.",
    backstory_es: "Un hombre entra a un faro. Sube las escaleras y apaga la luz. A la manana siguiente, despierta y descubre que un barco choco contra las rocas y mucha gente ha muerto. Se suicida.",
    solution: "The man is the lighthouse keeper. By turning off the light, ships couldn't see the dangerous rocks. A ship crashed as a result, killing many people. Overwhelmed with guilt for his fatal mistake, he took his own life.",
    solution_es: "El hombre es el guardian del faro. Al apagar la luz, los barcos no podian ver las rocas peligrosas. Un barco choco como resultado, matando a muchas personas. Abrumado por la culpa de su error fatal, se quito la vida.",
    difficulty: "medium",
    valid_clue_keywords: ["keeper", "light", "rocks", "ship", "warning", "guilt"],
    valid_clue_keywords_es: ["guardian", "luz", "rocas", "barco", "advertencia", "culpa"],
    image_prompt: "black and white sketch, a dark lighthouse overlooking rocky shores, a shipwreck in the distance, dramatic noir composition"
  },
  {
    backstory: "Music stops. A woman dies.",
    backstory_es: "La musica se detiene. Una mujer muere.",
    solution: "The woman was a blind tightrope walker in a circus. She used music to know when to keep walking and when she reached the end. When the music stopped prematurely, she thought she had reached the platform and stepped off into the void.",
    solution_es: "La mujer era una equilibrista ciega en un circo. Usaba la musica para saber cuando seguir caminando y cuando habia llegado al final. Cuando la musica se detuvo prematuramente, penso que habia llegado a la plataforma y dio un paso al vacio.",
    difficulty: "hard",
    valid_clue_keywords: ["blind", "tightrope", "circus", "balance", "walk", "rope"],
    valid_clue_keywords_es: ["ciega", "cuerda floja", "circo", "equilibrio", "caminar", "soga"],
    image_prompt: "black and white sketch, a figure on a thin rope high above, spotlight cutting through darkness, minimal circus atmosphere"
  },
  {
    backstory: "A man is lying dead face down in the desert. He's wearing a backpack.",
    backstory_es: "Un hombre yace muerto boca abajo en el desierto. Lleva una mochila puesta.",
    solution: "The man was in a plane or hot air balloon that was losing altitude. Everyone drew lots to see who would have to jump to save the rest. The man lost and was given a backpack as a fake parachute. He jumped to his death.",
    solution_es: "El hombre estaba en un avion o globo aerostatico que perdia altitud. Todos sacaron pajitas para ver quien tendria que saltar para salvar al resto. El hombre perdio y le dieron una mochila como falso paracaidas. Salto a su muerte.",
    difficulty: "hard",
    valid_clue_keywords: ["backpack", "parachute", "plane", "jump", "lots", "balloon"],
    valid_clue_keywords_es: ["mochila", "paracaidas", "avion", "saltar", "sorteo", "globo"],
    image_prompt: "black and white sketch, a lone figure face down in vast desert sand, a backpack beside them, stark noir composition"
  },
  {
    backstory: "A cabin in the woods. Everyone inside is dead. There is no murder weapon, no signs of struggle, no poison. The door was locked from the inside.",
    backstory_es: "Una cabina en el bosque. Todos adentro estan muertos. No hay arma homicida, ni senales de lucha, ni veneno. La puerta estaba cerrada desde adentro.",
    solution: "It's an airplane cabin. The plane crashed in the woods, killing everyone on board. The cabin door was sealed as airplane cabin doors are.",
    solution_es: "Es la cabina de un avion. El avion se estrello en el bosque, matando a todos a bordo. La puerta de la cabina estaba sellada como lo estan las puertas de las cabinas de los aviones.",
    difficulty: "medium",
    valid_clue_keywords: ["airplane", "plane", "crash", "flight", "cabin"],
    valid_clue_keywords_es: ["avion", "aeronave", "accidente", "vuelo", "cabina"],
    image_prompt: "black and white sketch, wreckage in a dark forest, broken metal amongst trees, noir atmosphere"
  },
  {
    backstory: "A woman walks into a restaurant. She orders albatross soup. She takes one sip and then goes outside and ends her own life.",
    backstory_es: "Una mujer entra a un restaurante. Pide sopa de albatros. Da un sorbo y luego sale y se quita la vida.",
    solution: "Years ago, the woman was stranded on a deserted island with other survivors after a shipwreck. They were starving. Another survivor told her the meat he was cooking was albatross. Years later, tasting real albatross soup for the first time, she realized the meat she ate on the island was not albatross — it was human flesh from other deceased survivors.",
    solution_es: "Hace anos, la mujer quedo varada en una isla desierta con otros sobrevivientes despues de un naufragio. Se morian de hambre. Otro sobreviviente le dijo que la carne que cocinaba era de albatros. Anos despues, al probar sopa de albatros real por primera vez, se dio cuenta de que la carne que comio en la isla no era albatros, era carne humana de otros sobrevivientes fallecidos.",
    difficulty: "hard",
    valid_clue_keywords: ["island", "shipwreck", "stranded", "meat", "human", "survivor", "taste"],
    valid_clue_keywords_es: ["isla", "naufragio", "varado", "carne", "humano", "sobreviviente", "sabor"],
    image_prompt: "black and white sketch, a woman sitting alone at a restaurant table, a bowl of soup before her, expression of horror, noir shadows"
  },
  {
    backstory: "A man rides into town on Friday. He stays for three days, then leaves on Friday.",
    backstory_es: "Un hombre llega al pueblo cabalgando un viernes. Se queda tres dias y se va un viernes.",
    solution: "The man's horse is named Friday.",
    solution_es: "El caballo del hombre se llama Viernes.",
    difficulty: "easy",
    valid_clue_keywords: ["horse", "name", "Friday", "animal", "ride"],
    valid_clue_keywords_es: ["caballo", "nombre", "Viernes", "animal", "montar"],
    image_prompt: "black and white sketch, a man on horseback entering a small western town, dust in the air, noir western style"
  },
  {
    backstory: "A body is discovered in a park. It is dressed in swimming trunks, snorkel, and flippers. The park is miles from the nearest body of water.",
    backstory_es: "Un cuerpo es descubierto en un parque. Esta vestido con traje de bano, snorkel y aletas. El parque esta a kilometros del cuerpo de agua mas cercano.",
    solution: "A fire-fighting helicopter scooped water from a lake to fight a forest fire nearby. The swimmer was accidentally picked up with the water and dumped over the park.",
    solution_es: "Un helicoptero de bomberos recogio agua de un lago para combatir un incendio forestal cercano. El nadador fue recogido accidentalmente con el agua y arrojado sobre el parque.",
    difficulty: "hard",
    valid_clue_keywords: ["helicopter", "fire", "water", "scoop", "lake", "dump"],
    valid_clue_keywords_es: ["helicoptero", "incendio", "agua", "recoger", "lago", "arrojar"],
    image_prompt: "black and white sketch, a figure in swimming gear lying in a dry park, trees around, surreal noir atmosphere"
  },
  {
    backstory: "Five pieces of coal, a carrot, and a scarf are lying on a lawn. Nobody put them there, but there is a perfectly logical reason for their presence.",
    backstory_es: "Cinco trozos de carbon, una zanahoria y una bufanda estan en el cesped. Nadie los puso ahi, pero hay una razon perfectamente logica para su presencia.",
    solution: "They were part of a snowman that melted. The coal was for eyes and buttons, the carrot was the nose, and the scarf was around the neck.",
    solution_es: "Eran parte de un muneco de nieve que se derrritio. El carbon era para los ojos y botones, la zanahoria era la nariz, y la bufanda estaba alrededor del cuello.",
    difficulty: "easy",
    valid_clue_keywords: ["snowman", "melt", "snow", "winter", "sun"],
    valid_clue_keywords_es: ["muneco de nieve", "derretir", "nieve", "invierno", "sol"],
    image_prompt: "black and white sketch, scattered items on grass — coal pieces, a carrot, a scarf, puddle of water, minimal style"
  },
  {
    backstory: "A man walks into a room and immediately knows he's going to die. The room has no windows and only one locked door. There is nothing dangerous visible in the room.",
    backstory_es: "Un hombre entra a una habitación e inmediatamente sabe que va a morir. La habitación no tiene ventanas y solo una puerta cerrada. No hay nada peligroso visible en la habitación.",
    solution: "The man is on death row and the room is the execution chamber. He was brought in by guards and the locked door ensures he cannot escape.",
    solution_es: "El hombre esta en el corredor de la muerte y la habitación es la camara de ejecucion. Fue traido por los guardias y la puerta cerrada asegura que no pueda escapar.",
    difficulty: "medium",
    valid_clue_keywords: ["execution", "prison", "death row", "chamber", "condemned"],
    valid_clue_keywords_es: ["ejecucion", "prision", "corredor de la muerte", "camara", "condenado"],
    image_prompt: "black and white sketch, a stark empty room with a single chair, harsh overhead light, cold institutional walls, noir"
  },
  {
    backstory: "A woman hears a song on the radio. She calls the police and a man is arrested for murder.",
    backstory_es: "Una mujer escucha una cancion en la radio. Llama a la policia y un hombre es arrestado por asesinato.",
    solution: "The woman's husband had told her he was going on a fishing trip. But the song on the radio was a dedication from her husband to another woman, proving he was alive and in the city. The woman had already reported him missing. The police investigation revealed the husband had murdered the other woman's previous partner.",
    solution_es: "El esposo de la mujer le habia dicho que iba a un viaje de pesca. Pero la cancion en la radio era una dedicatoria de su esposo a otra mujer, probando que estaba vivo y en la ciudad. La mujer ya lo habia reportado como desaparecido. La investigacion policial revelo que el esposo habia asesinado a la pareja anterior de la otra mujer.",
    difficulty: "nightmare",
    valid_clue_keywords: ["radio", "dedication", "husband", "alibi", "affair", "trip"],
    valid_clue_keywords_es: ["radio", "dedicatoria", "esposo", "coartada", "aventura", "viaje"],
    image_prompt: "black and white sketch, a woman clutching a phone, radio on a table, dramatic shadows, noir mystery"
  },
  {
    backstory: "There is a dead man sitting at a desk. On the desk there are a few sealed, stamped envelopes. The man is holding a gun.",
    backstory_es: "Hay un hombre muerto sentado en un escritorio. Sobre el escritorio hay algunos sobres sellados y estampillados. El hombre sostiene un arma.",
    solution: "The man was playing Russian roulette by mail. He and others would mail each other loaded or empty chambers. When his turn came and the gun fired, he died at his desk with the other players' envelopes still sealed.",
    solution_es: "El hombre jugaba a la ruleta rusa por correo. El y otros se enviaban camaras cargadas o vacias por correo. Cuando llego su turno y el arma se disparo, murio en su escritorio con los sobres de los otros jugadores aun sellados.",
    difficulty: "nightmare",
    valid_clue_keywords: ["russian roulette", "mail", "letters", "game", "chamber", "sealed"],
    valid_clue_keywords_es: ["ruleta rusa", "correo", "cartas", "juego", "camara", "sellado"],
    image_prompt: "black and white sketch, a desk with scattered sealed envelopes, a gun, dramatic overhead light, film noir"
  },
  {
    backstory: "Two men are sitting in a room. There is nothing between them and the room is completely quiet. One man suddenly punches the other man in the face.",
    backstory_es: "Dos hombres estan sentados en una habitación. No hay nada entre ellos y la habitación esta completamente en silencio. Un hombre de repente golpea al otro en la cara.",
    solution: "They are playing chess. One man made a brilliant move that would guarantee his victory. The losing player, in a fit of frustration, punched his opponent. The 'nothing between them' is misleading — there was a chessboard.",
    solution_es: "Estan jugando ajedrez. Un hombre hizo una jugada brillante que garantizaria su victoria. El jugador perdedor, en un ataque de frustracion, golpeo a su oponente. El 'nada entre ellos' es enganoso: habia un tablero de ajedrez.",
    difficulty: "medium",
    valid_clue_keywords: ["chess", "game", "move", "frustration", "board", "competition"],
    valid_clue_keywords_es: ["ajedrez", "juego", "jugada", "frustracion", "tablero", "competencia"],
    image_prompt: "black and white sketch, two men facing each other across a chess board, one with clenched fist, dramatic shadows"
  },
  {
    backstory: "A man leaves home, turns left three times, and returns home to find two masked men waiting for him.",
    backstory_es: "Un hombre sale de casa, gira a la izquierda tres veces y regresa a casa para encontrar a dos hombres enmascarados esperandolo.",
    solution: "The man is playing baseball. He hit the ball, ran past first, second, and third base (three left turns), and returned to home plate where the catcher and umpire (two masked men) were waiting.",
    solution_es: "El hombre esta jugando beisbol. Bateo la pelota, paso por primera, segunda y tercera base (tres giros a la izquierda), y regreso al home donde el receptor y el arbitro (dos hombres enmascarados) lo esperaban.",
    difficulty: "easy",
    valid_clue_keywords: ["baseball", "bases", "home plate", "catcher", "umpire"],
    valid_clue_keywords_es: ["beisbol", "bases", "home", "receptor", "arbitro"],
    image_prompt: "black and white sketch, a baseball diamond viewed from above, a runner approaching home plate, noir sports illustration"
  },
  {
    backstory: "A woman shoots her husband. Then she holds him under water for 5 minutes. Finally, she hangs him. But 10 minutes later they go out and enjoy a nice dinner together.",
    backstory_es: "Una mujer le dispara a su esposo. Luego lo sostiene bajo el agua durante 5 minutos. Finalmente, lo cuelga. Pero 10 minutos despues salen y disfrutan de una buena cena juntos.",
    solution: "The woman is a photographer. She 'shot' her husband with a camera, 'held him under water' to develop the film in a darkroom chemical bath, and 'hung' the photo up to dry.",
    solution_es: "La mujer es fotografa. Le 'disparo' a su esposo con una camara, lo 'sostuvo bajo el agua' para revelar la pelicula en un bano quimico de cuarto oscuro, y 'colgo' la foto para secarla.",
    difficulty: "medium",
    valid_clue_keywords: ["photograph", "camera", "film", "darkroom", "develop", "picture"],
    valid_clue_keywords_es: ["fotografia", "camara", "pelicula", "cuarto oscuro", "revelar", "imagen"],
    image_prompt: "black and white sketch, a darkroom with hanging photographs, trays of developing fluid, red safe light, noir"
  },
  {
    backstory: "A windowless room contains three light switches. One of them controls a light bulb in another sealed room. You can only enter the other room once. How do you determine which switch controls the bulb?",
    backstory_es: "Una habitación sin ventanas contiene tres interruptores de luz. Uno de ellos controla una bombilla en otra habitación sellada. Solo puedes entrar a la otra habitación una vez. Como determinas cual interruptor controla la bombilla?",
    solution: "Turn switch 1 on for 10 minutes, then turn it off. Turn switch 2 on. Enter the room: if the bulb is on, it's switch 2. If off but warm, it's switch 1. If off and cold, it's switch 3.",
    solution_es: "Enciende el interruptor 1 durante 10 minutos, luego apagalo. Enciende el interruptor 2. Entra a la habitación: si la bombilla esta encendida, es el interruptor 2. Si esta apagada pero caliente, es el interruptor 1. Si esta apagada y fria, es el interruptor 3.",
    difficulty: "medium",
    valid_clue_keywords: ["heat", "warm", "temperature", "touch", "time", "feel"],
    valid_clue_keywords_es: ["calor", "tibio", "temperatura", "tocar", "tiempo", "sentir"],
    image_prompt: "black and white sketch, three light switches on a wall, a closed door in the distance, dramatic shadows, noir"
  },
]
