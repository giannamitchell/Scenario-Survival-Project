// Each scenario is a branching tree. Each node has a question, two choices,
// and each choice leads to the next node id (or "end"). 
// Points vary: better survival choices get more points.
// Some paths lead to death (survived: false).

const scenarios = {
  forest: {
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=80",
    nodes: {
      start: {
        question: {
          en: "You wake up alone in a dense, dark forest. The sun is setting fast. What do you do first?",
          es: "Despiertas solo en un bosque denso y oscuro. El sol se pone rápido. ¿Qué haces primero?"
        },
        choices: [
          {
            text: { en: "Search for a water source", es: "Buscar una fuente de agua" },
            points: 200,
            next: "water"
          },
          {
            text: { en: "Climb a tree to scout the area", es: "Trepar un árbol para explorar el área" },
            points: 150,
            next: "scout"
          }
        ]
      },
      water: {
        question: {
          en: "You find a small stream. You hear rustling in the bushes nearby. What do you do?",
          es: "Encuentras un arroyo pequeño. Escuchas ruidos en los arbustos cercanos. ¿Qué haces?"
        },
        choices: [
          {
            text: { en: "Hide behind a rock and wait", es: "Esconderte detrás de una roca y esperar" },
            points: 200,
            next: "hide_rock"
          },
          {
            text: { en: "Investigate the noise", es: "Investigar el ruido" },
            points: 100,
            next: "investigate"
          }
        ]
      },
      scout: {
        question: {
          en: "From the treetop you spot a cabin in the distance and wolf tracks below. What next?",
          es: "Desde la copa del árbol ves una cabaña a lo lejos y huellas de lobo abajo. ¿Qué haces?"
        },
        choices: [
          {
            text: { en: "Head toward the cabin carefully", es: "Ir hacia la cabaña con cuidado" },
            points: 200,
            next: "cabin"
          },
          {
            text: { en: "Stay in the tree overnight", es: "Quedarte en el árbol toda la noche" },
            points: 100,
            next: "tree_night"
          }
        ]
      },
      hide_rock: {
        question: {
          en: "A deer emerges from the bushes. You're safe. Night is falling — you need shelter. What do you do?",
          es: "Un ciervo sale de los arbustos. Estás a salvo. Cae la noche — necesitas refugio. ¿Qué haces?"
        },
        choices: [
          {
            text: { en: "Build a lean-to shelter from branches", es: "Construir un refugio con ramas" },
            points: 200,
            next: "shelter_built"
          },
          {
            text: { en: "Keep walking in the dark to find help", es: "Seguir caminando en la oscuridad para buscar ayuda" },
            points: 50,
            next: "dark_walk"
          }
        ]
      },
      investigate: {
        question: {
          en: "It's a wild boar! It charges at you. Quick — what do you do?",
          es: "¡Es un jabalí salvaje! Te embiste. Rápido — ¿qué haces?"
        },
        choices: [
          {
            text: { en: "Dodge and climb the nearest tree", es: "Esquivar y trepar al árbol más cercano" },
            points: 150,
            next: "escape_boar"
          },
          {
            text: { en: "Try to scare it off by yelling", es: "Intentar asustarlo gritando" },
            points: 0,
            next: "boar_death"
          }
        ]
      },
      cabin: {
        question: {
          en: "The cabin is abandoned but has supplies: matches, a knife, and canned food. Wolves howl outside. What do you do?",
          es: "La cabaña está abandonada pero tiene suministros: fósforos, un cuchillo y comida enlatada. Los lobos aúllan afuera. ¿Qué haces?"
        },
        choices: [
          {
            text: { en: "Barricade the door and start a fire", es: "Bloquear la puerta y encender un fuego" },
            points: 200,
            next: "cabin_safe"
          },
          {
            text: { en: "Grab supplies and keep moving", es: "Tomar suministros y seguir moviéndote" },
            points: 100,
            next: "wolves_encounter"
          }
        ]
      },
      tree_night: {
        question: {
          en: "You survive the night but you're freezing and exhausted. At dawn you see smoke from a campfire. What do you do?",
          es: "Sobrevives la noche pero estás helado y agotado. Al amanecer ves humo de una fogata. ¿Qué haces?"
        },
        choices: [
          {
            text: { en: "Head toward the smoke cautiously", es: "Ir hacia el humo con precaución" },
            points: 200,
            next: "rescue_end"
          },
          {
            text: { en: "Go the opposite direction into unknown territory", es: "Ir en dirección opuesta hacia territorio desconocido" },
            points: 50,
            next: "lost_end"
          }
        ]
      },
      shelter_built: {
        question: {
          en: "Your shelter holds through the night. At dawn you hear a helicopter in the distance. What do you do?",
          es: "Tu refugio resiste toda la noche. Al amanecer escuchas un helicóptero a lo lejos. ¿Qué haces?"
        },
        choices: [
          {
            text: { en: "Start a signal fire immediately", es: "Encender una fogata de señal inmediatamente" },
            points: 200,
            next: "rescue_end"
          },
          {
            text: { en: "Stay hidden in your shelter", es: "Quedarte escondido en tu refugio" },
            points: 50,
            next: "lost_end"
          }
        ]
      },
      dark_walk: {
        question: { en: "You trip and fall down a ravine, injuring your leg badly.", es: "Tropiezas y caes por un barranco, lastimándote gravemente la pierna." },
        choices: [
          { text: { en: "Crawl to safety and bandage the wound", es: "Arrastrarte a un lugar seguro y vendarte la herida" }, points: 100, next: "lost_end" },
          { text: { en: "Call for help and wait", es: "Pedir ayuda y esperar" }, points: 0, next: "death_exposure" }
        ]
      },
      escape_boar: {
        question: { en: "You escaped the boar! But night has fallen completely. You need to make a decision fast.", es: "¡Escapaste del jabalí! Pero la noche ha caído completamente. Necesitas tomar una decisión rápido." },
        choices: [
          { text: { en: "Find a cave to shelter in", es: "Buscar una cueva para refugiarte" }, points: 150, next: "rescue_end" },
          { text: { en: "Keep moving through the dark forest", es: "Seguir moviéndote por el bosque oscuro" }, points: 0, next: "death_exposure" }
        ]
      },
      boar_death: {
        survived: false,
        question: { en: "The boar gores you badly. You collapse. Your survival journey ends here.", es: "El jabalí te cornea gravemente. Te desplomas. Tu viaje de supervivencia termina aquí." },
        choices: []
      },
      cabin_safe: {
        survived: true,
        question: { en: "You survive the night warm and safe. At dawn, rescue teams find the cabin. You made it!", es: "Sobrevives la noche cálido y seguro. Al amanecer, los equipos de rescate encuentran la cabaña. ¡Lo lograste!" },
        choices: []
      },
      wolves_encounter: {
        question: { en: "A pack of wolves surrounds you in the dark. You have the knife and matches.", es: "Una manada de lobos te rodea en la oscuridad. Tienes el cuchillo y los fósforos." },
        choices: [
          { text: { en: "Light a torch with the matches to scare them", es: "Encender una antorcha con los fósforos para asustarlos" }, points: 200, next: "rescue_end" },
          { text: { en: "Try to fight them with the knife", es: "Intentar pelear con el cuchillo" }, points: 0, next: "wolf_death" }
        ]
      },
      wolf_death: {
        survived: false,
        question: { en: "The wolves overpower you. Your journey ends here in the dark forest.", es: "Los lobos te superan. Tu viaje termina aquí en el bosque oscuro." },
        choices: []
      },
      rescue_end: {
        survived: true,
        question: { en: "Rescuers find you! After a grueling ordeal, you're airlifted to safety. You survived the forest!", es: "¡Los rescatistas te encuentran! Después de una dura experiencia, te llevan en helicóptero a un lugar seguro. ¡Sobreviviste al bosque!" },
        choices: []
      },
      lost_end: {
        survived: true,
        question: { en: "After days of wandering, you finally stumble onto a road. Exhausted but alive — you barely survived.", es: "Después de días vagando, finalmente encuentras un camino. Agotado pero vivo — apenas sobreviviste." },
        choices: []
      },
      death_exposure: {
        survived: false,
        question: { en: "The cold and exhaustion overtake you. You don't make it through the night.", es: "El frío y el agotamiento te superan. No sobrevives la noche." },
        choices: []
      }
    }
  },
  zombie: {
    image: "https://images.unsplash.com/photo-1509557965875-b88c97052f0e?w=1200&q=80",
    nodes: {
      start: {
        question: {
          en: "The zombie apocalypse has begun. You're barricaded in your apartment. You hear groaning outside. What do you do?",
          es: "El apocalipsis zombie ha comenzado. Estás atrincherado en tu apartamento. Escuchas gemidos afuera. ¿Qué haces?"
        },
        choices: [
          { text: { en: "Quietly gather supplies and plan an escape", es: "Reunir suministros silenciosamente y planear un escape" }, points: 200, next: "supplies" },
          { text: { en: "Look out the window to assess the situation", es: "Mirar por la ventana para evaluar la situación" }, points: 100, next: "window" }
        ]
      },
      supplies: {
        question: {
          en: "You've packed food, water, and a bat. The back exit leads to an alley, the front door to the main street. Which way?",
          es: "Has empacado comida, agua y un bate. La salida trasera lleva a un callejón, la puerta principal a la calle. ¿Qué camino tomas?"
        },
        choices: [
          { text: { en: "Take the back alley — less exposed", es: "Tomar el callejón trasero — menos expuesto" }, points: 200, next: "alley" },
          { text: { en: "Go through the front — faster route to the highway", es: "Ir por el frente — ruta más rápida a la autopista" }, points: 50, next: "front_street" }
        ]
      },
      window: {
        question: {
          en: "You see dozens of zombies in the street and a military truck driving past. A zombie spots you through the window!",
          es: "Ves docenas de zombis en la calle y un camión militar pasando. ¡Un zombi te ve por la ventana!"
        },
        choices: [
          { text: { en: "Duck down and barricade further", es: "Agacharte y reforzar la barricada" }, points: 150, next: "barricade" },
          { text: { en: "Break the window and scream for the military truck", es: "Romper la ventana y gritar al camión militar" }, points: 0, next: "zombie_swarm_death" }
        ]
      },
      alley: {
        question: {
          en: "The alley is clear but you hear zombies around the corner. There's a fire escape leading to the rooftops.",
          es: "El callejón está despejado pero escuchas zombis a la vuelta de la esquina. Hay una escalera de incendios que lleva a los techos."
        },
        choices: [
          { text: { en: "Climb to the rooftops", es: "Subir a los techos" }, points: 200, next: "rooftop" },
          { text: { en: "Sneak past the corner quietly", es: "Pasar sigilosamente por la esquina" }, points: 100, next: "sneak" }
        ]
      },
      front_street: {
        question: {
          en: "A horde of zombies blocks the highway entrance. A car with keys is parked nearby but surrounded by 3 zombies.",
          es: "Una horda de zombis bloquea la entrada de la autopista. Un auto con llaves está estacionado cerca pero rodeado de 3 zombis."
        },
        choices: [
          { text: { en: "Create a distraction and sprint to the car", es: "Crear una distracción y correr al auto" }, points: 150, next: "car_escape" },
          { text: { en: "Fight through the zombies with your bat", es: "Pelear contra los zombis con tu bate" }, points: 0, next: "overrun_death" }
        ]
      },
      barricade: {
        question: {
          en: "The zombies start pounding on your door. The barricade won't hold forever. You notice a vent leading to the basement.",
          es: "Los zombis empiezan a golpear tu puerta. La barricada no aguantará para siempre. Notas una ventila que lleva al sótano."
        },
        choices: [
          { text: { en: "Escape through the vent to the basement", es: "Escapar por la ventila al sótano" }, points: 200, next: "basement" },
          { text: { en: "Push furniture against the door and wait for help", es: "Empujar muebles contra la puerta y esperar ayuda" }, points: 50, next: "door_breaks_death" }
        ]
      },
      rooftop: {
        question: {
          en: "From the rooftop you see a helicopter landing pad on a hospital 3 blocks away. You can jump between rooftops.",
          es: "Desde el techo ves un helipuerto en un hospital a 3 cuadras. Puedes saltar entre techos."
        },
        choices: [
          { text: { en: "Jump across rooftops toward the hospital", es: "Saltar entre techos hacia el hospital" }, points: 200, next: "helicopter_rescue" },
          { text: { en: "Signal the helicopter from here", es: "Señalar al helicóptero desde aquí" }, points: 100, next: "signal_rescue" }
        ]
      },
      sneak: {
        question: {
          en: "You make it past the corner but walk right into a zombie feeding. It looks up at you!",
          es: "Pasas la esquina pero te encuentras con un zombi alimentándose. ¡Te mira!"
        },
        choices: [
          { text: { en: "Swing the bat and run!", es: "¡Golpear con el bate y correr!" }, points: 150, next: "signal_rescue" },
          { text: { en: "Freeze and hope it loses interest", es: "Quedarte quieto y esperar que pierda interés" }, points: 0, next: "bitten_death" }
        ]
      },
      car_escape: {
        question: {
          en: "You make it to the car! But the engine stalls twice. Zombies are closing in. One more try?",
          es: "¡Llegas al auto! Pero el motor falla dos veces. Los zombis se acercan. ¿Un intento más?"
        },
        choices: [
          { text: { en: "Try the engine one more time", es: "Intentar encender el motor una vez más" }, points: 200, next: "drive_rescue" },
          { text: { en: "Abandon the car and run on foot", es: "Abandonar el auto y correr a pie" }, points: 50, next: "signal_rescue" }
        ]
      },
      basement: {
        question: {
          en: "The basement connects to the sewer system. It's dark and you hear distant groaning echoing through the tunnels.",
          es: "El sótano se conecta con el sistema de alcantarillado. Está oscuro y escuchas gemidos distantes en los túneles."
        },
        choices: [
          { text: { en: "Follow the tunnel toward daylight", es: "Seguir el túnel hacia la luz del día" }, points: 200, next: "sewer_rescue" },
          { text: { en: "Hide in the basement and wait for silence", es: "Esconderte en el sótano y esperar al silencio" }, points: 100, next: "signal_rescue" }
        ]
      },
      helicopter_rescue: {
        survived: true,
        question: { en: "You make the jumps and reach the hospital! The helicopter crew pulls you aboard. You escape the city alive!", es: "¡Logras los saltos y llegas al hospital! La tripulación del helicóptero te sube a bordo. ¡Escapas de la ciudad con vida!" },
        choices: []
      },
      signal_rescue: {
        survived: true,
        question: { en: "A military patrol spots you and evacuates you to a safe zone. You made it — barely.", es: "Una patrulla militar te encuentra y te evacúa a una zona segura. Lo lograste — apenas." },
        choices: []
      },
      drive_rescue: {
        survived: true,
        question: { en: "The engine roars to life! You plow through zombies and reach the military checkpoint. You survived the zombie apocalypse!", es: "¡El motor arranca! Atropellas zombis y llegas al puesto militar. ¡Sobreviviste al apocalipsis zombie!" },
        choices: []
      },
      sewer_rescue: {
        survived: true,
        question: { en: "The tunnel leads to a river outside the city. Military boats are evacuating survivors. You're saved!", es: "El túnel lleva a un río fuera de la ciudad. Barcos militares están evacuando sobrevivientes. ¡Estás salvado!" },
        choices: []
      },
      zombie_swarm_death: {
        survived: false,
        question: { en: "The noise attracts every zombie in the street. They break through the window. You don't make it.", es: "El ruido atrae a todos los zombis de la calle. Rompen la ventana. No lo logras." },
        choices: []
      },
      overrun_death: {
        survived: false,
        question: { en: "There are too many. The horde overwhelms you. The zombie apocalypse claims another victim.", es: "Son demasiados. La horda te supera. El apocalipsis zombie cobra otra víctima." },
        choices: []
      },
      door_breaks_death: {
        survived: false,
        question: { en: "The door collapses under their weight. The zombies pour in. Your story ends here.", es: "La puerta colapsa bajo su peso. Los zombis entran. Tu historia termina aquí." },
        choices: []
      },
      bitten_death: {
        survived: false,
        question: { en: "The zombie lunges and bites you. Within hours, you turn. The apocalypse wins.", es: "El zombi se lanza y te muerde. En horas, te conviertes. El apocalipsis gana." },
        choices: []
      }
    }
  },
  iceAge: {
    image: "https://images.unsplash.com/photo-1478719059408-592965723cbc?w=1200&q=80",
    nodes: {
      start: {
        question: {
          en: "A sudden ice age has frozen the world. Your city is buried in snow. The temperature is -40°F. What do you do?",
          es: "Una era de hielo repentina ha congelado el mundo. Tu ciudad está enterrada en nieve. La temperatura es -40°F. ¿Qué haces?"
        },
        choices: [
          { text: { en: "Insulate your home and start a fire", es: "Aislar tu casa y encender un fuego" }, points: 200, next: "insulate" },
          { text: { en: "Head to the nearest store for supplies", es: "Ir a la tienda más cercana por suministros" }, points: 100, next: "store" }
        ]
      },
      insulate: {
        question: {
          en: "Your fire is going but fuel is running low. Your neighbor pounds on the door — they have supplies but need warmth.",
          es: "Tu fuego está encendido pero el combustible se acaba. Tu vecino golpea la puerta — tiene suministros pero necesita calor."
        },
        choices: [
          { text: { en: "Let them in and share resources", es: "Dejarlo entrar y compartir recursos" }, points: 200, next: "team_up" },
          { text: { en: "Ignore them — you can't risk it", es: "Ignorarlo — no puedes arriesgarte" }, points: 50, next: "alone" }
        ]
      },
      store: {
        question: {
          en: "The store is looted but you find canned food in the back. A blizzard is picking up outside. The walk home is 20 minutes.",
          es: "La tienda está saqueada pero encuentras comida enlatada atrás. Una tormenta de nieve se intensifica afuera. La caminata a casa son 20 minutos."
        },
        choices: [
          { text: { en: "Wait out the blizzard in the store", es: "Esperar la tormenta en la tienda" }, points: 200, next: "wait_store" },
          { text: { en: "Push through the blizzard to get home", es: "Caminar a través de la tormenta para llegar a casa" }, points: 50, next: "blizzard_walk" }
        ]
      },
      team_up: {
        question: {
          en: "Together you have food for 5 days. On the radio, you hear about a rescue camp 10 miles south. The storm is calming.",
          es: "Juntos tienen comida para 5 días. En la radio, escuchan sobre un campamento de rescate a 10 millas al sur. La tormenta se calma."
        },
        choices: [
          { text: { en: "Trek south together to the camp", es: "Caminar juntos al sur hacia el campamento" }, points: 200, next: "trek_south" },
          { text: { en: "Stay put and ration food, wait for rescue", es: "Quedarse y racionar comida, esperar rescate" }, points: 100, next: "wait_rescue" }
        ]
      },
      alone: {
        question: {
          en: "Days pass alone. Your food runs out. The temperature drops further. You're getting desperate.",
          es: "Pasan los días solo. Se acaba la comida. La temperatura baja más. Estás desesperado."
        },
        choices: [
          { text: { en: "Venture out to find supplies", es: "Salir a buscar suministros" }, points: 100, next: "desperate_search" },
          { text: { en: "Burn furniture for warmth and hope", es: "Quemar muebles para calentarte y esperar" }, points: 50, next: "freeze_death" }
        ]
      },
      wait_store: {
        question: {
          en: "The blizzard lasts 12 hours. When it clears, the world is eerily silent. You see snowmobile tracks leading south.",
          es: "La tormenta dura 12 horas. Cuando se aclara, el mundo está inquietantemente silencioso. Ves huellas de motonieve hacia el sur."
        },
        choices: [
          { text: { en: "Follow the tracks south", es: "Seguir las huellas al sur" }, points: 200, next: "trek_south" },
          { text: { en: "Head home with your supplies", es: "Ir a casa con tus suministros" }, points: 100, next: "wait_rescue" }
        ]
      },
      blizzard_walk: {
        question: {
          en: "You can barely see. The wind cuts through your clothes. You're losing feeling in your fingers. You spot a car with the engine running.",
          es: "Apenas puedes ver. El viento atraviesa tu ropa. Pierdes sensación en los dedos. Ves un auto con el motor encendido."
        },
        choices: [
          { text: { en: "Get in the car and warm up", es: "Subir al auto y calentarte" }, points: 200, next: "wait_rescue" },
          { text: { en: "Keep pushing toward home — it's close", es: "Seguir caminando a casa — está cerca" }, points: 0, next: "freeze_death" }
        ]
      },
      trek_south: {
        question: {
          en: "After 6 hours of walking through snow, you see the rescue camp ahead. But a massive ice crack blocks the path.",
          es: "Después de 6 horas caminando en la nieve, ves el campamento de rescate adelante. Pero una grieta masiva de hielo bloquea el camino."
        },
        choices: [
          { text: { en: "Find a way around the crack", es: "Buscar un camino alrededor de la grieta" }, points: 200, next: "camp_rescue" },
          { text: { en: "Try to jump across", es: "Intentar saltar" }, points: 0, next: "fall_death" }
        ]
      },
      wait_rescue: {
        survived: true,
        question: { en: "After a week of waiting, military rescue teams find you. You're frostbitten but alive. You survived the ice age!", es: "Después de una semana de espera, equipos de rescate militares te encuentran. Tienes congelación pero estás vivo. ¡Sobreviviste a la era de hielo!" },
        choices: []
      },
      desperate_search: {
        question: { en: "You find an abandoned pharmacy with medical supplies and food. But the building is unstable — ice has cracked the walls.", es: "Encuentras una farmacia abandonada con suministros médicos y comida. Pero el edificio es inestable — el hielo agrietó las paredes." },
        choices: [
          { text: { en: "Grab what you can quickly and leave", es: "Tomar lo que puedas rápido e irte" }, points: 200, next: "wait_rescue" },
          { text: { en: "Search thoroughly for more supplies", es: "Buscar exhaustivamente más suministros" }, points: 0, next: "collapse_death" }
        ]
      },
      camp_rescue: {
        survived: true,
        question: { en: "You find a path around and reach the camp! Warm food, heated tents, and fellow survivors welcome you. You made it!", es: "¡Encuentras un camino alrededor y llegas al campamento! Comida caliente, carpas con calefacción y otros sobrevivientes te dan la bienvenida. ¡Lo lograste!" },
        choices: []
      },
      freeze_death: {
        survived: false,
        question: { en: "The cold overtakes you. Your body gives out. The ice age claims another life.", es: "El frío te supera. Tu cuerpo se rinde. La era de hielo cobra otra vida." },
        choices: []
      },
      fall_death: {
        survived: false,
        question: { en: "The ice gives way and you fall into the freezing crevasse. There's no way out.", es: "El hielo cede y caes al abismo helado. No hay salida." },
        choices: []
      },
      collapse_death: {
        survived: false,
        question: { en: "The building collapses under the weight of ice. You're buried in the rubble.", es: "El edificio colapsa bajo el peso del hielo. Quedas enterrado entre los escombros." },
        choices: []
      }
    }
  },
  desert: {
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200&q=80",
    nodes: {
      start: {
        question: {
          en: "Your vehicle breaks down in the middle of a vast desert. It's 120°F and you have half a bottle of water. What do you do?",
          es: "Tu vehículo se descompone en medio de un vasto desierto. Hace 120°F y tienes media botella de agua. ¿Qué haces?"
        },
        choices: [
          { text: { en: "Stay with the vehicle and create shade", es: "Quedarte con el vehículo y crear sombra" }, points: 200, next: "stay_vehicle" },
          { text: { en: "Start walking toward the last town you saw", es: "Empezar a caminar hacia el último pueblo que viste" }, points: 100, next: "walk_town" }
        ]
      },
      stay_vehicle: {
        question: { en: "Using the car's hood as shade helps. At dusk, you see a dust cloud in the distance — could be a vehicle or a sandstorm.", es: "Usar el capó del auto como sombra ayuda. Al atardecer, ves una nube de polvo a lo lejos — podría ser un vehículo o una tormenta de arena." },
        choices: [
          { text: { en: "Start a signal fire using car parts", es: "Encender una fogata de señal usando partes del auto" }, points: 200, next: "signal_fire" },
          { text: { en: "Hide inside the car and wait", es: "Esconderte dentro del auto y esperar" }, points: 100, next: "sand_storm" }
        ]
      },
      walk_town: {
        question: { en: "After 2 hours of walking, you're dehydrated. You spot a rocky outcrop with possible shade. The town is still miles away.", es: "Después de 2 horas caminando, estás deshidratado. Ves un saliente rocoso con posible sombra. El pueblo aún está a millas." },
        choices: [
          { text: { en: "Rest in the shade until evening, then walk", es: "Descansar a la sombra hasta la noche, luego caminar" }, points: 200, next: "night_walk" },
          { text: { en: "Keep pushing — you can make it", es: "Seguir adelante — puedes lograrlo" }, points: 0, next: "heat_death" }
        ]
      },
      signal_fire: {
        question: { en: "It's a truck! The driver sees your fire and approaches. But he demands your water in exchange for a ride.", es: "¡Es un camión! El conductor ve tu fogata y se acerca. Pero exige tu agua a cambio de un viaje." },
        choices: [
          { text: { en: "Give the water — the ride is more valuable", es: "Dar el agua — el viaje es más valioso" }, points: 200, next: "truck_rescue" },
          { text: { en: "Refuse and ask him to share", es: "Rechazar y pedirle que comparta" }, points: 100, next: "negotiate" }
        ]
      },
      sand_storm: {
        question: { en: "A massive sandstorm hits. It lasts hours. When it clears, your car is half-buried. You're running out of water.", es: "Una tormenta de arena masiva golpea. Dura horas. Cuando se aclara, tu auto está medio enterrado. Se te acaba el agua." },
        choices: [
          { text: { en: "Dig out and try to get the engine working", es: "Desenterrar e intentar encender el motor" }, points: 150, next: "engine_works" },
          { text: { en: "Start walking now that the storm passed", es: "Empezar a caminar ahora que la tormenta pasó" }, points: 100, next: "night_walk" }
        ]
      },
      night_walk: {
        question: { en: "Walking at night is cooler. After 4 hours you see distant lights. But there's a rattlesnake on the path ahead.", es: "Caminar de noche es más fresco. Después de 4 horas ves luces distantes. Pero hay una serpiente de cascabel en el camino." },
        choices: [
          { text: { en: "Slowly back away and go around", es: "Retroceder lentamente y rodearla" }, points: 200, next: "town_rescue" },
          { text: { en: "Try to scare it away with noise", es: "Intentar asustarla con ruido" }, points: 50, next: "snake_bite" }
        ]
      },
      truck_rescue: {
        survived: true,
        question: { en: "The truck driver takes you to the nearest town. You get water, food, and medical attention. You survived the desert!", es: "El camionero te lleva al pueblo más cercano. Obtienes agua, comida y atención médica. ¡Sobreviviste al desierto!" },
        choices: []
      },
      negotiate: {
        survived: true,
        question: { en: "The driver agrees to share. You split the water and he drives you to town. You survived — together.", es: "El conductor acepta compartir. Dividen el agua y te lleva al pueblo. Sobreviviste — juntos." },
        choices: []
      },
      engine_works: {
        survived: true,
        question: { en: "After digging and tinkering, the engine sputters to life! You drive slowly to civilization. You made it!", es: "Después de cavar y trabajar, ¡el motor arranca! Conduces lentamente hacia la civilización. ¡Lo lograste!" },
        choices: []
      },
      town_rescue: {
        survived: true,
        question: { en: "You reach the town's gas station. The owner gives you water and calls for help. You survived the desert heat!", es: "Llegas a la gasolinera del pueblo. El dueño te da agua y llama por ayuda. ¡Sobreviviste al calor del desierto!" },
        choices: []
      },
      heat_death: {
        survived: false,
        question: { en: "The heat is merciless. You collapse from dehydration. The desert sun claims you.", es: "El calor es despiadado. Te desplomas por deshidratación. El sol del desierto te reclama." },
        choices: []
      },
      snake_bite: {
        survived: false,
        question: { en: "The rattlesnake strikes before you can react. Without antivenom, the desert becomes your final resting place.", es: "La serpiente ataca antes de que puedas reaccionar. Sin antiveneno, el desierto se convierte en tu lugar de descanso final." },
        choices: []
      }
    }
  },
  ocean: {
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=80",
    nodes: {
      start: {
        question: {
          en: "Your ship has sunk and you're floating on a small raft in the open ocean. You see debris floating nearby. What do you do?",
          es: "Tu barco se hundió y estás flotando en una pequeña balsa en el océano abierto. Ves escombros flotando cerca. ¿Qué haces?"
        },
        choices: [
          { text: { en: "Swim to collect useful debris", es: "Nadar para recoger escombros útiles" }, points: 200, next: "collect" },
          { text: { en: "Stay on the raft — don't risk it", es: "Quedarte en la balsa — no arriesgarte" }, points: 100, next: "stay_raft" }
        ]
      },
      collect: {
        question: { en: "You find a rope, a tarp, and a sealed water jug! But you see a shark fin circling nearby.", es: "¡Encuentras una cuerda, una lona y un bidón de agua sellado! Pero ves una aleta de tiburón circulando cerca." },
        choices: [
          { text: { en: "Slowly swim back to the raft", es: "Nadar lentamente de vuelta a la balsa" }, points: 200, next: "equipped" },
          { text: { en: "Splash loudly to scare the shark", es: "Salpicar fuerte para asustar al tiburón" }, points: 0, next: "shark_death" }
        ]
      },
      stay_raft: {
        question: { en: "The sun is brutal. You have no shade and your skin is burning. You spot a large piece of floating wreckage.", es: "El sol es brutal. No tienes sombra y tu piel se quema. Ves un gran trozo de naufragio flotando." },
        choices: [
          { text: { en: "Paddle toward the wreckage", es: "Remar hacia los escombros" }, points: 200, next: "equipped" },
          { text: { en: "Save energy and drift", es: "Ahorrar energía y dejarte llevar" }, points: 50, next: "dehydration" }
        ]
      },
      equipped: {
        question: { en: "With the tarp for shade and water, you survive 2 days. On the third day, you see a distant island. The current is against you.", es: "Con la lona de sombra y agua, sobrevives 2 días. Al tercer día, ves una isla distante. La corriente está en tu contra." },
        choices: [
          { text: { en: "Fashion a sail from the tarp", es: "Hacer una vela con la lona" }, points: 200, next: "island_rescue" },
          { text: { en: "Use the rope to anchor to floating debris and rest", es: "Usar la cuerda para anclarte a escombros flotantes y descansar" }, points: 100, next: "ship_rescue" }
        ]
      },
      dehydration: {
        question: { en: "You're severely dehydrated. Rain clouds are forming but a storm looks dangerous. What do you do?", es: "Estás severamente deshidratado. Nubes de lluvia se forman pero la tormenta parece peligrosa. ¿Qué haces?" },
        choices: [
          { text: { en: "Open your mouth and collect rainwater", es: "Abrir la boca y recoger agua de lluvia" }, points: 200, next: "ship_rescue" },
          { text: { en: "Try to swim to avoid the storm", es: "Intentar nadar para evitar la tormenta" }, points: 0, next: "storm_death" }
        ]
      },
      island_rescue: {
        survived: true,
        question: { en: "The makeshift sail catches wind and you reach the island! A fishing village takes you in. You survived the ocean!", es: "¡La vela improvisada atrapa el viento y llegas a la isla! Un pueblo pesquero te acoge. ¡Sobreviviste al océano!" },
        choices: []
      },
      ship_rescue: {
        survived: true,
        question: { en: "A cargo ship spots your raft on the 4th day. They pull you aboard. You're dehydrated but alive!", es: "Un barco de carga ve tu balsa al cuarto día. Te suben a bordo. ¡Estás deshidratado pero vivo!" },
        choices: []
      },
      shark_death: {
        survived: false,
        question: { en: "The splashing attracts the shark. It strikes fast. The ocean claims you.", es: "El chapoteo atrae al tiburón. Ataca rápido. El océano te reclama." },
        choices: []
      },
      storm_death: {
        survived: false,
        question: { en: "The storm capsizes your raft. Massive waves pull you under. The sea wins.", es: "La tormenta voltea tu balsa. Olas masivas te arrastran bajo el agua. El mar gana." },
        choices: []
      }
    }
  },
  volcano: {
    image: "https://images.unsplash.com/photo-1462332420958-a05d1e002413?w=1200&q=80",
    nodes: {
      start: {
        question: {
          en: "A volcano near your town has erupted! Lava is flowing down the mountain. Ash fills the sky. What do you do?",
          es: "¡Un volcán cerca de tu pueblo ha erupcionado! La lava fluye montaña abajo. La ceniza llena el cielo. ¿Qué haces?"
        },
        choices: [
          { text: { en: "Evacuate in your car immediately", es: "Evacuar en tu auto inmediatamente" }, points: 200, next: "car_evacuate" },
          { text: { en: "Grab emergency supplies first", es: "Tomar suministros de emergencia primero" }, points: 100, next: "grab_supplies" }
        ]
      },
      car_evacuate: {
        question: { en: "The roads are jammed with traffic. A side road through the hills might be faster but it's closer to the lava flow.", es: "Las carreteras están atascadas con tráfico. Un camino lateral por las colinas podría ser más rápido pero está más cerca del flujo de lava." },
        choices: [
          { text: { en: "Take the side road — speed matters", es: "Tomar el camino lateral — la velocidad importa" }, points: 150, next: "side_road" },
          { text: { en: "Stay on the main road and wait", es: "Quedarte en la carretera principal y esperar" }, points: 100, next: "traffic_wait" }
        ]
      },
      grab_supplies: {
        question: { en: "You have a mask, water, and food. But the ash is getting thicker and breathing is difficult. Lava is getting closer.", es: "Tienes una máscara, agua y comida. Pero la ceniza es más espesa y respirar es difícil. La lava se acerca." },
        choices: [
          { text: { en: "Put on the mask and evacuate on foot", es: "Ponerte la máscara y evacuar a pie" }, points: 200, next: "foot_evacuate" },
          { text: { en: "Hide in the basement — lava can't reach underground", es: "Esconderte en el sótano — la lava no llega bajo tierra" }, points: 0, next: "lava_death" }
        ]
      },
      side_road: {
        question: { en: "The side road is clear but a pyroclastic flow is racing toward you from the right. Your car can barely outrun it.", es: "El camino lateral está despejado pero un flujo piroclástico corre hacia ti desde la derecha. Tu auto apenas puede ganarlo." },
        choices: [
          { text: { en: "Floor it and don't look back", es: "Acelerar a fondo y no mirar atrás" }, points: 200, next: "car_rescue" },
          { text: { en: "Abandon the car and dive into a ditch", es: "Abandonar el auto y tirarte a una zanja" }, points: 0, next: "pyroclastic_death" }
        ]
      },
      traffic_wait: {
        question: { en: "Traffic starts moving slowly. The ash makes visibility near zero. You see a school bus with children stuck ahead.", es: "El tráfico empieza a moverse lentamente. La ceniza hace la visibilidad casi nula. Ves un autobús escolar con niños atascado adelante." },
        choices: [
          { text: { en: "Help push the bus and get everyone moving", es: "Ayudar a empujar el autobús y poner a todos en movimiento" }, points: 200, next: "hero_rescue" },
          { text: { en: "Drive around the bus on the shoulder", es: "Manejar alrededor del autobús por el hombro" }, points: 100, next: "car_rescue" }
        ]
      },
      foot_evacuate: {
        question: { en: "Walking through ash-covered streets, you find a river. The water might be safe passage away from the lava.", es: "Caminando por calles cubiertas de ceniza, encuentras un río. El agua podría ser un pasaje seguro lejos de la lava." },
        choices: [
          { text: { en: "Follow the river downstream to safety", es: "Seguir el río aguas abajo hacia la seguridad" }, points: 200, next: "river_rescue" },
          { text: { en: "Cross the river and head uphill", es: "Cruzar el río e ir cuesta arriba" }, points: 0, next: "lava_death" }
        ]
      },
      car_rescue: {
        survived: true,
        question: { en: "You outrun the eruption and reach the evacuation zone 30 miles away. Emergency services treat you. You survived!", es: "¡Superas la erupción y llegas a la zona de evacuación a 30 millas! Los servicios de emergencia te atienden. ¡Sobreviviste!" },
        choices: []
      },
      hero_rescue: {
        survived: true,
        question: { en: "Together you get the bus moving. Everyone evacuates safely. You're hailed as a hero. You survived the eruption!", es: "¡Juntos ponen el autobús en movimiento! Todos evacúan a salvo. Te aclaman como héroe. ¡Sobreviviste a la erupción!" },
        choices: []
      },
      river_rescue: {
        survived: true,
        question: { en: "The river leads you 10 miles from the eruption zone. Rescue boats pick you up downstream. You made it!", es: "El río te lleva 10 millas de la zona de erupción. Botes de rescate te recogen aguas abajo. ¡Lo lograste!" },
        choices: []
      },
      lava_death: {
        survived: false,
        question: { en: "The intense heat and toxic gases overwhelm you. The volcano shows no mercy.", es: "El calor intenso y los gases tóxicos te superan. El volcán no muestra misericordia." },
        choices: []
      },
      pyroclastic_death: {
        survived: false,
        question: { en: "The pyroclastic flow reaches 700°C. Nothing survives in its path. The volcano claims you.", es: "El flujo piroclástico alcanza 700°C. Nada sobrevive en su camino. El volcán te reclama." },
        choices: []
      }
    }
  }
};

export default scenarios;