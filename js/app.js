/* =========================================================
   CONFIGURACIÓN PERSONAL  ✏️  (todo lo editable está aquí)
   ========================================================= */
const CONFIG = {
  // Fecha en que empezó la historia (año-mes-díaThora)
  startDate: "2026-01-25T00:00:00",

  // Fecha del viaje a Machu Picchu (cuenta regresiva del boleto)
  flightDate: "2026-12-04T00:00:00",

  // ✏️ Ciudades del pase de abordar. Cambia el origen si no salen de Lima.
  tripFrom: { code: "LIM", city: "Lima" },
  tripTo: { code: "CUZ", city: "Cusco" },

  // ✏️ Carta guardada en el talón del boleto (sección Machu Picchu).
  // openAt = fecha y hora exactas en que se desbloquea (año-mes-díaThora:minutos).
  // Es independiente de la fecha del vuelo: la cuenta regresiva sigue apuntando a flightDate.
 tripLetter: {
    openAt: "2026-12-04T00:00:00",
    title: "Hoy comienza nuestra primera gran aventura ♡",
    text: [
      "Llegó el día, mi amor.",

      "Mientras escribo estas palabras, todavía faltan algunos días para nuestro viaje, pero no sabes cuántas veces he imaginado el momento en que pasaré a buscarte a tu casa. Me emociona pensar en verte salir con tu mochila, abrazarte, mirarte a los ojos y saber que, después de tanta ilusión y tantos preparativos, finalmente estaremos a punto de comenzar nuestra primera gran aventura juntos.",

      "Me imagino a los dos camino al aeropuerto, conversando, sonriendo y compartiendo esa emoción tan bonita de saber que, por unos días, dejaremos nuestra rutina para descubrir nuevos lugares y vivir experiencias que serán únicamente nuestras.",

      "Y es que mi felicidad no comenzará cuando subamos al avión, cuando lleguemos a Cusco o cuando estemos frente a Machu Picchu. Comenzará mucho antes, en el preciso instante en que pase a buscarte, te vea y sepa que nuestra primera aventura juntos acaba de comenzar.",

      "Pero tú, que estás leyendo esta carta, ya estás viviendo ese día que tantas veces imaginé mientras preparaba esta sorpresa para ti. Y no sabes lo feliz que me hace pensar que aquello que hace unos días era solamente una ilusión, hoy se está convirtiendo en uno de los recuerdos más hermosos de nuestra historia.",

      "Si estás cerquita de mí mientras lees estas palabras, quiero que por un instante levantes la mirada, me mires a los ojos y recuerdes que el hombre que tienes delante estuvo esperando este momento con una ilusión inmensa. No solamente por conocer Machu Picchu, sino porque tendrá la maravillosa oportunidad de conocerlo contigo.",

      "Hay experiencias en la vida que uno puede imaginar durante años, pero que adquieren un significado completamente diferente cuando encuentra a la persona con quien desea compartirlas. Y eso es precisamente lo que me sucede contigo.",

      "Me emociona pensar que durante estos días despertaremos sabiendo que tenemos una nueva aventura por delante. Que recorreremos calles desconocidas, descubriremos paisajes maravillosos, compartiremos nuevas comidas, nos reiremos de nuestras ocurrencias y terminaremos cada jornada con recuerdos que antes no existían.",

      "Quiero disfrutar hasta los detalles más pequeños: verte elegir qué ropa llevar, nuestras conversaciones durante el vuelo, caminar de tu mano, compartir algo calentito cuando haga frío y observar tu expresión cada vez que descubramos un lugar nuevo.",

      "No quiero que tengamos prisa por llegar a ningún destino. Quiero disfrutar también de todo lo que suceda mientras llegamos. Porque contigo he aprendido que muchas veces los recuerdos más hermosos nacen precisamente en esos momentos que nadie había planeado.",

      "Y cuando finalmente estemos frente a Machu Picchu, quiero que nos regalemos unos segundos para guardar nuestros celulares, olvidar las fotografías y simplemente contemplar lo que estamos viviendo. Quiero tomar tu mano, mirarte a los ojos y agradecer en silencio la inmensa suerte de poder estar ahí contigo.",

      "Me gustaría guardar ese instante en mi memoria con todos sus detalles: el aire de las montañas, el paisaje frente a nosotros, la sensación de tu mano entre la mía y la felicidad de estar compartiendo nuestro primer gran viaje.",

      "Quizás algún día visitemos lugares todavía más lejanos. Quizás tengamos fotografías en distintas partes del mundo, coleccionemos recuerdos de muchos destinos y terminemos contando incontables anécdotas de nuestras aventuras.",

      "Pero ninguno de esos viajes podrá quitarle a este algo que lo hará único para siempre: será el primero de nosotros.",

      "El primero en el que descubriremos cómo se siente preparar juntos una aventura lejos de nuestra rutina. El primero en el que conoceremos nuevos lugares siendo compañeros de viaje. El primero de tantos recuerdos que me ilusiona imaginar a tu lado.",

      "Y si en algún momento sentimos frío, cansancio o las cosas no salen exactamente como las planeamos, quiero que recuerdes que no necesito que este viaje sea perfecto. No estamos aquí para construir un recuerdo perfecto, sino para vivir uno auténtico, uno que nos pertenezca y que podamos recordar con una sonrisa.",

      "Gracias por compartir esta ilusión conmigo, mi amor. Gracias por permitirme formar parte de tus aventuras y por hacer que esta experiencia tenga un significado tan especial en mi vida.",

      "Quiero que disfrutes muchísimo estos días. Que sonrías, que te sorprendas, que tomes todas las fotografías que quieras, que te permitas sentir la emoción de cada momento y que guardes en tu corazón todo aquello que te haga feliz.",

      "Porque una de las cosas que más ilusión me hace de este viaje es precisamente poder verte feliz. Poder estar presente mientras descubres algo maravilloso y saber que, de alguna manera, también formo parte de ese recuerdo.",

      "Si dentro de muchos años volvemos a abrir esta carta, espero que podamos sonreír al recordar la emoción que sentíamos antes de nuestro primer viaje. Espero que tengamos muchísimas aventuras más que contar y que podamos decirnos, con una nostalgia muy bonita: ¿recuerdas cuando todo esto apenas comenzaba?",

      "Qué hermoso sería descubrir que aquel viaje a Machu Picchu fue solamente la primera página de un álbum lleno de destinos, sueños cumplidos y momentos felices que tuvimos la suerte de vivir juntos.",

      "Te quiero muchísimo, mi amor. Muchísimo más de lo que estas palabras podrían expresar. Y hoy quiero que dejemos las preocupaciones a un lado y nos regalemos la oportunidad de disfrutar plenamente de esta maravillosa experiencia.",

      "Ahora sí, mi amor. Toma mi mano. Tenemos un pedacito del mundo esperando por nosotros y una historia maravillosa que todavía tiene muchísimas páginas por escribir.",

      "Nuestro primer viaje. Nuestra primera gran aventura. Nuestro primer destino de tantos que sueño conocer contigo.",

      "Y si algún día me preguntan qué fue lo más hermoso que encontré en aquel viaje a Machu Picchu, quizás mi respuesta no sea el nombre de un lugar.",

      "Quizás simplemente sonría, te mire a los ojos y diga tu nombre.",

      "Feliz viaje, mi vida. Qué felicidad tan inmensa poder vivir esto contigo.",

      "Con todo mi cariño, mi ilusión y mi corazón.",

      "Tu compañero de vida, de sueños, de locuras y de aventuras. El hombre que se siente inmensamente afortunado de caminar a tu lado y que desea seguir descubriendo lo bonito de la vida contigo. ♡"
    ]
  },

  // ✏️ "Lo que quiero vivir contigo allá": se marcan y quedan guardados.
 tripPlans: [
    "Tomarnos nuestra primera fotografía en el aeropuerto antes de subir al avión, para recordar el lugar y el instante en que comenzó nuestra primera gran aventura juntos.",

    "Recorrer las calles de Cusco tomados de la mano, descubrir rincones bonitos sin tanta prisa y detenernos a tomar fotografías cada vez que encontremos un lugar que nos encante.",

    "Desayunar juntos en Cusco, conversar sobre nuestros planes del día y disfrutar de esa sensación tan bonita de despertar sabiendo que nos espera una nueva aventura juntos.",

    "Probar algo nuevo de la gastronomía cusqueña, compartir nuestros platos y descubrir entre risas cuáles nos gustan tanto que quisiéramos volver a comerlos algún día.",

    "Llegar juntos a Machu Picchu, tomar tu mano y regalarnos unos segundos para contemplar el paisaje sin mirar nuestros celulares. Quiero que seamos conscientes de que aquello que durante tanto tiempo imaginamos finalmente lo estamos viviendo. ♡",

    "Tomarnos una fotografía muy especial frente a Machu Picchu, de esas que algún día quisiera tener enmarcadas en casa, para recordar dónde comenzó nuestra historia como compañeros de viaje.",

    "Darte un beso en Machu Picchu y decirte al oído lo feliz que me hace estar ahí contigo. Quiero guardar ese instante no solamente en una fotografía, sino también en mi corazón.",

    "Encontrar un lugar bonito en Cusco para cenar juntos, conversar sobre todo lo que vivimos durante el día y terminar la noche dedicándote una de nuestras canciones.",

    "Comprarnos un pequeño recuerdo del viaje, elegido entre los dos, que podamos conservar durante muchos años y que nos haga sonreír cada vez que recordemos nuestra primera aventura.",

    "Compartir una bebida calentita mientras disfrutamos del frío de Cusco, conversar sin mirar la hora y recordar lo mucho que nos ilusionaba estar allí juntos.",

    "Grabar pequeños videos espontáneos de nuestras aventuras, nuestras ocurrencias y nuestras risas, para crear después un recuerdo de nuestro primer viaje que podamos volver a ver cuando nos invada la nostalgia.",

    "Tomarnos una última fotografía antes de regresar a Lima, abrazarte muy fuerte y agradecerte por cada momento compartido, por cada risa y por haber sido la compañera perfecta para esta aventura.",

    "Volver a casa, abrir juntos esta página, marcar todos los momentos que conseguimos vivir y agregar nuestras nuevas fotografías. Después, abrazarte y comenzar a soñar con nuestro próximo destino, porque este viaje no será el final de una aventura, sino el comienzo de muchas más contigo. ♡"
  ],

  // Música de fondo. Déjalo vacío ("") para ocultar el botón ♫.
  // Ejemplo: "musica/nuestra-cancion.mp3" (crea la carpeta musica y pon el mp3 dentro)
  musicUrl: "",

  // Palabra(s) secreta(s). No importan mayúsculas, tildes ni espacios extra.
  // ⚠️ Cámbiala por la palabra que solo ustedes conocen.
  secretWords: ["te quiero"],

  // Pista que aparece si se equivoca dos veces
  secretHint: "Pista: la canción que te canté mirándote a los ojos 🎤",

  // Lo que aparece al desbloquear la sorpresa
  secretCaption: "la foto original ♡",
  secretMessage:
"Si llegaste hasta aquí, mi amor, es porque todavía guardas en tu memoria aquella noche en la que te canté mirándote a los ojos. Y qué bonito saber que hay recuerdos que siguen siendo especiales para los dos. Esta es la fotografía original que inspiró uno de los dibujos de nuestro álbum. Quizás para cualquier otra persona sea solamente una fotografía, pero para mí guarda un pedacito de nuestra historia, de nuestra complicidad y de la felicidad que encuentro estando a tu lado. Si pudiera volver al instante en que fue tomada, te abrazaría un poquito más fuerte, me quedaría mirándote unos segundos más y disfrutaría cada detalle con la tranquilidad de saber lo especial que llegarías a ser para mí. Gracias por compartir conmigo tantos momentos hermosos, por permitirme conocer tu mundo y por regalarme recuerdos que hoy forman parte de quien soy. Te quiero muchísimo, mi vida. Y después de todo lo que acabas de descubrir en esta revista, quiero que recuerdes algo: lo más bonito de nuestra historia no es solamente todo lo que hemos vivido, sino que todavía tenemos la oportunidad de seguir escribiéndola juntos. Esta fotografía es un recuerdo de lo que fuimos, estas palabras son un reflejo de lo que siento y todas las páginas que aún nos faltan por escribir son la ilusión de lo que todavía podemos llegar a ser. ♡",

  // ✏️ "ÁBRELA CUANDO…": cada carta tiene el momento, un ícono y sus párrafos.
  // Son borradores: cámbialos con tus palabras. Puedes añadir o quitar cartas.
  openWhen: [
    {
      when: "me extrañes",
      icon: "🌙",
      text: [
        "Hola, mi amor. Si llegaste hasta esta pequeña carta, probablemente estés deseando que estuviéramos juntos en este momento. Y si pudiera atravesar la pantalla para darte uno de esos abrazos en los que ninguno de los dos tiene ganas de soltarse, créeme que lo haría sin pensarlo.",

        "Quiero confesarte algo: muchas veces, después de despedirnos, me quedo pensando en lo bonito que fue estar contigo. Recuerdo nuestras conversaciones, tus ocurrencias, tu sonrisa y esos pequeños instantes que hacen que, incluso después de habernos visto, ya tenga ganas de volver a verte.",

        "Hay momentos durante el día en los que escucho una canción, veo algo que sé que te gustaría o simplemente me sucede algo que quisiera contarte, y entonces apareces tú en mis pensamientos. Me encanta descubrir cómo, sin estar físicamente presente, consigues estar en tantas partes de mi vida.",

        "Si ahora mismo me extrañas, cierra los ojos por un instante. Recuerda cómo se siente estar entre mis brazos, cómo nos miramos y cómo sonreímos cuando estamos juntos. Imagíname acercándome a ti, dándote un beso en la frente y diciéndote bajito lo muchísimo que te quiero.",

        "Me gusta pensar que cada vez que nos despedimos también comienza la ilusión de nuestro próximo encuentro. Porque todavía nos quedan muchísimos abrazos, besos, canciones y momentos hermosos por compartir.",

        "Hasta que volvamos a encontrarnos, guarda estas palabras cerquita de tu corazón. Y recuerda que, aunque en este instante no puedas tomar mi mano, hay alguien que se siente inmensamente feliz de tenerte en su vida y que también espera con ilusión volver a abrazarte.",

        "Te quiero muchísimo, mi amor. Considera esta carta un abrazo mío que dejé guardado especialmente para ti. ♡"
      ]
    },

    {
      when: "estés triste",
      icon: "🌧️",
      text: [
        "Ven aquí, mi amor. Si pudiera estar frente a ti ahora mismo, probablemente no comenzaría diciéndote nada. Simplemente abriría mis brazos, te acercaría a mi pecho y te dejaría permanecer ahí todo el tiempo que necesitaras.",

        "No sé qué habrá sucedido hoy ni qué pensamientos estarán pasando por tu cabecita, pero quiero que sepas que no tienes que fingir que todo está bien conmigo. No necesitas esconder tus lágrimas, encontrar las palabras correctas ni esforzarte por sonreír cuando tu corazón necesita descansar.",

        "Te quiero por la mujer que eres, no solamente por aquella versión de ti que sonríe, hace locuras conmigo y disfruta de nuestros momentos felices. También quiero conocer y acompañar a esa Jeanet que a veces se siente cansada, que tiene preocupaciones, que necesita un abrazo o que simplemente quisiera que alguien la escuchara.",

        "Ojalá pudiera quitarte un poquito de aquello que hoy te pesa. Y aunque no siempre tenga la solución para todo, quiero ofrecerte algo que nace sinceramente de mí: mi tiempo, mi paciencia, mis ganas de comprenderte y mis brazos para cuando necesites refugiarte en ellos.",

        "Nunca pienses que tus sentimientos son una molestia para mí. Si algo te duele, merece ser escuchado. Si necesitas llorar, puedes hacerlo. Si necesitas silencio, podemos compartirlo. No tienes que atravesar cada momento difícil demostrando lo fuerte que eres.",

        "Quiero recordarte que incluso en aquellos días en los que tú misma no consigues ver nada extraordinario en ti, sigues siendo esa mujer maravillosa que tanto admiro y que ha llenado mi vida de recuerdos profundamente especiales.",

        "Y si hoy el mundo no ha sido tan amable contigo, permíteme dejarte un poquito de cariño en estas palabras. Mereces días tranquilos, sonrisas sinceras, sueños cumplidos y personas que sepan cuidar la sensibilidad de tu corazón.",

        "Cuando estés lista, búscame, mi amor. No necesitas tener una explicación perfecta de lo que sientes. A veces basta con decirme que necesitas un abrazo.",

        "Te quiero muchísimo. Y uno de mis deseos más sinceros es que nunca olvides que también mereces sentirte cuidada, escuchada y acompañada en tus días menos bonitos. ♡"
      ]
    },

    {
      when: "no puedas dormir",
      icon: "✨",
      text: [
        "Buenas noches, mi vida. Mientras escribo estas palabras, no sé qué hora será cuando finalmente las leas, ni qué pensamientos estarán haciendo que te resulte difícil cerrar los ojos. Pero me gusta imaginar que, de alguna manera, puedo acompañarte durante este pequeño instante de la noche.",

        "Si estuviera a tu lado, me acercaría despacito, te daría un beso en la frente y te recordaría que no necesitas resolver todos los problemas de la vida antes de dormir. Hay cosas que pueden esperar hasta mañana. Por ahora, también mereces descansar.",

        "Imagina que estamos juntos, lejos del ruido y de las preocupaciones. Que estamos contemplando las montañas de Machu Picchu, sintiendo el aire frío mientras nuestras manos permanecen entrelazadas. No tenemos prisa, no tenemos horarios y no necesitamos estar en ningún otro lugar.",

        "O imagina simplemente una de nuestras tardes más sencillas: nosotros dos, una película, un poquito de canchita, nuestras ocurrencias y esa felicidad tan bonita que encuentro cuando comparto mi tiempo contigo.",

        "Me encantaría poder estar ahí para acariciarte el cabello, escucharte si necesitas hablar o simplemente quedarme abrazándote hasta que poco a poco encuentres tranquilidad.",

        "Mientras llega el sueño, quiero que pienses en todas las cosas bonitas que todavía nos esperan. En los lugares que vamos a descubrir, las canciones que aún nos faltan por dedicar, las fotografías que todavía no existen y los momentos en los que volveremos a mirarnos pensando en lo afortunados que somos de tenernos.",

        "Y si esta noche tus pensamientos hacen demasiado ruido, guarda uno pequeñito entre todos ellos: en algún lugar existe un hombre que sonríe al pensar en ti, que agradece haberte conocido y que siente una ilusión inmensa por seguir compartiendo su vida contigo.",

        "Descansa, mi amor. Que esta noche te encuentre tranquila y que mañana te regale nuevos motivos para sonreír. No hace falta que todo esté resuelto para permitirte descansar.",

        "Te quiero muchísimo, mi amor. Te dejo aquí un beso en la frente, un abrazo larguito y todos mis deseos de que tengas los sueños más hermosos. Buenas noches, amor mío. ♡"
      ]
    },

    {
      when: "discutamos",
      icon: "🤍",
      text: [
        "Mi amor, si estás leyendo esta carta, probablemente estemos atravesando uno de esos momentos en los que nos cuesta entendernos. Quizás dijimos cosas que no supimos expresar de la mejor manera, o quizás necesitamos un poquito de tiempo para ordenar nuestros sentimientos.",

        "Antes de cualquier otra cosa, quiero que recuerdes algo: una diferencia entre nosotros no borra todo lo hermoso que hemos construido, ni disminuye lo importante que eres para mí.",

        "Escribí estas palabras en un momento de tranquilidad, pensando precisamente en aquellos días en los que nuestras emociones podrían dificultarnos recordar cuánto nos queremos. Quiero que esta carta nos ayude a no olvidar lo que sentimos cuando el orgullo, el enojo o la tristeza hagan más difícil escucharnos.",

        "No quiero que nuestras conversaciones difíciles se conviertan en una competencia para descubrir quién tiene la razón. Prefiero que encontremos la manera de comprender qué sintió cada uno, reconocer aquello que pudimos hacer mejor y aprender a cuidarnos incluso cuando pensamos diferente.",

        "Si alguna vez soy yo quien te lastima, quiero tener la humildad de reconocerlo, la valentía de pedirte perdón y la voluntad de demostrarte con mis acciones que puedo aprender de mis errores. Tu tranquilidad y tus sentimientos merecen mucho más que una simple disculpa.",

        "Tampoco quiero que sientas que debes callar lo que te duele para evitar una discusión. Quiero construir contigo una relación en la que ambos podamos expresarnos con sinceridad, sabiendo que nuestras emociones merecen respeto.",

        "No somos perfectos, mi amor. Somos dos personas aprendiendo a conocerse, a comprenderse y a compartir sus vidas. Y precisamente por eso quiero que nunca dejemos de tener paciencia el uno con el otro.",

        "Cuando ambos estemos preparados, quiero que podamos mirarnos nuevamente a los ojos, hablar con el corazón y recordar que lo que más me importa no es ganar una discusión, sino encontrar una manera más bonita y respetuosa de seguir caminando juntos.",

        "Te quiero muchísimo, incluso en aquellos momentos en los que nos cuesta demostrárnoslo. Y quiero que nuestras diferencias nos enseñen a comprendernos mejor, nunca a hacernos sentir menos queridos.",

        "Cuando estés lista, hablemos, mi amor. Lo que sentimos los dos importa. ♡"
      ]
    },

    {
      when: "necesites reírte",
      icon: "😂",
      text: [
        "¡Atención, señorita Jeanet! Esta carta ha sido cuidadosamente preparada por su departamento personal de sonrisas, ocurrencias y situaciones completamente ridículas. Su misión oficial es intentar sacarte una sonrisa, aunque tenga que sacrificar un poquito de mi dignidad en el proceso.",

        "Para comenzar, quiero que recuerdes aquella escena maravillosa en la que Milo y Gringo decidieron que mi cabeza era un lugar perfectamente adecuado para instalarse. Yo había esperado muchísimo tiempo para conocerlos, pero aparentemente ellos tenían otros planes: convertirme en su perchero personal.",

        "Y ahora piensa en todas esas fotografías nuestras que, si alguien más las encontrara sin conocer el contexto, probablemente tendría muchísimas preguntas sobre nuestro estado de cordura.",

        "Lo maravilloso es que contigo puedo hacer todas esas locuras sin preocuparme demasiado por cómo me veo. Puedo cantar, hacer caras extrañas, decir tonterías y terminar riéndome de cosas que probablemente solo nosotros encontramos graciosas.",

        "Una de mis cosas favoritas de estar contigo es precisamente esa complicidad. Esa facilidad que tenemos para transformar cualquier tontería en una anécdota, cualquier fotografía en un recuerdo divertido y cualquier salida en una oportunidad para hacer alguna locura.",

        "Y si todavía no he conseguido hacerte sonreír, debo informarte que tienes derecho a solicitar personalmente un espectáculo privado de Carlos haciendo el ridículo. Incluye chistes de dudosa calidad, canto dramático y posiblemente una imitación de Milo y Gringo. La calidad artística no está garantizada, pero el cariño sí.",

        "Ahora, dejando mis tonterías a un lado, quiero que sepas que verte reír es una de las cosas más bonitas que puedo presenciar. Me encanta esa felicidad que aparece en tu rostro cuando algo te hace gracia de verdad.",

        "Ojalá la vida nos regale muchísimos años de ocurrencias, fotografías absurdas, conversaciones interminables y ataques de risa que nos hagan olvidar por un instante todas las preocupaciones.",

        "Gracias por ser mi compañera de locuras, mi persona favorita para hacer tonterías y la mujer con quien tantas veces termino sonriendo sin darme cuenta.",

        "Te quiero muchísimo, mi vida. Y recuerda: si necesitas otra dosis de tonterías, tu Carlos está disponible. Se aceptan abrazos y besitos como forma de pago. ♡"
      ]
    },

    {
      when: "dudes de ti",
      icon: "🌻",
      text: [
        "Mi hermosa Jeanet, de todas las cartas que he preparado para ti, esta guarda algo que deseo profundamente que nunca olvides: lo extraordinaria que eres, incluso cuando tú misma no consigues reconocerlo.",

        "Si pudiera regalarte algo más allá de las flores, las canciones y todos estos pequeños detalles, me encantaría regalarte la posibilidad de mirarte durante unos minutos a través de mis ojos. Quisiera que pudieras descubrir a la mujer que yo veo cuando estoy frente a ti.",

        "Veo a una mujer con sueños, con ilusiones, con una manera única de ser y con una capacidad maravillosa de seguir adelante. Una mujer que se esfuerza, que siente profundamente, que tiene días buenos y días difíciles, pero que posee un valor que ninguna circunstancia puede quitarle.",

        "Admiro tus logros, por supuesto, pero también admiro todo aquello que existe detrás de ellos. Las veces que has tenido que esforzarte más de lo que otros imaginan, las ocasiones en las que has continuado a pesar del cansancio y todos esos pequeños pasos que quizás tú consideras insignificantes, pero que hablan muchísimo de la persona que eres.",

        "Quiero que recuerdes que no necesitas demostrar constantemente lo que vales. Tu valor no depende de cuántas metas hayas alcanzado, de lo productiva que hayas sido hoy, de tu apariencia ni de las expectativas que otras personas tengan sobre ti.",

        "Estoy orgulloso de ti por lo que consigues, pero también por quien eres mientras intentas conseguirlo. Y si alguna vez las cosas no salen como esperabas, eso no cambiará la admiración tan bonita que siento por ti.",

        "¿Recuerdas tus flores amarillas? Me encanta pensar en ellas cuando pienso en ti. Pero no porque tengas que iluminar siempre todo lo que te rodea. Incluso las flores necesitan tiempo, agua, descanso y días de lluvia para continuar creciendo.",

        "Tú también mereces ese tiempo. Mereces tratarte con paciencia, reconocer tus pequeños avances y hablarte con el mismo cariño que seguramente utilizarías para consolar a alguien importante para ti.",

        "Me ilusiona muchísimo imaginarte cumpliendo tus sueños. Quiero estar ahí para celebrar tus logros, aplaudir tus esfuerzos y verte descubrir todo aquello de lo que eres capaz. Pero, sobre todo, deseo que llegue el día en que puedas sentirte tan orgullosa de ti misma como yo me siento de ti.",

        "Y si hoy necesitas que alguien te recuerde lo especial que eres, aquí estoy, dejándote estas palabras que escribí pensando únicamente en ti.",

        "Nunca olvides que eres mucho más maravillosa de lo que algunos de tus pensamientos podrían hacerte creer. Eres única, valiosa, profundamente especial y merecedora de todas las cosas hermosas que deseas para tu vida.",

        "Te quiero muchísimo, mi Jeanet. Confío en ti, admiro la mujer que eres y me siento inmensamente afortunado de poder acompañarte mientras sigues convirtiéndote en todo aquello que sueñas ser. ♡"
      ]
    }
  ],

  // =========================================================
  // CÁPSULA DEL TIEMPO — NUESTRO PRIMER AÑO
  // Una carta escrita en el pasado para encontrarnos en el futuro.
  // =========================================================

  /* Cápsula del tiempo desactivada temporalmente (también en index.html).
  capsules: [
    {
      date: "2027-01-25T00:00:00",
      icon: "💌",
      title: "365 días de nosotros",
      text: [
        "Feliz primer año, mi amor. ♡",

        "Qué emoción tan grande siento al imaginar el momento en que finalmente puedas leer estas palabras. Porque mientras escribo esta carta todavía estamos en noviembre de 2026, y nuestro primer aniversario es una fecha que espero con muchísima ilusión.",

        "Me parece maravilloso poder dejarte un mensaje desde el pasado, como si pudiera enviar un pedacito de lo que siento hoy hacia ese futuro en el que estaremos celebrando nuestro primer año juntos.",

        "Ahora mismo todavía tenemos pendiente nuestro primer viaje a Machu Picchu. Todavía imagino cómo será caminar contigo entre aquellas montañas, abrazarte mientras contemplamos el paisaje y tomar esas fotografías que espero guardar durante muchísimos años.",

        "Pero tú, que estás leyendo estas palabras el 25 de enero de 2027, probablemente ya tengas recuerdos que este Carlos que escribe todavía no conoce. Qué bonito pensar en todas las experiencias que nos esperan entre el momento en que escribo esta carta y el instante en que tú finalmente la abres.",

        "Hace un año comenzó una de las etapas más hermosas de mi vida. Y aunque en aquel momento no podía imaginar todo lo que llegaríamos a compartir, hoy agradezco profundamente haber tenido la oportunidad de conocerte, descubrirte y comenzar a construir esta historia contigo.",

        "Gracias por cada una de nuestras primeras veces. Por las canciones que comenzaron a tener un significado diferente, por las flores amarillas, por nuestras cenas, por las películas con canchita, por nuestras locuras y por aquellos momentos en los que me quedé mirándote mientras pensaba en lo afortunado que era de tenerte frente a mí.",

        "Gracias también por los momentos que no aparecen en ninguna fotografía. Por las conversaciones sinceras, por el tiempo que me has dedicado, por tu paciencia y por todas esas pequeñas demostraciones de cariño que quizás parecían sencillas, pero que terminaron significando muchísimo para mí.",

        "Durante este primer año he tenido el privilegio de conocer un poquito más de la maravillosa mujer que eres. He descubierto detalles de tu personalidad, he disfrutado de tus ocurrencias, he conocido tus sueños y he encontrado muchísimas razones para admirarte.",

        "Y hay algo especialmente bonito en todo esto: después de tantas experiencias, todavía siento muchísima ilusión por seguir descubriéndote. Todavía quiero conocer nuevas partes de ti, sorprenderte, escucharte, compartir tus alegrías y acompañarte mientras construyes la vida que deseas.",

        "Me gustaría que nunca perdiéramos esa bonita costumbre de hacernos sentir especiales. Que sigamos dedicándonos canciones, buscando tiempo para estar juntos, celebrando nuestras pequeñas fechas y recordando que los detalles más hermosos no siempre son los más grandes, sino aquellos que nacen sinceramente del corazón.",

        "No quiero que este aniversario sea únicamente una celebración del tiempo que ha pasado. Quiero que sea una celebración de todo lo que ese tiempo nos ha permitido descubrir el uno del otro.",

        "Porque un año no son solamente doce meses en un calendario. Son cientos de oportunidades para conocernos mejor, innumerables momentos compartidos y una cantidad de sentimientos que difícilmente podría resumir en una sola carta.",

        "Ojalá, cuando termines de leer estas palabras, puedas mirar a tu Carlos del presente y encontrar en él la misma ilusión que tenía el Carlos que las escribió meses atrás. Ojalá pueda abrazarte y demostrarte que aquella felicidad que sentía al tenerte en mi vida continúa creciendo.",

        "Y si algún día, dentro de muchos años, volvemos a encontrar esta cápsula del tiempo, me encantaría que pudiéramos leerla juntos y sonreír al recordar cómo celebrábamos nuestro primer aniversario, cuando todavía nos quedaban tantas aventuras por vivir.",

        "Imagino ese futuro con una sonrisa enorme. Imagino que tendremos nuevas canciones, nuevos destinos, muchísimas fotografías y recuerdos de cosas que hoy todavía son solamente sueños escritos en esta página.",

        "Pero, más allá de todos los lugares que podamos conocer o de todas las experiencias que podamos vivir, hay algo que deseo especialmente: que nunca dejemos de valorar la maravillosa suerte que tuvimos de encontrarnos.",

        "Gracias por este primer capítulo, mi Jeanet. Gracias por permitirme formar parte de tu historia y por regalarme tantos momentos que hoy ocupan un lugar profundamente especial en mi corazón.",

        "Si pudiera pedirle un deseo a la vida en nuestro primer aniversario, le pediría que nos regalara muchas más oportunidades para seguir creciendo, descubriéndonos, cuidándonos y construyendo recuerdos que algún día nos hagan sonreír con nostalgia.",

        "Te quiero muchísimo, mi amor. Y no sabes lo feliz que me hace pensar que, de todos los capítulos que espero escribir a tu lado, hoy apenas estamos celebrando el primero.",

        "Feliz primer aniversario, preciosa. Qué bendición tan bonita haber coincidido contigo en esta vida.",

        "Con todo mi cariño, desde noviembre de 2026 y para la Jeanet del futuro.",

        "Tu Carlos, el que mientras escribía esta carta ya estaba imaginando tu sonrisa al leerla. ♡"
      ]
    }
  ],

  */

  // Nombres para los mensajes de los animalitos ({ella} y {el} dentro de las frases)
  herName: "Jeanet",
  hisName: "Carlos",

  // 🦜 CACATÚAS NINFA: Milo y Gringo.
  // color: "gris" o "lutino" (amarillo-crema). Si los colores están al revés, cámbialos aquí.
  birds: [
    { name: "Milo", color: "gris" },
    { name: "Gringo", color: "lutino" }
  ],

  /* ✏️ FRASES DE LOS ANIMALITOS
     ⚠️ DESACTIVADAS: los animalitos ya no muestran mensajes al tocarlos.
     Estas frases (hello, lines, birdLines, etc.) se guardan solo por si algún día quieres volver a usarlas.
     Puedes usar estas palabras mágicas dentro de las frases:
       {ella}   → su nombre          {el}     → tu nombre
       {nombre} → nombre del animal  {dias}   → días que llevan juntos
       {viaje}  → días que faltan para Machu Picchu (la frase se oculta solo cuando ya pasó)
     "hello" es lo primero que dicen la primera vez que los tocan.
     "night" son frases que solo aparecen de noche (9 p. m. a 6 a. m.) y "day" solo de día. */
  birdPerches: [
    {
      section: "#reasons", side: "right", birds: [0],
      hello: "¡Hola, {ella}! Soy {nombre}. Aquí están las 6 razones de {el}: toca las tarjetas ♡",
      lines: [
        "La primera dice: «contigo puedo ser yo mismo en cualquier aspecto». Fiu fiu 💛",
        "Una de las tarjetas dice que eres su lugar seguro. Búscala 🔎",
        "La número cinco te llama «la casualidad y bendición más bonita». ¡Qué bonito! 🦜",
        "La última dice: «nos elegimos en todo momento». Eso lo apruebo yo ✨"
      ]
    },
    {
      section: "#moments", side: "right", birds: [0, 1],
      hello: "¡{ella}! Soy {nombre}. ¿Viste la tarjeta de Milo y Gringo? ¡Somos nosotros! 🦜",
      lines: [
        "{el} escribió que conocernos fue cumplir un sueño que tenía desde hace mucho tiempo 💛",
        "Cine con canchita, cenas, locuras y flores amarillas… toca cada tarjeta 🍿",
        "En la tarjeta de las flores amarillas dice que ese día les regaló tranquilidad y felicidad plena 🌻",
        "Aquí te llaman «mi compañera de locuras». Nosotros damos fe 🤪"
      ]
    },
    {
      section: "#playlist", side: "left", birds: [0], sing: true,
      hello: "🎶 ¡Hola, {ella}! Soy {nombre}. Aquí hay 10 canciones, cada una con su dedicatoria",
      lines: [
        "«Te quiero» de Hombres G: la que te cantó en Pancho Fierro mirándote a los ojos 🎤",
        "En la de Elton John dice: «qué suerte la mía de haberte encontrado» 🎶",
        "En «Te lo pido por favor» te pide algo: que te quedes en su vida 🎵",
        "Elige una canción de la lista y lee su dedicatoria: cada una vale cada palabra ♡"
      ]
    },
    {
      section: "#dreams", side: "right", birds: [0, 1],
      hello: "¡Hola, {ella}! Soy {nombre}. Aquí están los 10 sueños que {el} quiere vivir contigo ✨",
      lines: [
        "Toca un sueño cuando lo cumplan y se queda marcado. Nosotros vigilamos 🦜",
        "Faltan {viaje} días para Machu Picchu. La lista del viaje está más arriba ✈️",
        "El último sueño dice que algún día abrirán esta página y verán todo cumplido. ¡Nosotros lo vamos a ver! 💛",
        "Sueño número 6: una tarde entera con nosotros, sin apuro. ¡Fiu fiu, lo apruebo! 🦜"
      ]
    }
  ],
  // Frases generales de Milo y Gringo (se mezclan con las de cada sección)
  birdLines: [
    "¡Fiu fiuuu! Llevan {dias} días juntos, el contador de arriba no miente 🦜",
    "Psst… más abajo hay una sorpresa con palabra secreta 🤫",
    "¿Ya encontraste las 6 estrellas de la constelación? Se forma algo bonito ⭐",
    "Hay cartas para cuando las necesites, en «Ábrela cuando…» 💌"
  ],
  birdNightLines: [
    "¿Despierta tan tarde, {ella}? Hay una carta para «cuando no puedas dormir» 💌",
    "Fiu… (bajito, que es de noche) 🌙"
  ],
  // Estela de brillitos que sigue al mouse en computadora (true / false)
  cursorTrail: true,

  // Silbido al tocarlos (true / false)
  birdSound: true,
  // Vuelos ocasionales cruzando la pantalla (true / false)
  birdFlights: true,

  // 🐾 MASCOTAS: Jack Russell, perro salchicha y gatos.
  // Si son mascotas reales, escribe su nombre en "name" y aparecerá en su globito.
  pets: [
    {
      type: "jack", name: "", section: "#memories", side: "left",
      hello: "¡Guau! Hola, {ella}. Aquí están 3 recuerdos que marcaron su camino 🐶",
      lines: [
        "El primero es una de sus primeras salidas, cantando y disfrutando de la música 🎶",
        "Dice que con el tiempo se descubrieron como eran… y se dieron cuenta de lo enamorados que estaban 💛",
        "El tercero es su primer concierto juntos. ¡Guau, qué noche! 🎸",
        "Toca una foto y se ve en grande, ¡guau! 📸"
      ]
    },
    {
      type: "salchicha", name: "", section: "#album", walk: true,
      hello: "¡Guau! Hola, {ella}. Voy de paseo por el álbum: ¡son ustedes en 6 estilos! 🐾",
      lines: [
        "Al óleo, en cómic, en polaroid, a lápiz, en acuarela y con crayolas 🖍️",
        "Desliza las fotos o toca la del centro para verla en grande 🐕",
        "Psst… la foto original del dibujo en cómic está escondida en la sorpresa del final 🤫",
        "Llevan {dias} días juntos… ¡eso es un montón de paseos! 🌭"
      ]
    },
    {
      type: "gatoLuna", name: "", section: "#constellation", side: "right",
      hello: "Prrr… hola, {ella}. Cuido estas 6 estrellas mientras duermo 😽",
      lines: [
        "Cada estrella guarda algo que {el} quiere que recuerdes ⭐",
        "Una de ellas dice: «siempre cuidaré de tu corazón». Búscala 💛",
        "Cuando encuentres las 6, se dibuja un corazón. No digo más 🤐"
      ],
      day: [
        "Prrr… tú busca las estrellas, yo sigo durmiendo sobre la luna 💤"
      ],
      night: [
        "Ya es tarde, {ella}… si no puedes dormir, abre la carta de «cuando no puedas dormir» 💌",
        "Shh… a esta hora las estrellas brillan más 🌙"
      ]
    },
    {
      type: "gatoSobres", name: "", section: "#openwhen", side: "left",
      hello: "Miau. Hola, {ella}. Yo cuido estas 6 cartas 💌",
      lines: [
        "Hay una para cuando lo extrañes, otra para cuando estés triste… abre la que necesites 🐾",
        "La de «cuando discutamos» dice: «no es tú contra mí; somos nosotros contra el problema» 🤍",
        "La de «cuando dudes de ti» te compara con tus flores amarillas 🌻",
        "Las que ya abriste quedan marcadas como «leída ♡». Yo me acuerdo de todas 😼"
      ]
    }
  ],

  reasons: [
    "Porque contigo descubrí lo bonito que es tener a alguien frente a quien no necesito aparentar absolutamente nada. Puedo ser el hombre más sensible, el más divertido o incluso el más vulnerable, y seguir sintiendo que estoy exactamente donde quiero estar: a tu lado.",

    "Porque tienes una manera tan particular de hacerme feliz que muchas veces ni siquiera eres consciente de ello. Tu sonrisa, tus ocurrencias, tu mirada y hasta esos pequeños gestos que para ti pasan desapercibidos son precisamente algunas de las cosas que más me hacen quererte. Si pudieras mirarte por un instante a través de mis ojos, entenderías lo extraordinariamente especial que eres para mí.",

    "Porque antes pensaba que los grandes recuerdos necesitaban grandes acontecimientos, hasta que llegaste tú. Ahora entiendo que compartir una comida, escuchar una canción, caminar juntos o simplemente mirarte mientras sonríes puede convertirse en uno de los momentos más bonitos de mi vida. Contigo, lo extraordinario se esconde en lo cotidiano.",

    "Porque en ti he encontrado esa bonita combinación de tranquilidad e ilusión. La tranquilidad de sentirme bien siendo quien soy y la ilusión de querer convertirme en una mejor versión de mí mismo. Me nace esforzarme, crecer y construir un futuro en el que nunca nos falten motivos para sentirnos orgullosos el uno del otro.",

    "Porque cuando pienso en todas las decisiones que tomamos, en los años que vivimos sin conocernos y en los caminos tan diferentes que recorrimos, me parece increíble que la vida haya terminado sentándonos frente a frente. De todas las cosas que pudieron sucederme, qué bendición tan bonita fue que me sucedieras tú.",

    "Porque no solamente quiero compartir contigo esta etapa tan bonita de nuestras vidas. Quiero seguir descubriéndote mientras pasan los años, celebrar la mujer en la que te vas convirtiendo, cuidar nuestros pequeños detalles y encontrar nuevas razones para elegirnos. Porque si hoy me hace tan feliz todo lo que somos, imagínate la ilusión que siento por todo lo que todavía podemos llegar a ser juntos."
  ],

 dreams: [
    "Volver a disfrutar de un concierto juntos, cantar nuestras canciones favoritas, abrazarte en medio de la música y guardar otra noche inolvidable en nuestra historia.",

    "Compartir otra tarde con Milo y Gringo, disfrutar de sus ocurrencias, tomarnos fotografías divertidas y revivir uno de los momentos que más feliz me ha hecho a tu lado.",

    "Ir nuevamente a un Candlelight juntos, disfrutar de la música y compartir otra noche tan especial como aquella en la que escuchamos las canciones de Linkin Park.",

    "Preparar una cena juntos, poner nuestra música favorita, enseñarte a hacer arepas y aprender de ti a cocinar alguno de tus platos favoritos.",

    "Organizar una noche de películas, con mucha canchita, algo rico para comer y toda la tranquilidad de poder disfrutar de nuestra compañía sin mirar el reloj.",

    "Salir a conocer un restaurante nuevo, elegir algo que nunca hayamos probado y convertirlo en otro de esos lugares que recordaremos por haber estado juntos.",

    "Ver un atardecer frente al mar, caminar de tu mano y conversar tranquilamente sobre nuestras vidas, nuestras ocurrencias y los planes que nos hacen ilusión.",

    "Prepararte una cita sorpresa pensando en las cosas que más te gustan, desde el lugar hasta los pequeños detalles, y disfrutar de tu reacción al descubrirla.",

    "Hacer juntos un pequeño viaje de fin de semana, desconectarnos de la rutina y disfrutar de unos días dedicados únicamente a nosotros.",

    "Salir a un karaoke, dedicarnos canciones, cantar sin preocuparnos por cómo sonamos y terminar riéndonos de nuestras interpretaciones.",

    "Recrear una de nuestras primeras fotografías en el mismo lugar donde la tomamos, para recordar cómo comenzó todo y cuánto hemos crecido desde entonces.",

    "Celebrar uno de tus logros con una salida especial, escuchar cómo conseguiste aquello por lo que tanto te esforzaste y decirte personalmente lo orgulloso que estoy de ti.",

    "Conocer juntos algún lugar que tú siempre hayas querido visitar. Me gustaría compartir la emoción de verte cumplir una de tus propias ilusiones.",

    "Crear un álbum físico con nuestras fotografías favoritas, entradas de conciertos, boletos de viajes y pequeños recuerdos que tengan un significado especial para nosotros.",

    "Celebrar nuestro primer aniversario con una cita bonita, recordando nuestras primeras salidas, escuchando nuestras canciones y agradeciéndonos todo lo que hemos compartido.",

    "Volver a abrir esta página juntos después de un tiempo, marcar los pendientes que hayamos cumplido, recordar cada experiencia y escribir una nueva lista con todas las cosas que todavía nos haga ilusión vivir. ♡"
  ],

  starMessages: [
    "De todas las bendiciones que he recibido en mi vida, encontrarte es una de las que más agradezco. Si alguna vez te preguntas qué tan especial eres para mí, quiero que recuerdes que tu existencia hace mucho más bonita la mía. Me siento profundamente afortunado de poder compartir esta etapa de mi vida contigo.",

    "Tu corazón es uno de los regalos más delicados y hermosos que has puesto en mis manos. Quiero cuidarlo con mis palabras, con mis acciones, con mi paciencia y con cada pequeño detalle. Quiero que encuentres en mí la tranquilidad de saber que tus sentimientos siempre serán importantes y que tienes a tu lado a alguien que te quiere muchísimo.",

    "Cuando la vida te regale días maravillosos, quiero celebrarlos contigo. Cuando las cosas se vuelvan difíciles, quiero sostener tu mano con la misma ilusión con la que la sostengo en nuestros mejores momentos. No quiero acompañarte solamente cuando todo sea bonito; quiero caminar contigo también cuando el camino necesite un poquito más de fuerza.",

    "Si pudieras verte por un instante a través de mis ojos, descubrirías a una mujer extraordinaria. Admiro tu esfuerzo, tu perseverancia y esa manera tan tuya de seguir adelante. No necesito que alcances grandes logros para sentirme orgulloso de ti. También admiro esas pequeñas batallas que libras en silencio y que quizás nadie más conoce. Nunca olvides lo maravillosa que eres, mi amor.",

    "Lo que más valoro de nosotros es saber que somos dos personas que, teniendo sus propios sueños y sus propias maneras de ver la vida, han decidido caminar juntas. Quiero que sigamos siendo ese equipo que se escucha, se comprende, se impulsa y encuentra en la felicidad del otro una razón para sonreír. Qué bonito es tener sueños individuales y, al mismo tiempo, construir sueños que lleven nuestros dos nombres.",

    "Si cada momento feliz que he vivido contigo pudiera convertirse en una estrella, seguramente necesitaríamos un cielo mucho más grande para guardarlos todos. Y lo más hermoso es pensar que todavía nos quedan incontables recuerdos por crear. Te quiero muchísimo, mi amor, y si estas seis estrellas pudieran guardar todo lo que siento por ti, créeme que ni siquiera el universo entero sería suficiente."
  ]
};

/* =========================================================
   UTILIDADES
   ========================================================= */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// Detección de pantalla táctil: no depende solo de lo que "declara" el navegador,
// también se activa en el primer toque real (algunos Android se reportan como si tuvieran mouse).
const TOUCH_MQ = window.matchMedia("(hover: none), (pointer: coarse)");
if (TOUCH_MQ.matches) document.documentElement.classList.add("is-touch");
window.addEventListener("touchstart", () => document.documentElement.classList.add("is-touch"), { once: true, passive: true });
const IS_TOUCH = () => document.documentElement.classList.contains("is-touch");
const CAN_HOVER = !TOUCH_MQ.matches && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Bloquear el scroll de fondo al abrir fotos o cartas (en iPhone overflow:hidden no basta)
let lockY = 0, lockCount = 0;
function lockScroll() {
  if (lockCount++ > 0) return;
  lockY = window.scrollY;
  Object.assign(document.body.style, { position: "fixed", top: `-${lockY}px`, left: "0", right: "0", width: "100%" });
}
function unlockScroll() {
  if (lockCount === 0) return;
  if (--lockCount > 0) return;
  Object.assign(document.body.style, { position: "", top: "", left: "", right: "", width: "" });
  window.scrollTo({ top: lockY, behavior: "instant" });
}
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const pad = (n) => String(n).padStart(2, "0");
const PREVIEW = new URLSearchParams(location.search).has("preview");

const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* sin almacenamiento */ }
  }
};

const whenVisible = (el, onIn, onOut, opts = { threshold: 0.1 }) => {
  if (!el || typeof IntersectionObserver === "undefined") { onIn && onIn(); return; }
  new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? onIn && onIn() : onOut && onOut()));
  }, opts).observe(el);
};

/* ---------- Chispas y explosiones ---------- */
const fx = $("#fx");
const SPARK_CHARS = ["✦", "✧", "♥", "•", "✦"];
const SPARK_COLORS = ["var(--gold)", "var(--gold-2)", "var(--rose)"];

function spark(x, y, { char = "✦", dx = 0, dy = 0, size = 12, dur = 900, color, rot } = {}) {
  if (!fx || REDUCED) return;
  const el = document.createElement("span");
  el.className = "spark";
  el.textContent = char;
  el.style.setProperty("--x0", `${x}px`);
  el.style.setProperty("--y0", `${y}px`);
  el.style.setProperty("--x1", `${x + dx}px`);
  el.style.setProperty("--y1", `${y + dy}px`);
  el.style.setProperty("--t", `${dur}ms`);
  el.style.setProperty("--rot", `${rot ?? rand(-180, 180)}deg`);
  el.style.fontSize = `${size}px`;
  if (color) el.style.color = color;
  fx.appendChild(el);
  setTimeout(() => el.remove(), dur + 60);
}

function burst(x, y, count = 18, power = 1) {
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + rand(-0.2, 0.2);
    const d = rand(40, 110) * power;
    spark(x, y, {
      char: pick(SPARK_CHARS),
      dx: Math.cos(a) * d,
      dy: Math.sin(a) * d,
      size: rand(9, 18),
      dur: rand(700, 1200),
      color: pick(SPARK_COLORS)
    });
  }
}

function burstAt(el, count, power) {
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, count, power);
}

function hearts(amount = 36) {
  const layer = $("#confetti");
  if (!layer || REDUCED) return;
  for (let i = 0; i < amount; i++) {
    setTimeout(() => {
      const h = document.createElement("div");
      h.className = "heart";
      h.textContent = pick(["💛", "✨", "🌻", "💛", "⭐"]);
      h.style.left = `${rand(0, 100)}%`;
      h.style.fontSize = `${rand(16, 36)}px`;
      h.style.setProperty("--dx", `${rand(-80, 80)}px`);
      h.style.setProperty("--r", `${rand(-260, 260)}deg`);
      h.style.setProperty("--t", `${rand(2.8, 4.4)}s`);
      layer.appendChild(h);
      setTimeout(() => h.remove(), 4600);
    }, i * 80);
  }
}

function fireworks(times = 7) {
  for (let i = 0; i < times; i++) {
    setTimeout(() => {
      burst(rand(innerWidth * 0.15, innerWidth * 0.85), rand(innerHeight * 0.15, innerHeight * 0.55), 26, 1.6);
    }, i * 380);
  }
}

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================================
     1. CIELO VIVO
        - Cielo base que cambia con la historia (noche → amanecer en
          Machu Picchu y los sueños → noche para el final)
        - Auroras boreales, vía láctea y nebulosas
        - Estrellas de colores en 3 profundidades + estrellas fugaces
        - Montañas de los Andes y sol que salen al amanecer
        - Luces doradas flotando (luciérnagas)
     ========================================================= */
  (function sky() {
    const canvas = $("#sky");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");

    // Capas que mueve la tarjeta gráfica (casi sin costo): cielo, sol, vía láctea, auroras y montañas
    const layers = document.createElement("div");
    layers.id = "skyLayers";
    layers.setAttribute("aria-hidden", "true");
    layers.innerHTML = `<div class="sky-base"></div><div class="sky-sun"><i></i></div>`;
    canvas.parentNode.insertBefore(layers, canvas);
    const baseEl = $(".sky-base", layers), sunEl = $(".sky-sun", layers);
    const hills = document.createElement("div");
    hills.id = "skyHills";
    hills.setAttribute("aria-hidden", "true");
    canvas.parentNode.insertBefore(hills, canvas.nextSibling);
    let lastBase = -1, frameN = 0;
    // Calidad automática: si el celular va lento, pasa a modo ligero
    let lite = false, probeStart = 0, probeFrames = 0;
    const goLite = () => {
      if (lite) return;
      lite = true;
      stars = stars.filter((_, i) => i % 5 < 3).map((st) => ({ ...st, spike: false }));
      bokeh = [];
    };
    const setStyle = (el, prop, val) => { if (el["_" + prop] !== val) { el["_" + prop] = val; el.style[prop] = val; } };
    let W = 0, H = 0, DPR = 1, refH = 0, lastW = 0, lastH = 0;
    let stars = [], shooters = [], nextShoot = 3500, light = false, last = 0;
    let nebula = null, mountains = [], bokeh = [], strips = {};
    let dawn = 0, dawnTarget = 0, anchors = null, anchorsAt = 0, aBuf = null, aCtx = null, aDrawn = false, maxScroll = 1;

    const lerp = (a, b, k) => a + (b - a) * k;
    const smooth = (k) => k * k * (3 - 2 * k);
    const mixRGB = (c1, c2, k) => `rgb(${Math.round(lerp(c1[0], c2[0], k))},${Math.round(lerp(c1[1], c2[1], k))},${Math.round(lerp(c1[2], c2[2], k))})`;

    // Paletas del cielo (arriba, medio, abajo)
    const NIGHT = [[6, 5, 14], [16, 9, 32], [24, 13, 42]];
    const DAWN  = [[18, 12, 44], [74, 34, 84], [214, 112, 108]];

    const DARK_COLORS = [
      { rgb: "255,255,255", w: 40 }, { rgb: "206,222,255", w: 22 }, { rgb: "255,238,210", w: 18 },
      { rgb: "246,214,150", w: 12 }, { rgb: "255,205,222", w: 8 }
    ];
    const LIGHT_COLORS = [{ rgb: "169,119,45", w: 60 }, { rgb: "201,149,63", w: 25 }, { rgb: "182,101,127", w: 15 }];
    const pickColor = (list) => {
      let n = Math.random() * list.reduce((a, c) => a + c.w, 0);
      for (const c of list) { if ((n -= c.w) <= 0) return c.rgb; }
      return list[0].rgb;
    };

    const sprites = {};
    const sprite = (rgb) => {
      if (sprites[rgb]) return sprites[rgb];
      const s = document.createElement("canvas");
      s.width = s.height = 64;
      const g = s.getContext("2d");
      const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grd.addColorStop(0, `rgba(${rgb},1)`);
      grd.addColorStop(0.1, `rgba(${rgb},0.9)`);
      grd.addColorStop(0.28, `rgba(${rgb},0.22)`);
      grd.addColorStop(0.6, `rgba(${rgb},0.05)`);
      grd.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grd;
      g.fillRect(0, 0, 64, 64);
      return (sprites[rgb] = s);
    };
    // Bokeh: círculo suave casi uniforme
    const bokehSprite = (rgb) => {
      const key = "b" + rgb;
      if (sprites[key]) return sprites[key];
      const s = document.createElement("canvas");
      s.width = s.height = 64;
      const g = s.getContext("2d");
      const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grd.addColorStop(0, `rgba(${rgb},0.9)`);
      grd.addColorStop(0.55, `rgba(${rgb},0.55)`);
      grd.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grd;
      g.fillRect(0, 0, 64, 64);
      return (sprites[key] = s);
    };
    // Franja vertical de aurora (se repite a lo ancho)
    const strip = (rgb) => {
      if (strips[rgb]) return strips[rgb];
      const s = document.createElement("canvas");
      s.width = 4; s.height = 256;
      const g = s.getContext("2d");
      const grd = g.createLinearGradient(0, 0, 0, 256);
      grd.addColorStop(0, `rgba(${rgb},0)`);
      grd.addColorStop(0.55, `rgba(${rgb},0.55)`);
      grd.addColorStop(0.8, `rgba(${rgb},1)`);
      grd.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grd;
      g.fillRect(0, 0, 4, 256);
      return (strips[rgb] = s);
    };

    const scrollPos = () => (document.body.style.position === "fixed" ? lockY : window.scrollY);

    /* ---------- estrellas ---------- */
    function makeStars() {
      const n = Math.round(Math.min(340, Math.max(120, (W * refH) / 4200)));
      const list = light ? LIGHT_COLORS : DARK_COLORS;
      stars = Array.from({ length: n }, () => {
        const layer = Math.random();
        const z = layer < 0.55 ? 0.25 : layer < 0.88 ? 0.55 : 1;
        const bright = Math.random() < (z === 1 ? 0.22 : 0.04);
        return {
          nx: Math.random(), ny: Math.random(), z,
          r: bright ? rand(1.3, 2.1) : z === 1 ? rand(0.7, 1.3) : z === 0.55 ? rand(0.45, 0.9) : rand(0.3, 0.6),
          base: z === 1 ? rand(0.75, 1) : z === 0.55 ? rand(0.5, 0.8) : rand(0.3, 0.55),
          ph: Math.random() * Math.PI * 2,
          sp: rand(0.4, 1.6) * (Math.random() < 0.15 ? 2.6 : 1),
          rgb: pickColor(list),
          spike: bright && !light
        };
      });
    }

    /* ---------- vía láctea y nebulosas ---------- */
    function makeNebula() {
      if (light) { if (nebula) nebula.remove(); nebula = null; return; }
      const nw = Math.ceil(W), nh = Math.ceil(refH * 1.6);
      const c = document.createElement("canvas");
      c.width = nw; c.height = nh;
      const g = c.getContext("2d");
      const big = Math.max(nw, nh);
      const x1 = -nw * 0.1, y1 = nh * 0.95, x2 = nw * 1.1, y2 = nh * 0.05;
      const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
      const clouds = [
        ["120,80,190", 0.20], ["229,165,185", 0.13], ["232,199,123", 0.11],
        ["90,110,200", 0.14], ["160,90,170", 0.16], ["229,165,185", 0.10], ["232,199,123", 0.10]
      ];
      clouds.forEach(([rgb, a], i) => {
        const t = (i + 0.5) / clouds.length + rand(-0.06, 0.06);
        const off = rand(-0.08, 0.08) * big;
        const cx = x1 + ux * len * t - uy * off, cy = y1 + uy * len * t + ux * off;
        const rad = rand(0.18, 0.32) * big;
        const grd = g.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grd.addColorStop(0, `rgba(${rgb},${a})`);
        grd.addColorStop(0.5, `rgba(${rgb},${a * 0.45})`);
        grd.addColorStop(1, `rgba(${rgb},0)`);
        g.fillStyle = grd;
        g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
      });
      const dust = Math.round(Math.min(3200, (nw * nh) / 260));
      for (let i = 0; i < dust; i++) {
        const t = Math.random();
        const spread = (Math.random() + Math.random() + Math.random() - 1.5) * 0.11 * big;
        const x = x1 + ux * len * t - uy * spread, y = y1 + uy * len * t + ux * spread;
        g.fillStyle = `rgba(255,${235 + Math.floor(Math.random() * 20)},${215 + Math.floor(Math.random() * 40)},${rand(0.12, 0.6).toFixed(2)})`;
        g.beginPath();
        g.arc(x, y, rand(0.25, 0.85), 0, Math.PI * 2);
        g.fill();
      }
      if (nebula) nebula.remove();
      c.className = "sky-nebula";
      c.style.width = `${nw}px`;
      c.style.height = `${nh}px`;
      layers.appendChild(c);
      nebula = c;
    }

    /* ---------- montañas de los Andes (para el amanecer) ---------- */
    function makeMountains() {
      hills.innerHTML = "";
      mountains = [];
      if (light) return;
      const layers = [
        { hFrac: 0.34, top: [104, 54, 96], bot: [58, 28, 66], rim: "255,190,150", rimA: 0.35, peaks: 5, rough: 0.55, par: 0.25 },
        { hFrac: 0.27, top: [60, 30, 72], bot: [32, 16, 44], rim: "255,170,140", rimA: 0.45, peaks: 7, rough: 0.7, par: 0.5 },
        { hFrac: 0.2, top: [28, 14, 38], bot: [12, 7, 20], rim: "255,160,130", rimA: 0.5, peaks: 9, rough: 0.85, par: 0.8 }
      ];
      layers.forEach((L, li) => {
        const h = Math.ceil(H * L.hFrac * (W < 700 ? 0.62 : 1)), w = Math.ceil(W);
        const c = document.createElement("canvas");
        c.width = w * DPR; c.height = h * DPR;
        const g = c.getContext("2d");
        g.scale(DPR, DPR);
        const fw = Math.max(w, 1100);                       // en pantallas angostas no se "aprietan" los picos
        const f = [rand(1, 2), rand(2.5, 4), rand(6, 9)].map((m) => (m * L.peaks) / fw);
        const ph = [rand(0, 6), rand(0, 6), rand(0, 6)];
        const pts = [];
        for (let x = -10; x <= w + 10; x += 5) {
          const n = 0.55 * Math.abs(Math.sin(x * f[0] + ph[0])) + 0.3 * Math.abs(Math.sin(x * f[1] + ph[1])) * L.rough + 0.15 * Math.sin(x * f[2] + ph[2]) * L.rough;
          pts.push([x, h * (0.95 - 0.8 * Math.min(1, n))]);
        }
        g.beginPath();
        g.moveTo(-10, h);
        pts.forEach(([x, y]) => g.lineTo(x, y));
        g.lineTo(w + 10, h);
        g.closePath();
        const grd = g.createLinearGradient(0, 0, 0, h);
        grd.addColorStop(0, `rgb(${L.top})`);
        grd.addColorStop(1, `rgb(${L.bot})`);
        g.fillStyle = grd;
        g.fill();
        // luz del amanecer en las crestas
        g.beginPath();
        pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
        g.strokeStyle = `rgba(${L.rim},${L.rimA})`;
        g.lineWidth = 1.2;
        g.stroke();
        c.style.height = `${h}px`;
        hills.appendChild(c);
        mountains.push({ c, h, par: L.par });
      });
    }

    /* ---------- luces flotantes ---------- */
    function makeBokeh() {
      const n = W < 640 ? 14 : 28;
      bokeh = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        s: rand(10, W < 640 ? 34 : 50), a: rand(0.04, 0.12),
        vy: rand(-14, -5), sway: rand(10, 30), ph: Math.random() * 6.28, sp: rand(0.2, 0.6),
        rgb: pick(light ? ["201,149,63", "182,101,127", "230,180,120"] : ["246,214,150", "229,165,185", "255,200,150", "200,160,255"])
      }));
    }

    /* ---------- auroras ---------- */
    const AURORAS = [
      { rgb: "120,90,255", y: 0.16, amp: 0.05, f: 0.006, sp: 0.18, h: 0.34, a: 0.18 },
      { rgb: "80,225,190", y: 0.2, amp: 0.055, f: 0.005, sp: 0.14, h: 0.36, a: 0.12 },
      { rgb: "229,120,190", y: 0.24, amp: 0.06, f: 0.0045, sp: -0.12, h: 0.3, a: 0.15 },
      { rgb: "246,200,140", y: 0.3, amp: 0.04, f: 0.008, sp: 0.09, h: 0.22, a: 0.09 }
    ];

    /* ---------- puntos de la historia (para el amanecer) ---------- */
    function refreshAnchors() {
      const top = (sel) => { const el = $(sel); return el ? el.getBoundingClientRect().top + scrollPos() : null; };
      anchors = { trip: top("#trip"), capsule: top("#capsule"), proposal: top("#proposal") };
      maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      anchorsAt = performance.now();
    }
    function dawnFor(sc) {
      if (!anchors || anchors.trip == null || anchors.proposal == null) return 0;
      const a = anchors.trip - H * 0.9, b = anchors.trip + H * 0.1;
      const c = (anchors.capsule != null ? anchors.capsule : anchors.trip + H * 2) - H * 0.3;
      const e = anchors.proposal - H * 0.4;
      if (sc < a) return 0;
      if (sc < b) return smooth((sc - a) / (b - a));
      if (sc < c) return 1;
      if (sc < e) return 1 - smooth((sc - c) / Math.max(1, e - c));
      return 0;
    }

    function resize(force) {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      canvas.width = W * DPR; canvas.height = H * DPR;
      const big = force || W !== lastW || Math.abs(H - lastH) > 160;
      refH = Math.max(refH, H);
      if (big) {
        refH = H;
        makeStars(); makeNebula(); makeMountains(); makeBokeh(); makeMoon();
        if (lite) { lite = false; goLite(); }
        if (!aBuf) { aBuf = document.createElement("canvas"); aBuf.className = "sky-aurora"; layers.appendChild(aBuf); aCtx = aBuf.getContext("2d"); }
        aBuf.width = Math.ceil(W / 4); aBuf.height = Math.ceil((H * 0.75) / 4); aDrawn = false;
        lastBase = -1;
        layers.classList.toggle("is-light", light);
        lastW = W; lastH = H;
      }
      refreshAnchors();
      if (REDUCED) draw(0);
    }

    /* ---------- Luna creciente con halo (se pinta una vez) ---------- */
    let moon = null;
    function makeMoon() {
      const r = Math.max(18, Math.min(W, H) * 0.045);
      const S = Math.ceil(r * 7);
      const c = document.createElement("canvas");
      c.width = c.height = S;
      const g = c.getContext("2d");
      const cx = S / 2, cy = S / 2;
      const halo = g.createRadialGradient(cx, cy, r * 0.8, cx, cy, S / 2);
      halo.addColorStop(0, "rgba(255,236,200,0.35)"); halo.addColorStop(0.4, "rgba(229,165,185,0.10)"); halo.addColorStop(1, "rgba(229,165,185,0)");
      g.fillStyle = halo; g.fillRect(0, 0, S, S);
      const m = document.createElement("canvas");
      m.width = m.height = S;
      const mg = m.getContext("2d");
      const body = mg.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      body.addColorStop(0, "#fffaf0"); body.addColorStop(1, "#f3d9a2");
      mg.fillStyle = body; mg.beginPath(); mg.arc(cx, cy, r, 0, Math.PI * 2); mg.fill();
      mg.fillStyle = "rgba(200,160,110,0.22)";
      [[-0.3, 0.2, 0.18], [0.15, -0.35, 0.12], [0.05, 0.45, 0.1]].forEach(([dx, dy, rr]) => { mg.beginPath(); mg.arc(cx + dx * r, cy + dy * r, rr * r, 0, Math.PI * 2); mg.fill(); });
      mg.globalCompositeOperation = "destination-out";
      mg.beginPath(); mg.arc(cx + r * 0.42, cy - r * 0.18, r * 0.92, 0, Math.PI * 2); mg.fill();
      g.drawImage(m, 0, 0);
      moon = { img: c, S };
    }

    let nextShower = 25000, flares = [], nextFlare = 2000;

    function spawnShooter(delay = 0) {
      const fromLeft = Math.random() < 0.3;
      const ang = fromLeft ? rand(0.25, 0.55) : Math.PI - rand(0.25, 0.55);
      const speed = rand(700, 1100);
      shooters.push({
        x: fromLeft ? rand(-40, W * 0.4) : rand(W * 0.5, W + 40), y: rand(-20, H * 0.35),
        vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed, life: -delay, max: rand(0.7, 1.15), len: rand(90, 170)
      });
    }

    function draw(now) {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (light) return;                       // en modo claro se ve el fondo de día
      if (!lite && !REDUCED && document.body.classList.contains("opened")) {
        if (!probeStart) probeStart = now;
        probeFrames++;
        const el = now - probeStart;
        if (el > 4000) {
          if (probeFrames / (el / 1000) < 40) goLite();
          probeStart = -1e12;          // ya se midió
        }
      }
      const t = now / 1000;
      if (now - anchorsAt > 1500) refreshAnchors();      // las fotos cargan tarde y mueven la página
      const sc = scrollPos();
      dawnTarget = light ? 0 : dawnFor(sc);
      dawn += (dawnTarget - dawn) * (REDUCED ? 1 : 0.04);
      const night = 1 - dawn * 0.65;

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);

      // 1) cielo base y sol: solo se actualizan cuando cambia el amanecer
      if (!light && Math.abs(dawn - lastBase) > 0.004) {
        lastBase = dawn;
        baseEl.style.background = `linear-gradient(to bottom, ${mixRGB(NIGHT[0], DAWN[0], dawn)} 0%, ${mixRGB(NIGHT[1], DAWN[1], dawn)} 55%, ${mixRGB(NIGHT[2], DAWN[2], dawn)} 100%)`;
        setStyle(sunEl, "display", dawn > 0.01 ? "block" : "none");
        sunEl.style.opacity = dawn.toFixed(3);
        sunEl.style.transform = `translate3d(${W * 0.66}px, ${H * (0.92 - 0.12 * dawn)}px, 0)`;
      }

      const maxS = maxScroll;

      // 2) vía láctea (capa que solo se desplaza)
      if (nebula) {
        setStyle(nebula, "transform", `translate3d(0, ${(-(nebula.height - H) * Math.min(1, sc / maxS)).toFixed(0)}px, 0)`);
        setStyle(nebula, "opacity", night.toFixed(2));
      }

      // 3) auroras: lienzo pequeño que el navegador amplía (suave y barato)
      const auroraK = light ? 0.35 : 1 - dawn * 0.8;
      frameN++;
      if (aBuf) setStyle(aBuf, "opacity", auroraK.toFixed(2));
      if (auroraK > 0.02 && aBuf && ((!REDUCED && !lite) || !aDrawn) && frameN % 2 === 0) {
        aDrawn = true;
        const Q = 4, bw = aBuf.width, bh = aBuf.height;
        aCtx.globalCompositeOperation = "source-over";
        aCtx.clearRect(0, 0, bw, bh);
        aCtx.globalCompositeOperation = "lighter";
        for (const A of AURORAS) {
          const st = strip(A.rgb);
          const hh = (H * A.h) / Q;
          for (let xb = -2; xb < bw + 2; xb += 1.5) {
            const x = xb * Q;
            const y = (H * A.y + Math.sin(x * A.f + t * A.sp) * H * A.amp + Math.sin(x * A.f * 2.3 - t * A.sp * 1.7) * H * A.amp * 0.4) / Q;
            const pulse = 0.65 + 0.35 * Math.sin(x * 0.004 + t * 0.5 + A.y * 10);
            aCtx.globalAlpha = A.a * pulse * 0.75;
            aCtx.drawImage(st, xb, y - hh * 0.8, 3, hh);
          }
        }
      }

      // 4) montañas que salen al amanecer (capas que solo se desplazan)
      setStyle(hills, "display", dawn > 0.01 ? "block" : "none");
      if (dawn > 0.01) {
        mountains.forEach((m) => {
          const rise = (1 - smooth(Math.min(1, dawn * 1.15))) * m.h * (0.7 + m.par * 0.5);
          setStyle(m.c, "transform", `translate3d(0, ${rise.toFixed(0)}px, 0)`);
          setStyle(m.c, "opacity", Math.min(1, dawn * 1.4).toFixed(2));
        });
      }

      ctx.globalCompositeOperation = light ? "source-over" : "lighter";

      // luna creciente: solo al inicio de la página, sube y se va al hacer scroll
      if (moon && !light) {
        const my = H * 0.17 - sc * 0.35;
        if (my > -moon.S) {
          ctx.globalCompositeOperation = "source-over";
          ctx.globalAlpha = night;
          ctx.drawImage(moon.img, W * (W < 600 ? 0.8 : 0.84) - moon.S / 2, my - moon.S / 2);
          ctx.globalCompositeOperation = "lighter";
        }
      }

      // 5) estrellas
      for (const s of stars) {
        const y = ((((s.ny * refH) - sc * s.z * 0.1) % refH) + refH) % refH;
        s.px = -999; s.py = y;
        if (y > H + 10) continue;
        const x = s.nx * W;
        s.px = x;
        const tw = 0.55 + 0.45 * Math.sin(t * s.sp + s.ph);
        let a = s.base * tw * night;
        if (light) a *= 0.45;

        const size = s.r * 7;
        ctx.globalAlpha = a;
        ctx.drawImage(sprite(s.rgb), x - size / 2, y - size / 2, size, size);
        if (s.spike) {
          const L = s.r * (5 + 4 * tw);
          ctx.globalAlpha = a * 0.55;
          ctx.strokeStyle = `rgba(${s.rgb},1)`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(x - L, y); ctx.lineTo(x + L, y);
          ctx.moveTo(x, y - L); ctx.lineTo(x, y + L);
          ctx.stroke();
        }
      }

      // destellos: de vez en cuando una estrella brillante "parpadea" con un brillo en cruz
      if (!light && !REDUCED && night > 0.5) {
        if (now > nextFlare) {
          const cand = stars.filter((st) => st.px > -999 && st.py > 0 && st.py < H && st.r > 0.9);
          if (cand.length) flares.push({ s: pick(cand), t0: now, dur: rand(1100, 1700) });
          nextFlare = now + rand(1400, 3200);
        }
        flares = flares.filter((f) => now - f.t0 < f.dur);
        for (const f of flares) {
          const k = (now - f.t0) / f.dur;
          const e = Math.sin(Math.PI * k);
          const x = f.s.px, y = f.s.py, L = 6 + 18 * e;
          ctx.globalAlpha = 0.85 * e;
          ctx.drawImage(sprite(f.s.rgb), x - L * 0.6, y - L * 0.6, L * 1.2, L * 1.2);
          const g1 = ctx.createLinearGradient(x - L, y, x + L, y);
          g1.addColorStop(0, `rgba(${f.s.rgb},0)`); g1.addColorStop(0.5, `rgba(${f.s.rgb},1)`); g1.addColorStop(1, `rgba(${f.s.rgb},0)`);
          const g2 = ctx.createLinearGradient(x, y - L, x, y + L);
          g2.addColorStop(0, `rgba(${f.s.rgb},0)`); g2.addColorStop(0.5, `rgba(${f.s.rgb},1)`); g2.addColorStop(1, `rgba(${f.s.rgb},0)`);
          ctx.globalAlpha = 0.7 * e;
          ctx.lineWidth = 0.9;
          ctx.strokeStyle = g1; ctx.beginPath(); ctx.moveTo(x - L, y); ctx.lineTo(x + L, y); ctx.stroke();
          ctx.strokeStyle = g2; ctx.beginPath(); ctx.moveTo(x, y - L); ctx.lineTo(x, y + L); ctx.stroke();
        }
      }

      // 6) estrellas fugaces (y de vez en cuando, una lluvia de estrellas)
      if (!light && !REDUCED) {
        if (now > nextShoot) { if (dawn < 0.6) spawnShooter(); nextShoot = now + rand(4500, 10000); }
        if (now > nextShower) { if (dawn < 0.4) for (let i = 0; i < 5; i++) spawnShooter(i * 0.18); nextShower = now + rand(40000, 70000); }
        shooters = shooters.filter((s) => s.life < s.max);
        for (const s of shooters) {
          s.life += dt;
          if (s.life < 0) continue;
          s.x += s.vx * dt; s.y += s.vy * dt;
          const a = Math.sin(Math.PI * Math.min(1, s.life / s.max));
          const sp = Math.hypot(s.vx, s.vy);
          const tx = s.x - (s.vx / sp) * s.len, ty = s.y - (s.vy / sp) * s.len;
          const g = ctx.createLinearGradient(s.x, s.y, tx, ty);
          g.addColorStop(0, `rgba(255,246,225,${0.95 * a})`);
          g.addColorStop(0.25, `rgba(246,214,150,${0.45 * a})`);
          g.addColorStop(1, "rgba(246,214,150,0)");
          ctx.globalAlpha = 1;
          ctx.strokeStyle = g;
          ctx.lineCap = "round";
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(tx, ty); ctx.stroke();
          ctx.globalAlpha = a;
          ctx.drawImage(sprite("255,246,225"), s.x - 9, s.y - 9, 18, 18);
        }
      }

      ctx.globalCompositeOperation = "source-over";

      // 8) luces flotantes
      ctx.globalCompositeOperation = light ? "source-over" : "lighter";
      for (const b of bokeh) {
        if (!REDUCED) {
          b.y += b.vy * dt;
          if (b.y < -b.s) { b.y = H + b.s; b.x = Math.random() * W; }
        }
        const x = b.x + Math.sin(t * b.sp + b.ph) * b.sway;
        ctx.globalAlpha = b.a * (0.6 + 0.4 * Math.sin(t * b.sp * 2 + b.ph)) * (light ? 1.2 : 1 + dawn * 0.6);
        ctx.drawImage(bokehSprite(b.rgb), x - b.s / 2, b.y - b.s / 2, b.s, b.s);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    const readTheme = () => { light = document.body.classList.contains("light"); };
    readTheme();
    resize(true);
    window.addEventListener("resize", () => resize(false));
    document.addEventListener("themechange", () => { readTheme(); resize(true); });
    if (!REDUCED) {
      const loop = (now) => { draw(now); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    } else {
      window.addEventListener("scroll", () => draw(performance.now()), { passive: true });
    }
  })();

  /* =========================================================
     1b. FONDO DEL MODO CLARO: un día que avanza con la historia
         mañana en el mar → tarde dorada → Machu Picchu → atardecer en el mar
         + nubes, gaviotas, destellos en el agua y cafés/postres flotando
     ========================================================= */
  (function daySky() {
    const skyCanvas = $("#sky");
    if (!skyCanvas) return;
    const root = document.createElement("div");
    root.id = "daySky";
    root.setAttribute("aria-hidden", "true");
    skyCanvas.parentNode.insertBefore(root, skyCanvas);
    const scenes = [0, 1, 2, 3].map(() => { const c = document.createElement("canvas"); c.className = "day-scene"; root.appendChild(c); return c; });
    const anim = document.createElement("canvas");
    anim.className = "day-anim";
    root.appendChild(anim);
    const actx = anim.getContext("2d");

    let W = 0, H = 0, DPR = 1, lastW = 0, lastH = 0, built = false, running = false, last = 0, anchors = [], anchorsAt = 0;
    let clouds = [], treats = [], gulls = [], sparkles = [], weights = [1, 0, 0, 0];
    const HZ = () => H * 0.74;                                  // línea del horizonte en el mar
    const PLAN = [["#hero", 0], ["#moments", 0], ["#playlist", 1], ["#letter", 1], ["#trip", 2], ["#dreams", 2], ["#capsule", 3], ["#proposal", 3]];
    const isLight = () => document.body.classList.contains("light");

    /* ---------- utilidades de dibujo ---------- */
    const vgrad = (g, y0, y1, stops) => {
      const gr = g.createLinearGradient(0, y0, 0, y1);
      stops.forEach(([o, c]) => gr.addColorStop(o, c));
      return gr;
    };
    const glow = (g, x, y, r, stops) => {
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      stops.forEach(([o, c]) => gr.addColorStop(o, c));
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    };
    const sun = (g, x, y, r, core, mid, halo) => {
      glow(g, x, y, r * 7, [[0, halo], [0.35, halo.replace(/[\d.]+\)$/, "0.12)")], [1, "rgba(255,255,255,0)"]]);
      glow(g, x, y, r * 1.6, [[0, mid], [1, "rgba(255,255,255,0)"]]);
      g.fillStyle = core;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    };
    function sea(g, top, bot, refl) {
      const hz = HZ();
      g.fillStyle = vgrad(g, hz, H, [[0, top], [1, bot]]);
      g.fillRect(0, hz, W, H - hz);
      // bruma del horizonte
      g.fillStyle = vgrad(g, hz - 14, hz + 10, [[0, "rgba(255,255,255,0)"], [0.6, "rgba(255,255,255,0.55)"], [1, "rgba(255,255,255,0)"]]);
      g.fillRect(0, hz - 14, W, 24);
      // olas (líneas suaves que se separan hacia abajo)
      g.lineCap = "round";
      for (let i = 1; i < 16; i++) {
        const k = Math.pow(i / 16, 1.7);
        const y = hz + (H - hz) * k;
        g.strokeStyle = `rgba(255,255,255,${0.12 + 0.25 * k})`;
        g.lineWidth = 0.6 + 1.6 * k;
        const seg = 18 + 60 * k, gap = 30 + 90 * k;
        for (let x = -rand(0, gap); x < W; x += seg + gap * rand(0.6, 1.4)) {
          g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + seg / 2, y - 1.5 - 3 * k, x + seg, y); g.stroke();
        }
      }
      // camino de luz del sol sobre el agua
      if (refl) {
        for (let i = 0; i < 26; i++) {
          const k = i / 26;
          const y = hz + 3 + (H - hz) * Math.pow(k, 1.3);
          const w = refl.w * (0.25 + k * 1.1) * rand(0.5, 1.2);
          g.strokeStyle = refl.color.replace(/[\d.]+\)$/, `${(0.75 - k * 0.45).toFixed(2)})`);
          g.lineWidth = 1.2 + k * 2.4;
          g.beginPath(); g.moveTo(refl.x - w / 2 + rand(-6, 6), y); g.lineTo(refl.x + w / 2 + rand(-6, 6), y); g.stroke();
        }
      }
    }
    const islands = (g, color) => {
      const hz = HZ();
      g.fillStyle = color;
      [[0.06, 0.16, 0.035], [0.13, 0.09, 0.022], [0.9, 0.12, 0.028]].forEach(([cx, w, h]) => {
        g.beginPath();
        g.moveTo(W * (cx - w / 2), hz);
        g.quadraticCurveTo(W * cx, hz - H * h * 2, W * (cx + w / 2), hz);
        g.closePath(); g.fill();
      });
    };

    /* ---------- escena 1: mañana en el mar ---------- */
    function drawMorning(g) {
      g.fillStyle = vgrad(g, 0, HZ(), [[0, "#7cc2ee"], [0.5, "#b8e0f6"], [1, "#f7e8da"]]);
      g.fillRect(0, 0, W, HZ());
      sun(g, W * 0.82, H * 0.15, Math.min(W, H) * 0.045, "#fffdf2", "rgba(255,250,225,0.9)", "rgba(255,244,200,0.45)");
      islands(g, "rgba(120,160,180,0.55)");
      sea(g, "#8fd2e8", "#62b4d4", { x: W * 0.82, w: W * 0.08, color: "rgba(255,255,240,0.7)" });
    }

    /* ---------- escena 2: tarde dorada ---------- */
    function drawAfternoon(g) {
      g.fillStyle = vgrad(g, 0, HZ(), [[0, "#93cdee"], [0.45, "#d7ecf5"], [1, "#ffdcb8"]]);
      g.fillRect(0, 0, W, HZ());
      sun(g, W * 0.68, H * 0.44, Math.min(W, H) * 0.05, "#fff3d0", "rgba(255,226,170,0.9)", "rgba(255,206,140,0.5)");
      islands(g, "rgba(150,140,160,0.45)");
      sea(g, "#a8d9e3", "#7fbfd2", { x: W * 0.68, w: W * 0.12, color: "rgba(255,226,160,0.75)" });
    }

    /* ---------- escena 3: Machu Picchu ---------- */
    function ridge(g, pts, fill, rim) {
      g.beginPath();
      g.moveTo(pts[0][0], H);
      pts.forEach(([x, y]) => g.lineTo(x, y));
      g.lineTo(pts[pts.length - 1][0], H);
      g.closePath();
      g.fillStyle = fill; g.fill();
      if (rim) {
        g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
        g.strokeStyle = rim; g.lineWidth = 1.2; g.stroke();
      }
    }
    function jagged(y0, amp, n, seed) {
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const x = (W * i) / n;
        const y = y0 - amp * (0.5 + 0.5 * Math.sin(i * 1.7 + seed) * Math.cos(i * 0.6 + seed * 2)) - amp * 0.3 * Math.random();
        pts.push([x, y]);
      }
      return pts;
    }
    function drawMachu(g) {
      const small = W < 640;
      const u = small ? W / 680 : Math.min(W, H * 1.5) / 1000;   // unidad de detalle (no se estira ni se encoge de más)
      const cx = small ? W * 0.58 : W * 0.56;          // eje de la composición
      const R = (a, b) => a + Math.random() * (b - a);

      // ---------- cielo ----------
      g.fillStyle = vgrad(g, 0, H, [[0, "#8fcdf2"], [0.38, "#c9e8f7"], [0.62, "#eef6f6"], [1, "#f4ecdf"]]);
      g.fillRect(0, 0, W, H);
      sun(g, W * 0.14, H * 0.13, Math.min(W, H) * 0.04, "#fffdf2", "rgba(255,250,225,0.9)", "rgba(255,244,210,0.35)");

      // ---------- cordillera lejana: picos andinos azulados ----------
      const peaks = (y0, h, n, col, rim, seed) => {
        const pts = [[-20, y0]];
        for (let i = 0; i <= n; i++) {
          const x = (W * i) / n + R(-W / n / 3, W / n / 3);
          pts.push([x - W / n / 2.2, y0 - h * R(0.15, 0.45)]);
          pts.push([x, y0 - h * R(0.55, 1) * (0.7 + 0.3 * Math.sin(i * 1.3 + seed))]);
        }
        pts.push([W + 20, y0]);
        ridge(g, pts, col, rim);
      };
      peaks(H * 0.5, H * 0.2, small ? 6 : 10, "rgba(170,192,214,0.95)", "rgba(255,255,255,0.6)", 1);
      // nieve en algunos picos lejanos
      peaks(H * 0.53, H * 0.12, small ? 7 : 12, "rgba(150,176,186,0.95)", "rgba(255,255,255,0.45)", 3);
      g.fillStyle = vgrad(g, H * 0.42, H * 0.6, [[0, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,0.6)"]]);
      g.fillRect(0, H * 0.42, W, H * 0.18);

      // ---------- montañas verdes que encierran el valle ----------
      const mtn = (pts, top, bot) => {
        const p = new Path2D();
        p.moveTo(pts[0][0], H);
        pts.forEach(([x, y], i) => (i === 0 ? p.lineTo(x, y) : p.lineTo(x, y)));
        p.lineTo(pts[pts.length - 1][0], H);
        p.closePath();
        g.fillStyle = vgrad(g, Math.min(...pts.map((q) => q[1])), H * 0.8, [[0, top], [1, bot]]);
        g.fill(p);
        return p;
      };
      const forest = (p, n, tones, y0, y1, x0, x1) => {
        g.save(); g.clip(p);
        for (let i = 0; i < n; i++) {
          const x = R(x0, x1), y = R(y0, y1);
          g.fillStyle = `rgba(${pick(tones)},${R(0.1, 0.26).toFixed(2)})`;
          g.beginPath(); g.ellipse(x, y, R(1, 2.6) * u * 1.3, R(0.8, 1.8) * u * 1.3, R(0, 3), 0, Math.PI * 2); g.fill();
        }
        g.restore();
      };
      // izquierda (ladera de la montaña Machu Picchu)
      const leftM = mtn([[-20, H * 0.42], [W * 0.06, H * 0.45], [W * 0.16, H * 0.52], [W * 0.24, H * 0.6], [cx - 300 * u, H * 0.68]], "#86ad8a", "#a7c7a2");
      forest(leftM, 420, ["70,115,80", "95,140,95", "60,100,72"], H * 0.42, H * 0.7, -20, cx - 280 * u);
      // derecha: el Putucusi, redondeado y empinado, con la carretera en zigzag
      const putu = mtn([[cx + 210 * u, H * 0.7], [cx + 300 * u, H * 0.52], [cx + 380 * u, H * 0.43], [cx + 470 * u, H * 0.41], [cx + 560 * u, H * 0.47], [W + 20, H * 0.5]], "#7ea585", "#9fc29e");
      forest(putu, 460, ["70,115,80", "95,140,95", "60,100,72"], H * 0.41, H * 0.72, cx + 200 * u, W + 20);
      g.save(); g.clip(putu);
      g.strokeStyle = "rgba(225,214,190,0.5)"; g.lineWidth = 1.1 * u; g.lineJoin = "round";
      g.beginPath();
      let zx = cx + 340 * u, zy = H * 0.665;
      g.moveTo(zx, zy);
      for (let i = 0; i < 7; i++) {
        const nx = zx + (i % 2 ? -1 : 1) * R(45, 70) * u, ny = zy - R(11, 17) * u;
        g.quadraticCurveTo((zx + nx) / 2, zy - 2 * u, nx, ny);
        zx = nx; zy = ny;
      }
      g.stroke();
      g.restore();

      // neblina del cañón del Urubamba
      g.fillStyle = vgrad(g, H * 0.6, H * 0.75, [[0, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,0.7)"], [1, "rgba(255,255,255,0)"]]);
      g.fillRect(0, H * 0.6, W, H * 0.15);

      // ---------- Huayna Picchu (y Huchuy Picchu a su izquierda) ----------
      const hbase = H * 0.66, hw = small ? W * 0.34 : 250 * u, hx = cx + (small ? 40 : 95) * u;
      const htop = hbase - Math.min(H * 0.46, hw * 1.75);       // proporción real del pico, también en celular
      const yk = (k) => htop + (hbase - htop) * k;
      const huchuy = new Path2D();
      huchuy.moveTo(hx - hw * 1.25, hbase);
      huchuy.bezierCurveTo(hx - hw * 1.1, H * 0.57, hx - hw * 0.92, H * 0.5, hx - hw * 0.78, H * 0.53);
      huchuy.bezierCurveTo(hx - hw * 0.66, H * 0.56, hx - hw * 0.6, H * 0.6, hx - hw * 0.5, hbase);
      huchuy.closePath();
      g.fillStyle = vgrad(g, H * 0.5, hbase, [[0, "#7ba381"], [1, "#98bb97"]]);
      g.fill(huchuy);
      forest(huchuy, 110, ["70,115,80", "95,140,95"], H * 0.5, hbase, hx - hw * 1.3, hx - hw * 0.45);

      const hp = new Path2D();
      hp.moveTo(hx - hw * 0.62, hbase);
      hp.bezierCurveTo(hx - hw * 0.5, yk(0.78), hx - hw * 0.34, yk(0.52), hx - hw * 0.24, yk(0.3));
      hp.bezierCurveTo(hx - hw * 0.17, yk(0.13), hx - hw * 0.08, htop, hx, htop);
      hp.bezierCurveTo(hx + hw * 0.08, htop, hx + hw * 0.16, yk(0.11), hx + hw * 0.22, yk(0.28));
      hp.bezierCurveTo(hx + hw * 0.32, yk(0.54), hx + hw * 0.5, yk(0.8), hx + hw * 0.78, hbase);
      hp.closePath();
      g.fillStyle = vgrad(g, htop, hbase, [[0, "#6e9a78"], [0.5, "#7ea887"], [1, "#9cbf9b"]]);
      g.fill(hp);
      g.save(); g.clip(hp);
      // cara en sombra (lado derecho)
      g.fillStyle = "rgba(45,85,60,0.25)";
      g.beginPath(); g.moveTo(hx + hw * 0.02, htop); g.bezierCurveTo(hx + hw * 0.1, yk(0.26), hx + hw * 0.2, yk(0.6), hx + hw * 0.16, hbase); g.lineTo(hx + hw, hbase); g.lineTo(hx + hw, htop); g.closePath(); g.fill();
      // roca gris asomando entre la vegetación
      g.strokeStyle = "rgba(150,150,140,0.35)"; g.lineWidth = 2 * u; g.lineCap = "round";
      for (let i = 0; i < 18; i++) {
        const x = hx + R(-hw * 0.3, hw * 0.35), y = R(htop + 20 * u, hbase - 30 * u);
        g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + R(-3, 3) * u, y + 12 * u, x + R(-6, 6) * u, y + R(14, 30) * u); g.stroke();
      }
      g.restore();
      forest(hp, 520, ["55,100,70", "80,130,85", "65,115,78", "100,150,100"], htop + 10 * u, hbase, hx - hw * 0.7, hx + hw * 0.8);
      // terrazas diminutas en la cima del Huayna Picchu
      for (let i = 0; i < 4; i++) {
        const y = htop + (10 + i * 7) * u;
        g.strokeStyle = "rgba(200,195,180,0.75)"; g.lineWidth = 1.4 * u;
        g.beginPath(); g.moveTo(hx - (14 + i * 6) * u, y); g.lineTo(hx + (12 + i * 5) * u, y + 1.5 * u); g.stroke();
      }
      // nube abrazando el pico
      glow(g, hx - hw * 0.15, yk(0.45), 70 * u, [[0, "rgba(255,255,255,0.75)"], [1, "rgba(255,255,255,0)"]]);
      glow(g, hx + hw * 0.1, yk(0.52), 55 * u, [[0, "rgba(255,255,255,0.6)"], [1, "rgba(255,255,255,0)"]]);

      // ---------- la cresta de la ciudadela ----------
      const ry = H * 0.655;
      const ridgeP = new Path2D();
      ridgeP.moveTo(-20, H);
      ridgeP.lineTo(-20, ry + 90 * u);
      ridgeP.bezierCurveTo(cx - 400 * u, ry + 60 * u, cx - 260 * u, ry + 6 * u, cx - 120 * u, ry - 4 * u);
      ridgeP.bezierCurveTo(cx - 40 * u, ry - 6 * u, cx + 120 * u, ry - 2 * u, cx + 230 * u, ry + 10 * u);
      ridgeP.bezierCurveTo(cx + 320 * u, ry + 30 * u, cx + 420 * u, ry + 70 * u, W + 20, ry + 100 * u);
      ridgeP.lineTo(W + 20, H);
      ridgeP.closePath();
      g.fillStyle = vgrad(g, ry - 10 * u, H, [[0, "#a3c59a"], [1, "#c3dbb7"]]);
      g.fill(ridgeP);
      forest(ridgeP, 160, ["90,135,90", "110,155,105"], ry + 30 * u, H * 0.85, -20, W + 20);

      // la gran plaza
      g.fillStyle = "#b9de8f";
      g.beginPath(); g.ellipse(cx + 10 * u, ry + 12 * u, 85 * u, 9 * u, 0.02, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#a6d07c";
      g.beginPath(); g.ellipse(cx + 10 * u, ry + 24 * u, 70 * u, 6 * u, 0, 0, Math.PI * 2); g.fill();

      // ---------- edificios de piedra (granito gris, hastiales, ventanas trapezoidales) ----------
      const stone = (x, y, bw, bh, opts = {}) => {
        const gable = opts.gable, thatch = opts.thatch;
        const gh = bw * 0.42;
        // muro
        g.fillStyle = opts.shade ? "#bdb6a8" : "#d2ccbf";
        g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - bh);
        if (gable || thatch) g.lineTo(x + bw / 2, y - bh - gh);
        g.lineTo(x + bw, y - bh); g.lineTo(x + bw, y); g.closePath(); g.fill();
        // juntas de piedra
        g.strokeStyle = "rgba(120,110,95,0.28)"; g.lineWidth = 0.6;
        for (let k = 1; k < 4; k++) { const yy = y - (bh * k) / 4; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + bw, yy); g.stroke(); }
        // ventanas / puertas trapezoidales incas
        g.fillStyle = "rgba(70,62,55,0.6)";
        const nw = Math.max(1, Math.round(bw / (14 * u)));
        for (let k = 0; k < nw; k++) {
          const wx = x + ((k + 0.5) * bw) / nw, ww = 3.4 * u, wh = Math.min(bh * 0.55, 8 * u);
          g.beginPath(); g.moveTo(wx - ww / 2, y - bh * 0.25); g.lineTo(wx - ww / 2.8, y - bh * 0.25 - wh); g.lineTo(wx + ww / 2.8, y - bh * 0.25 - wh); g.lineTo(wx + ww / 2, y - bh * 0.25); g.closePath(); g.fill();
        }
        // borde superior iluminado
        g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 0.8;
        g.beginPath(); g.moveTo(x, y - bh); if (gable || thatch) g.lineTo(x + bw / 2, y - bh - gh); g.lineTo(x + bw, y - bh); g.stroke();
        // techo de paja (las casitas reconstruidas)
        if (thatch) {
          g.fillStyle = "#b88e55";
          g.beginPath(); g.moveTo(x - 3 * u, y - bh + 1); g.lineTo(x + bw / 2, y - bh - gh - 4 * u); g.lineTo(x + bw + 3 * u, y - bh + 1); g.closePath(); g.fill();
          g.strokeStyle = "rgba(120,85,40,0.5)"; g.lineWidth = 0.7;
          for (let k = 0; k < 6; k++) { const t2 = k / 6; g.beginPath(); g.moveTo(x + bw / 2, y - bh - gh - 4 * u); g.lineTo(x - 3 * u + (bw + 6 * u) * t2, y - bh + 1); g.stroke(); }
        }
      };
      // fila trasera (sector de templos y residencias, sobre la cresta)
      const backRow = [];
      for (let x = cx - 240 * u; x < cx + 230 * u;) {
        const bw = R(18, 34) * u, bh = R(9, 15) * u;
        if (Math.abs(x + bw / 2 - (cx + 10 * u)) > 95 * u) backRow.push([x, bw, bh]);
        x += bw + R(2, 7) * u;
      }
      backRow.forEach(([x, bw, bh], i) => stone(x, ry + 2 * u, bw, bh, { gable: Math.random() < 0.55, shade: i % 3 === 0 }));
      // filas escalonadas bajando por la ladera
      [[ry + 30 * u, 0.85], [ry + 54 * u, 0.7]].forEach(([y, span]) => {
        for (let x = cx - 230 * u * span; x < cx + 220 * u * span;) {
          const bw = R(16, 28) * u, bh = R(8, 12) * u;
          stone(x, y, bw, bh, { gable: Math.random() < 0.4, shade: Math.random() < 0.3 });
          x += bw + R(6, 16) * u;
        }
        // muro de terraza bajo cada fila
        g.fillStyle = "rgba(180,172,158,0.9)";
        g.fillRect(cx - 240 * u * span, y, 470 * u * span, 2.5 * u);
      });
      // casitas con techo de paja (como la Casa del Guardián)
      stone(cx - 285 * u, ry + 40 * u, 26 * u, 12 * u, { thatch: true });
      stone(cx + 205 * u, ry + 20 * u, 24 * u, 11 * u, { thatch: true });
      stone(cx - 120 * u, ry - 2 * u, 22 * u, 13 * u, { thatch: true });

      // ---------- terrazas agrícolas en primer plano ----------
      const tx0 = -20, tx1 = cx - 60 * u;
      for (let i = 0; i < 13; i++) {
        const y = ry + 72 * u + i * 13 * u;
        const bend = 10 * u + i * 1.5 * u;
        g.fillStyle = i % 2 ? "#9fcf84" : "#acd893";
        g.beginPath(); g.moveTo(tx0, y); g.quadraticCurveTo((tx0 + tx1) / 2, y - bend, tx1 + i * 14 * u, y + 6 * u);
        g.lineTo(tx1 + i * 14 * u, y + 13 * u); g.quadraticCurveTo((tx0 + tx1) / 2, y + 13 * u - bend, tx0, y + 13 * u); g.closePath(); g.fill();
        // muro de piedra de la terraza
        g.strokeStyle = "rgba(150,140,125,0.85)"; g.lineWidth = 2.6 * u;
        g.beginPath(); g.moveTo(tx0, y + 13 * u); g.quadraticCurveTo((tx0 + tx1) / 2, y + 13 * u - bend, tx1 + i * 14 * u, y + 19 * u); g.stroke();
        g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 0.8;
        g.beginPath(); g.moveTo(tx0, y + 11.5 * u); g.quadraticCurveTo((tx0 + tx1) / 2, y + 11.5 * u - bend, tx1 + i * 14 * u, y + 17.5 * u); g.stroke();
      }
      // terrazas del lado derecho, bajo la ciudadela
      for (let i = 0; i < 9; i++) {
        const y = ry + 70 * u + i * 12 * u;
        const xa = cx + (60 - i * 6) * u, xb = W + 20;
        const bend = 8 * u + i * 1.2 * u;
        g.fillStyle = i % 2 ? "#a2cf88" : "#b1da98";
        g.beginPath(); g.moveTo(xa, y + 4 * u); g.quadraticCurveTo((xa + xb) / 2, y - bend, xb, y + 6 * u);
        g.lineTo(xb, y + 18 * u); g.quadraticCurveTo((xa + xb) / 2, y + 12 * u - bend, xa, y + 16 * u); g.closePath(); g.fill();
        g.strokeStyle = "rgba(150,140,125,0.8)"; g.lineWidth = 2.2 * u;
        g.beginPath(); g.moveTo(xa, y + 16 * u); g.quadraticCurveTo((xa + xb) / 2, y + 12 * u - bend, xb, y + 18 * u); g.stroke();
      }

      // ---------- llamas pastando ----------
      const llama = (x, y, s, col, dir = 1) => {
        g.save(); g.translate(x, y); g.scale(dir * s * u, s * u);
        g.fillStyle = col;
        g.beginPath(); g.ellipse(0, 0, 9, 5, 0, 0, Math.PI * 2); g.fill();                    // cuerpo
        g.fillRect(-7, 3, 2.2, 8); g.fillRect(-3, 3, 2.2, 8); g.fillRect(3, 3, 2.2, 8); g.fillRect(6.5, 3, 2.2, 8);   // patas
        g.beginPath(); g.moveTo(6, -3); g.lineTo(9.5, -15); g.lineTo(12.5, -15); g.lineTo(10, -2); g.closePath(); g.fill();  // cuello
        g.beginPath(); g.ellipse(12.5, -15.5, 3.6, 2.4, 0.2, 0, Math.PI * 2); g.fill();         // cabeza
        g.beginPath(); g.moveTo(10.5, -17); g.lineTo(10.2, -21); g.lineTo(11.8, -17.5); g.closePath(); g.fill();   // orejas
        g.beginPath(); g.moveTo(12.5, -17.5); g.lineTo(12.6, -21.5); g.lineTo(13.9, -17.6); g.closePath(); g.fill();
        g.beginPath(); g.ellipse(-9.5, -1.5, 2, 3, -0.5, 0, Math.PI * 2); g.fill();            // cola
        g.restore();
      };
      llama(W * 0.12, ry + 128 * u, 1.5, "#f6f1e8", 1);
      llama(W * 0.19, ry + 152 * u, 1.35, "#b88a62", -1);
      if (!small) llama(cx + 190 * u, ry + 88 * u, 1.1, "#efe6d6", 1);

      // ---------- neblina y base clara para que el texto se lea bien ----------
      g.fillStyle = vgrad(g, ry + 40 * u, ry + 110 * u, [[0, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,0.22)"], [1, "rgba(255,255,255,0)"]]);
      g.fillRect(0, ry + 40 * u, W, 70 * u);
      g.fillStyle = vgrad(g, H * 0.84, H, [[0, "rgba(251,244,236,0)"], [1, "rgba(251,244,236,0.85)"]]);
      g.fillRect(0, H * 0.84, W, H * 0.16);
    }

    /* ---------- escena 4: atardecer en el mar ---------- */
    function drawSunset(g) {
      g.fillStyle = vgrad(g, 0, HZ(), [[0, "#f2bfd8"], [0.4, "#ffc9b0"], [0.8, "#ffdca0"], [1, "#ffe7b4"]]);
      g.fillRect(0, 0, W, HZ());
      const r = Math.min(W, H) * 0.085;
      sun(g, W * 0.5, HZ() + r * 0.15, r, "#ffb36b", "rgba(255,190,120,0.9)", "rgba(255,170,110,0.55)");
      islands(g, "rgba(170,110,140,0.45)");
      sea(g, "#f4baa6", "#e7a9b8", { x: W * 0.5, w: W * 0.2, color: "rgba(255,214,140,0.85)" });
    }

    /* ---------- nubes (sprites) ---------- */
    const cloudSprite = (tint) => {
      const c = document.createElement("canvas");
      const w = 260, h = 110;
      c.width = w; c.height = h;
      const g = c.getContext("2d");
      const blobs = [[60, 70, 34], [100, 52, 44], [150, 58, 40], [190, 72, 30], [125, 78, 38], [80, 82, 26], [170, 84, 26]];
      g.fillStyle = tint;
      blobs.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); });
      g.globalCompositeOperation = "source-atop";
      g.fillStyle = vgrad(g, 20, 110, [[0, "rgba(255,255,255,0)"], [1, "rgba(150,170,200,0.22)"]]);
      g.fillRect(0, 0, w, h);
      return c;
    };
    let CLOUD_W = null, CLOUD_P = null;

    /* ---------- cafés y postres (ilustraciones SVG) ---------- */
    const TREAT_SVGS = {
      latte: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M24 14c-2-3 2-5 0-8M32 13c-2-3 2-5 0-8M40 14c-2-3 2-5 0-8" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/><ellipse cx="32" cy="54" rx="24" ry="5" fill="#f3e6da"/><path d="M14 24h36l-4 22a8 8 0 0 1-8 7H26a8 8 0 0 1-8-7z" fill="#fffaf4" stroke="#e3cdb8" stroke-width="1.4"/><path d="M50 28c8 0 8 12-1 12" stroke="#e3cdb8" stroke-width="3.2" fill="none"/><ellipse cx="32" cy="24" rx="18" ry="4.6" fill="#b9805a"/><path d="M32 27.4c-3.6-2.4-3.6-4.6-1.6-5.2 1-.3 1.6.4 1.6.9 0-.5.6-1.2 1.6-.9 2 .6 2 2.8-1.6 5.2z" fill="#f6e3cc"/></svg>',
      togo: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M19 16h26l-3 42H22z" fill="#fffaf4" stroke="#e3cdb8" stroke-width="1.4"/><path d="M20.5 30h23l-1.2 16H21.7z" fill="#c98f5a"/><path d="M26 38c0-3 5-3 6 0 1-3 6-3 6 0 0 3-6 6-6 6s-6-3-6-6z" fill="#f6e3cc"/><path d="M16 11h32l-1 6H17z" fill="#8a5a3c"/><path d="M22 6h20l2 5H20z" fill="#a46c48"/><path d="M28 6c0-2 8-2 8 0" stroke="#7a4c30" stroke-width="2" fill="none"/></svg>',
      espresso: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M26 22c-2-3 2-5 0-8M34 22c-2-3 2-5 0-8" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/><ellipse cx="32" cy="50" rx="22" ry="5" fill="#efe1d2"/><ellipse cx="32" cy="48.5" rx="15" ry="3" fill="#e3cdb8"/><path d="M19 28h26l-3 14a6 6 0 0 1-6 5h-8a6 6 0 0 1-6-5z" fill="#ffffff" stroke="#e3cdb8" stroke-width="1.4"/><path d="M45 31c6 0 6 9-1 9" stroke="#e3cdb8" stroke-width="3" fill="none"/><ellipse cx="32" cy="28" rx="13" ry="3.4" fill="#6b3f22"/><ellipse cx="29" cy="27.4" rx="5" ry="1.2" fill="#c7915e" opacity=".8"/></svg>',
      iced: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M38 4l-6 20" stroke="#e5a5b9" stroke-width="3" stroke-linecap="round"/><path d="M18 18h28l-3 38a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4z" fill="#e9f6fb" stroke="#bfdbe6" stroke-width="1.4"/><path d="M19.6 32h24.8l-1.6 24a4 4 0 0 1-4 4H25.2a4 4 0 0 1-4-4z" fill="#b9825a"/><path d="M19 26h26v6H19.5z" fill="#f6e3cc"/><rect x="24" y="35" width="7" height="7" rx="1.5" fill="#ffffff" opacity=".6" transform="rotate(-12 27 38)"/><rect x="33" y="40" width="7" height="7" rx="1.5" fill="#ffffff" opacity=".5" transform="rotate(10 36 43)"/><path d="M22 22h3v34" stroke="#ffffff" stroke-width="1.6" opacity=".6"/></svg>',
      beans: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><ellipse cx="24" cy="34" rx="11" ry="15" fill="#7a4a2a" transform="rotate(-25 24 34)"/><path d="M19 22c6 6 6 18 9 24" stroke="#4e2d18" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="42" cy="30" rx="10" ry="14" fill="#8d5733" transform="rotate(20 42 30)"/><path d="M44 18c-5 6-3 17-6 23" stroke="#5a341c" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="28" rx="3" ry="5" fill="#ffffff" opacity=".18" transform="rotate(-25 20 28)"/></svg>'
    };
    const treatImgs = {};
    Object.entries(TREAT_SVGS).forEach(([k, svg]) => {
      const img = new Image();
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      treatImgs[k] = img;
    });

    function makeMovers() {
      const small = W < 640;
      CLOUD_W = CLOUD_W || cloudSprite("#ffffff");
      CLOUD_P = CLOUD_P || cloudSprite("#ffe3dc");
      clouds = Array.from({ length: small ? 5 : 8 }, () => ({
        x: rand(-200, W), y: rand(H * 0.05, H * 0.42), s: rand(0.55, 1.25) * (small ? 0.7 : 1), v: rand(6, 16), a: rand(0.65, 0.95)
      }));
      const kinds = Object.keys(TREAT_SVGS);
      treats = Array.from({ length: small ? 3 : 5 }, (_, i) => ({
        k: kinds[i % kinds.length], x: rand(0, W), y: rand(0, H), s: rand(40, 64) * (small ? 0.75 : 1),
        vy: -rand(9, 18), sway: rand(10, 24), sp: rand(0.3, 0.7), ph: rand(0, 6.28), rot: rand(-0.25, 0.25), a: rand(0.6, 0.85)
      }));
      gulls = Array.from({ length: 3 }, () => ({ x: rand(-100, W), y: rand(H * 0.18, H * 0.45), v: rand(18, 30), s: rand(0.7, 1.2), ph: rand(0, 6) }));
      const hz = HZ();
      sparkles = Array.from({ length: small ? 22 : 40 }, () => ({ x: rand(0, W), y: rand(hz + 6, H), ph: rand(0, 6.28), sp: rand(1.5, 3.5), s: rand(4, 9) }));
    }

    function build() {
      DPR = Math.min(window.devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight;
      [drawMorning, drawAfternoon, drawMachu, drawSunset].forEach((fn, i) => {
        const c = scenes[i];
        c.width = Math.ceil(W * DPR); c.height = Math.ceil(H * DPR);
        const g = c.getContext("2d");
        g.setTransform(DPR, 0, 0, DPR, 0, 0);
        fn(g);
      });
      makeMovers();
      lastW = W; lastH = H; built = true;
    }

    function measure() {
      anchors = PLAN.map(([sel, sc]) => {
        const el = $(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { y: r.top + window.scrollY + r.height / 2, sc };
      }).filter(Boolean).sort((a, b) => a.y - b.y);
      anchorsAt = performance.now();
    }

    function scenePos() {
      const sc = document.body.style.position === "fixed" ? lockY : window.scrollY;
      const y = sc + H * 0.5;
      if (!anchors.length || y <= anchors[0].y) return anchors.length ? anchors[0].sc : 0;
      for (let i = 0; i < anchors.length - 1; i++) {
        const a = anchors[i], b = anchors[i + 1];
        if (y <= b.y) { const k = (y - a.y) / Math.max(1, b.y - a.y); return a.sc + (b.sc - a.sc) * (k * k * (3 - 2 * k)); }
      }
      return anchors[anchors.length - 1].sc;
    }

    function applyScenes(pos) {
      const base = Math.min(3, Math.floor(pos)), frac = pos - base;
      weights = [0, 0, 0, 0];
      weights[base] = 1 - frac;
      if (base < 3) weights[base + 1] = frac;
      scenes.forEach((c, i) => {
        const op = i === base ? 1 : i === base + 1 ? frac : 0;
        const v = op.toFixed(3);
        if (c._op !== v) { c._op = v; c.style.opacity = v; c.style.zIndex = i === base ? 1 : 2; }
      });
    }

    function frame(now) {
      if (!running) return;
      if (!isLight()) { running = false; return; }   // en modo noche no trabaja
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const t = now / 1000;
      if (now - anchorsAt > 1500) measure();
      applyScenes(scenePos());
      const seaW = weights[0] + weights[1] + weights[3];
      const sunsetW = weights[3];

      actx.setTransform(DPR, 0, 0, DPR, 0, 0);
      actx.clearRect(0, 0, W, H);

      // nubes (blancas de día, durazno al atardecer)
      for (const c of clouds) {
        if (!REDUCED) { c.x += c.v * dt; if (c.x > W + 40) { c.x = -260 * c.s - 40; c.y = rand(H * 0.05, H * 0.42); } }
        const w = 260 * c.s, h = 110 * c.s;
        actx.globalAlpha = c.a * (1 - sunsetW * 0.7) * (1 - weights[2] * 0.25);
        actx.drawImage(CLOUD_W, c.x, c.y, w, h);
        if (sunsetW > 0.02) { actx.globalAlpha = c.a * sunsetW; actx.drawImage(CLOUD_P, c.x, c.y, w, h); }
      }

      // gaviotas sobre el mar
      if (seaW > 0.05) {
        actx.strokeStyle = "rgba(80,90,110,1)";
        actx.lineWidth = 1.6;
        actx.lineCap = "round";
        for (const b of gulls) {
          if (!REDUCED) { b.x += b.v * dt; if (b.x > W + 60) { b.x = -60; b.y = rand(H * 0.18, H * 0.45); } }
          const flap = Math.sin(t * 5 + b.ph) * 4 * b.s, wspan = 11 * b.s;
          actx.globalAlpha = 0.55 * seaW;
          actx.beginPath();
          actx.moveTo(b.x - wspan, b.y - flap);
          actx.quadraticCurveTo(b.x - wspan / 2, b.y - 4 * b.s - flap / 2, b.x, b.y);
          actx.quadraticCurveTo(b.x + wspan / 2, b.y - 4 * b.s - flap / 2, b.x + wspan, b.y - flap);
          actx.stroke();
        }
      }

      // destellos sobre el agua
      if (seaW > 0.05) {
        actx.fillStyle = sunsetW > 0.5 ? "rgba(255,236,190,1)" : "rgba(255,255,255,1)";
        for (const s of sparkles) {
          const k = Math.max(0, Math.sin(t * s.sp + s.ph));
          if (k < 0.2) continue;
          actx.globalAlpha = k * 0.9 * seaW;
          const L = s.s * k;
          actx.fillRect(s.x - L / 2, s.y - 0.6, L, 1.2);
          actx.fillRect(s.x - 0.6, s.y - L / 3, 1.2, (L * 2) / 3);
        }
      }

      // cafés y postres flotando
      for (const tr of treats) {
        if (!REDUCED) {
          tr.y += tr.vy * dt;
          if (tr.y < -tr.s - 20) { tr.y = H + tr.s + rand(0, 80); tr.x = rand(0, W); }
        }
        const img = treatImgs[tr.k];
        if (!img.complete) continue;
        const x = tr.x + Math.sin(t * tr.sp + tr.ph) * tr.sway;
        actx.save();
        actx.translate(x, tr.y);
        actx.rotate(tr.rot + Math.sin(t * tr.sp * 1.3 + tr.ph) * 0.12);
        actx.globalAlpha = tr.a;
        actx.drawImage(img, -tr.s / 2, -tr.s / 2, tr.s, tr.s);
        actx.restore();
      }
      actx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }

    function sizeAnim() {
      anim.width = Math.ceil(innerWidth * DPR); anim.height = Math.ceil(innerHeight * DPR);
    }

    function start() {
      if (!isLight()) { running = false; return; }
      if (!built) { build(); sizeAnim(); }
      measure();
      if (REDUCED) { applyScenes(scenePos()); running = true; last = 0; frame(performance.now()); running = false; return; }
      if (!running) { running = true; last = 0; requestAnimationFrame(frame); }
    }

    window.addEventListener("resize", () => {
      if (!built) return;
      if (innerWidth !== lastW || Math.abs(innerHeight - lastH) > 160) { build(); sizeAnim(); }
      if (isLight()) measure();
    });
    if (REDUCED) window.addEventListener("scroll", () => { if (isLight()) { applyScenes(scenePos()); } }, { passive: true });
    document.addEventListener("themechange", start);
    start();
  })();

  /* =========================================================
     2. BARRA DE PROGRESO + ESTELA DEL CURSOR
     ========================================================= */
  const bar = $("#progress span");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  if (CONFIG.cursorTrail !== false && CAN_HOVER && !REDUCED) {
    let last = 0;
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || IS_TOUCH()) return;
      const now = performance.now();
      if (now - last < 55) return;
      last = now;
      spark(e.clientX, e.clientY, {
        char: Math.random() < 0.25 ? "♥" : "✦",
        dx: rand(-14, 14), dy: rand(10, 34),
        size: rand(7, 12), dur: 850,
        color: pick(SPARK_COLORS)
      });
    }, { passive: true });
  }

  /* =========================================================
     3. INTRO
     ========================================================= */
  const intro = $("#intro");
  const openBtn = $("#open");
  let audio = null;

  if (openBtn && intro) {
    openBtn.addEventListener("click", () => {
      burstAt(openBtn, 34, 1.8);
      intro.classList.add("hidden");
      document.body.classList.remove("locked");
      document.body.classList.add("opened");
      window.scrollTo(0, 0);
      if (CONFIG.musicUrl) toggleMusic(true);
      setTimeout(() => intro.remove(), 1500);
      setTimeout(() => window.showMonthiversary && window.showMonthiversary(), 1700);
    });
  } else {
    document.body.classList.remove("locked");
    document.body.classList.add("opened");
  }

  /* =========================================================
     3b. LOS NOMBRES SE ESCRIBEN A MANO (pluma dorada)
     ========================================================= */
  (function handwriteNames() {
    const wrap = $("#hero .names");
    if (!wrap || REDUCED) return;
    const names = $$(".name", wrap), amp = $(".amp", wrap);
    if (names.length < 2) return;
    wrap.classList.add("handwrite");
    const pen = document.createElement("span");
    pen.className = "pen-nib";
    pen.setAttribute("aria-hidden", "true");
    wrap.appendChild(pen);
    const write = (el, start, dur) => new Promise((res) => setTimeout(() => {
      const wr = wrap.getBoundingClientRect(), r = el.getBoundingClientRect();
      const y0 = r.top - wr.top + r.height * 0.55;
      el.animate([{ clipPath: "inset(-30% 100% -30% -10%)" }, { clipPath: "inset(-30% -6% -30% -10%)" }], { duration: dur, easing: "cubic-bezier(.45,.05,.35,1)", fill: "forwards" });
      pen.animate([
        { transform: `translate(${r.left - wr.left}px, ${y0}px)`, opacity: 0 },
        { opacity: 1, offset: 0.08 },
        { transform: `translate(${r.left - wr.left + r.width * 0.5}px, ${y0 - r.height * 0.18}px)`, offset: 0.5 },
        { opacity: 1, offset: 0.9 },
        { transform: `translate(${r.right - wr.left}px, ${y0}px)`, opacity: 0 }
      ], { duration: dur, easing: "cubic-bezier(.45,.05,.35,1)", fill: "forwards" });
      setTimeout(res, dur);
    }, start));
    const run = async () => {
      await write(names[0], 650, 1500);
      if (amp) amp.classList.add("pop");
      await write(names[1], 350, 1500);
      wrap.classList.add("written");
      burstAt(names[1], 16, 1);
    };
    if (document.body.classList.contains("opened")) run();
    else {
      const ob = new MutationObserver(() => { if (document.body.classList.contains("opened")) { ob.disconnect(); run(); } });
      ob.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
  })();

  /* =========================================================
     4. TEMA CLARO / OSCURO (se recuerda)
     ========================================================= */
  const themeBtn = $("#theme");
  const applyTheme = (light) => {
    document.body.classList.toggle("light", light);
    if (themeBtn) themeBtn.textContent = light ? "☀" : "☾";
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = light ? "#fbf4ec" : "#090811";
    document.dispatchEvent(new Event("themechange"));
  };
  applyTheme(store.get("theme-light", false));
  themeBtn && themeBtn.addEventListener("click", () => {
    const light = !document.body.classList.contains("light");
    applyTheme(light);
    store.set("theme-light", light);
  });

  /* =========================================================
     5. MÚSICA
     ========================================================= */
  const musicBtn = $("#music");
  function toggleMusic(forcePlay) {
    if (!CONFIG.musicUrl || !musicBtn) return;
    if (!audio) { audio = new Audio(CONFIG.musicUrl); audio.loop = true; audio.volume = 0.6; }
    if (forcePlay || audio.paused) {
      audio.play().then(() => {
        musicBtn.textContent = "❚❚";
        musicBtn.classList.add("playing");
        musicBtn.setAttribute("aria-label", "Pausar música");
      }).catch(() => {});
    } else {
      audio.pause();
      musicBtn.textContent = "♫";
      musicBtn.classList.remove("playing");
      musicBtn.setAttribute("aria-label", "Activar música");
    }
  }
  if (musicBtn) {
    if (!CONFIG.musicUrl) musicBtn.hidden = true;
    else musicBtn.addEventListener("click", () => toggleMusic());
  }

  /* =========================================================
     6. CONTADOR DEL HERO
     ========================================================= */
  const start = new Date(CONFIG.startDate);
  const since = $("#since");
  if (since) {
    since.textContent = `Nuestra historia empezó el ${start.toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" })}`;
  }

  const counter = $("#counter");
  const phrase = $("#counterPhrase");
  if (counter) {
    const labels = ["días", "horas", "min", "seg"];
    counter.innerHTML = labels.map((l) => `<div class="unit"><div class="num">00</div><div class="label">${l}</div></div>`).join("");
    const nums = $$(".num", counter);

    const monthsAndDays = (from, to) => {
      let m = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
      let anchor = new Date(from); anchor.setMonth(from.getMonth() + m);
      if (anchor > to) { m--; anchor = new Date(from); anchor.setMonth(from.getMonth() + m); }
      return [Math.max(0, m), Math.max(0, Math.floor((to - anchor) / 86400000))];
    };

    const update = () => {
      const now = new Date();
      let diff = Math.max(0, Math.floor((now - start) / 1000));
      const d = Math.floor(diff / 86400); diff %= 86400;
      const h = Math.floor(diff / 3600); diff %= 3600;
      const mi = Math.floor(diff / 60);
      const s = diff % 60;
      [d, h, mi, s].forEach((v, i) => {
        const txt = pad(v);
        if (nums[i].textContent === txt) return;
        nums[i].textContent = txt;
        if (!REDUCED && nums[i]._ready) { nums[i].classList.remove("tick"); void nums[i].offsetWidth; nums[i].classList.add("tick"); }
        nums[i]._ready = true;
      });

      if (phrase) {
        const [m, dd] = monthsAndDays(start, now);
        const mTxt = m ? `<b>${m}</b> ${m === 1 ? "mes" : "meses"}` : "";
        const dTxt = `<b>${dd}</b> ${dd === 1 ? "día" : "días"}`;
        phrase.innerHTML = `${mTxt}${m ? " y " : ""}${dTxt} escribiéndola ♡`;
      }
    };
    update();
    setInterval(update, 1000);
  }

  /* =========================================================
     7. POR QUÉ TÚ (tarjetas y lectura compacta en celular)
     ========================================================= */
  const reasonsGrid = $("#reasonsGrid");
  if (reasonsGrid) {
    const words = ["Uno", "Dos", "Tres", "Cuatro", "Cinco", "Seis", "Siete", "Ocho", "Nueve", "Diez"];
    const titles = ["Puedo ser yo", "Tu forma de ser", "Lo cotidiano", "Me inspiras", "Encontrarnos", "Seguir eligiéndote"];
    const compactReasons = matchMedia("(max-width: 820px)");
    reasonsGrid.innerHTML = CONFIG.reasons.map((text, i) => `
      <button class="reason" type="button" aria-pressed="false" aria-label="Razón ${i + 1}. Toca para descubrirla">
        <span class="reason-inner">
          <span class="reason-front">
            <span class="reason-heart">♡</span>
            <span class="reason-num">${words[i] || i + 1}</span>
            <span class="reason-title">${titles[i] || `Razón ${i + 1}`}</span>
            <span class="reason-hint"><span class="reason-hint-full">toca para descubrir</span><span class="reason-hint-mobile">Toca para leer</span></span>
          </span>
          <span class="reason-back">
            <span class="reason-text">${text}</span>
            <span class="reason-mini">♡</span>
          </span>
        </span>
      </button>`).join("");
    const reasonCards = $$(".reason", reasonsGrid);

    // contador: un corazón que se llena por cada razón descubierta
    const totalR = CONFIG.reasons.length;
    const found = new Set();
    const prog = document.createElement("div");
    prog.className = "reasons-progress";
    prog.setAttribute("aria-live", "polite");
    prog.innerHTML = `
      <div class="rp-hearts" aria-hidden="true">${CONFIG.reasons.map(() => '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2.1 0 3.6 1.2 4.4 2.6h2C13.8 6.2 15.3 5 17.4 5 21 5 23.1 8.6 21.6 11.9 19.5 16.4 12 21 12 21z"/></svg>').join("")}</div>
      <p class="rp-text">0 de ${totalR} razones descubiertas</p>
      <p class="rp-final">Y estas son solo algunas… las demás te las digo todos los días ♡</p>`;
    reasonsGrid.after(prog);
    const rpHearts = $$(".rp-hearts svg", prog), rpText = $(".rp-text", prog);

    const syncReasonAccess = () => reasonCards.forEach((card, i) => {
      if (compactReasons.matches) {
        card.classList.remove("flipped");
        $(".reason-inner", card).style.transform = "";
        card.removeAttribute("aria-pressed");
        card.setAttribute("aria-haspopup", "dialog");
        card.setAttribute("aria-controls", "reader");
        card.setAttribute("aria-label", `Razón ${i + 1}: ${titles[i] || words[i] || i + 1}. ${found.has(i) ? "Volver a leer" : "Leer mensaje"}`);
      } else {
        const flipped = card.classList.contains("flipped");
        card.removeAttribute("aria-haspopup");
        card.removeAttribute("aria-controls");
        card.setAttribute("aria-pressed", flipped);
        card.setAttribute("aria-label", flipped ? `Razón ${i + 1}. ${CONFIG.reasons[i]}` : `Razón ${i + 1}. Toca para descubrirla`);
      }
    });
    syncReasonAccess();
    compactReasons.addEventListener("change", syncReasonAccess);

    reasonsGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".reason");
      if (!card || !reasonsGrid.contains(card)) return;
      const idx = reasonCards.indexOf(card);
      const revealed = compactReasons.matches || card.classList.toggle("flipped");
      if (compactReasons.matches) {
        card.focus({ preventScroll: true });
        openReader({ kicker: `¿Por qué tú? · ${idx + 1} de ${totalR}`, title: titles[idx] || `Razón ${idx + 1}`, text: [CONFIG.reasons[idx]] });
      } else if (revealed) {
        burst(e.clientX || card.getBoundingClientRect().left + 40, e.clientY || card.getBoundingClientRect().top + 40, 14);
      }
      if (revealed && !found.has(idx)) {
        found.add(idx);
        card.classList.add("discovered");
        $(".reason-hint-mobile", card).textContent = "Leída ♡";
        const h = rpHearts[found.size - 1];
        if (h) h.classList.add("on");
        rpText.textContent = found.size === totalR ? `¡Descubriste las ${totalR}!` : `${found.size} de ${totalR} razones descubiertas`;
        if (found.size === totalR) {
          prog.classList.add("complete");
          setTimeout(() => { burstAt(prog, 30, 1.6); hearts(26); }, 400);
        }
      }
      syncReasonAccess();
    });

    if (CAN_HOVER && !REDUCED) {
      reasonCards.forEach((card) => {
        const inner = $(".reason-inner", card);
        card.addEventListener("pointermove", (e) => {
          if (compactReasons.matches || e.pointerType !== "mouse" || card.classList.contains("flipped")) return;
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          inner.style.transform = `rotateX(${-py * 10}deg) rotateY(${px * 12}deg)`;
        });
        card.addEventListener("pointerleave", () => { inner.style.transform = ""; });
        card.addEventListener("click", () => { inner.style.transform = ""; });
      });
    }
  }

  /* =========================================================
     8. MAPA REAL: DE VENEZUELA A PERÚ (avión con estela) + PASOS
        Contornos de Natural Earth 1:50m (geografía real)
     ========================================================= */
  (function flightMap() {
    const route = $("#route");
    if (!route) return;
    const LAND = "M131.4 320.0 121.6 312.8 121.0 310.2 119.7 308.9 113.9 306.0 110.3 303.1 97.7 298.0 84.0 290.1 79.7 285.0 75.7 282.3 72.1 277.3 71.2 274.6 72.4 274.0 73.2 271.2 72.8 269.7 66.7 259.5 63.5 256.6 62.8 252.6 58.7 248.9 57.6 244.4 53.1 236.9 47.4 222.2 44.9 218.1 41.2 214.4 38.8 209.0 35.1 203.7 23.6 196.6 23.4 194.8 24.1 194.1 25.7 194.4 26.2 192.4 23.3 187.7 23.9 186.3 21.6 182.7 22.2 179.2 27.0 173.3 35.4 167.6 37.7 161.8 36.6 156.7 35.7 161.5 34.7 161.6 34.9 159.5 32.2 163.1 25.7 158.7 25.4 157.9 27.3 156.8 27.4 155.3 26.0 146.8 26.6 145.7 29.5 144.5 30.4 141.9 32.2 142.2 31.2 141.8 30.2 139.7 34.5 134.4 34.1 128.2 37.6 126.2 46.0 123.9 46.7 123.0 46.4 121.4 44.7 119.8 47.1 117.5 49.2 118.3 49.1 112.4 50.8 111.2 54.3 110.9 56.9 108.8 58.3 107.2 58.1 105.6 59.4 105.2 61.4 102.5 64.2 96.9 62.4 97.1 62.2 95.4 61.4 96.6 60.9 93.5 59.8 93.9 61.5 92.0 62.1 88.8 61.3 82.8 59.7 80.6 62.5 78.2 60.3 74.2 61.3 70.2 53.3 60.6 50.8 55.4 52.1 55.1 52.2 53.5 53.6 52.1 57.4 54.7 54.9 52.7 54.0 51.0 52.8 52.0 51.0 50.9 50.9 52.4 49.9 49.7 44.1 46.0 39.9 46.3 38.1 47.5 36.8 49.6 37.5 50.0 30.4 53.9 30.4 55.2 34.2 59.3 34.9 61.0 28.3 63.7 26.0 63.2 24.4 57.0 22.3 59.7 20.0 58.8 17.7 54.6 13.4 54.1 12.6 52.9 8.2 52.8 6.3 53.5 6.2 55.3 3.8 52.5 3.4 50.1 0.3 48.9 2.1 51.9 -0.4 51.5 -2.3 49.9 -1.1 48.0 -1.4 45.6 -4.0 43.2 -10.0 40.7 -10.0 -10.0 2.4 -10.0 3.1 -7.4 0.9 -4.0 -0.7 2.8 -0.1 11.9 -1.3 11.4 -0.9 8.9 -2.5 11.0 -1.5 13.1 -1.8 15.8 -2.7 15.4 -3.3 17.4 -2.0 17.8 -1.5 19.6 -3.7 23.0 1.5 32.8 7.2 39.3 11.3 41.7 11.6 43.9 13.1 44.1 12.6 45.7 14.2 46.7 17.2 46.4 16.1 44.6 19.5 47.7 24.4 47.9 33.7 43.9 39.2 40.0 43.9 40.6 45.7 41.7 50.0 41.9 56.7 45.3 66.5 55.1 66.0 56.6 67.1 56.7 67.3 52.9 65.8 50.3 72.2 46.1 74.7 42.3 78.6 41.5 78.2 38.7 79.6 33.9 77.9 34.6 80.5 29.9 82.5 28.2 86.6 24.9 91.7 26.0 89.8 27.4 91.0 28.3 93.6 22.8 101.9 23.0 107.8 18.9 112.2 17.1 113.6 14.1 117.9 11.8 120.1 11.7 122.4 12.6 123.6 15.5 120.9 18.4 115.4 20.3 116.6 24.1 118.6 25.9 117.7 26.1 119.1 29.4 118.4 31.6 113.9 37.8 117.4 42.6 118.1 45.3 122.0 44.7 124.1 42.5 124.2 37.7 121.1 33.4 119.8 29.8 120.3 26.4 132.7 22.3 134.0 20.8 137.0 21.3 136.8 19.3 133.1 19.8 132.1 17.1 133.0 15.0 135.0 14.2 136.4 15.5 138.7 21.2 142.7 20.8 146.7 21.7 151.0 24.4 152.3 27.2 152.0 29.1 153.6 31.1 172.5 29.7 173.9 30.3 174.1 31.3 176.5 33.4 183.7 35.3 186.5 35.0 193.1 31.4 197.7 31.0 192.5 30.6 192.0 29.6 216.2 28.6 211.2 30.5 205.9 30.7 208.1 33.1 207.6 35.4 209.5 34.0 211.8 38.2 212.8 37.2 213.5 37.8 213.4 36.2 214.2 36.2 217.6 39.7 217.3 37.9 218.7 37.8 219.1 37.1 221.9 39.7 224.9 40.4 227.1 42.4 224.8 44.5 222.5 50.0 218.8 50.0 222.0 51.9 227.0 50.1 230.2 50.5 233.3 49.8 236.6 52.3 238.3 52.4 243.0 55.3 246.9 58.6 250.2 62.7 250.2 65.6 248.3 72.1 250.9 67.5 255.2 68.1 259.6 72.7 262.7 74.2 263.2 80.7 264.4 76.6 265.3 76.1 272.6 77.1 275.6 78.0 276.0 79.0 275.9 77.1 276.7 76.4 290.0 76.7 290.0 342.0 133.1 342.0 133.5 334.1 131.4 320.0ZM33.5 163.0 35.9 163.3 34.1 164.5 33.5 166.1 32.5 166.1 32.5 164.1 33.5 163.0ZM17.5 59.8 18.3 60.8 18.1 61.8 19.0 62.7 16.5 61.5 17.5 59.8ZM195.8 27.1 191.0 26.2 192.9 25.1 194.7 26.0 196.1 24.3 196.5 24.7 196.8 26.0 195.8 27.1ZM226.5 46.0 225.8 47.0 224.4 47.5 224.3 46.5 225.6 45.4 226.5 46.0ZM220.0 33.3 220.2 30.0 218.5 28.8 225.8 27.6 224.7 29.3 225.3 32.8 224.9 34.7 215.9 35.3 220.0 33.3Z";
    const BORDERS = "M121.4 17.5 115.4 19.3 112.5 24.0 110.5 24.9 108.1 27.6 106.3 31.1 104.9 38.1 101.3 44.1 104.4 43.4 105.4 44.6 107.0 44.9 108.3 49.7 111.1 53.1 111.4 55.1 110.5 56.3 110.3 60.8 111.1 61.8 112.9 62.3 114.9 65.7 123.7 66.1 127.6 65.1 133.7 66.5 140.7 74.8 145.6 74.0 150.3 74.4 156.4 73.1 160.2 74.2 160.3 76.7 156.8 83.3 156.4 90.9 158.4 97.4 161.9 101.8 156.4 108.1 158.8 108.1 162.9 112.1 166.2 122.4 166.2 123.8 164.2 124.1 163.8 119.0 161.0 114.8 159.4 115.3 155.6 118.5 153.1 116.1 152.4 117.5 153.2 118.8 139.6 118.3 136.5 118.9 136.5 125.4 141.9 125.5 143.4 127.4 143.5 129.4 142.2 129.7 140.3 128.7 134.5 130.2 134.3 137.4 138.7 141.1 138.9 143.6 141.0 147.9 135.3 178.4 131.6 174.1 129.7 174.7 127.6 173.8 134.3 163.5 134.0 162.6 125.3 158.1 121.0 159.3 117.5 157.5 112.8 160.0 105.6 159.9 103.5 158.8 103.0 154.3 100.0 152.9 99.8 150.5 98.4 148.5 92.5 145.7 90.8 141.8 87.0 138.0 77.2 135.1 72.3 131.6 71.1 132.0 70.1 133.6 61.0 132.1 60.3 129.6 58.5 128.8 58.0 127.6 56.7 127.7 51.9 125.5 44.7 119.8 47.1 117.5 49.2 118.3 49.1 112.4 50.8 111.2 54.3 110.9 56.9 108.8 58.3 107.2 58.1 105.6 59.4 105.2 61.4 102.5 64.2 96.9 62.4 97.1 62.2 95.4 61.4 96.6 60.9 93.5 59.8 93.9 61.5 92.0 62.1 88.8 61.3 82.8 59.7 80.6 62.5 78.2 60.3 74.2 61.3 70.2 56.0 63.7 57.6 60.6 57.4 59.0 59.6 60.3 61.5 58.9 61.5 57.6 63.0 56.3 60.2 51.0 61.1 49.6 66.5 55.1 66.0 56.6 67.1 56.7 67.3 52.9 65.8 50.3 72.2 46.1 74.7 42.3 78.6 41.5 78.2 38.7 79.6 33.9 77.9 34.6 80.5 29.9 86.6 24.9 91.7 26.0 89.8 27.4 91.0 28.3 93.6 22.8 101.9 23.0 107.8 18.9 112.2 17.1 113.6 14.1 117.9 11.8 120.1 11.7 122.4 12.6 123.6 15.5 121.4 17.5ZM82.2 137.1 78.7 137.6 82.4 141.9 82.5 145.5 80.9 145.2 79.3 151.3 74.1 157.3 68.2 161.6 56.4 165.8 53.2 169.5 53.4 170.7 51.5 170.0 50.8 173.8 48.2 179.3 48.1 181.6 45.9 183.1 45.8 184.6 44.7 185.7 41.7 185.3 39.8 181.4 38.6 180.5 37.0 180.8 33.6 179.0 31.2 180.6 30.2 180.3 31.5 178.1 30.1 177.7 30.1 176.1 32.0 176.1 33.2 174.8 31.8 169.9 35.4 167.6 37.7 161.8 36.6 156.7 35.7 161.5 34.7 161.6 34.9 159.5 32.2 163.1 25.7 158.7 25.4 157.9 27.3 156.8 27.4 155.3 26.0 146.8 26.6 145.7 29.5 144.5 30.4 141.9 32.2 142.2 31.2 141.8 30.2 139.7 34.5 134.4 34.1 128.2 34.6 127.7 46.0 123.9 46.7 123.0 46.4 121.4 53.2 126.3 58.0 127.6 58.5 128.8 60.3 129.6 61.0 132.1 70.1 133.6 71.1 132.0 72.3 131.6 77.2 135.1 82.2 137.1ZM33.5 166.1 32.3 166.0 32.8 163.5 34.2 162.7 35.9 163.3 34.1 164.5 33.5 166.1ZM166.2 123.8 172.0 128.5 174.4 128.1 178.2 126.2 179.8 127.6 179.4 129.1 180.3 129.1 184.0 124.9 192.9 120.7 194.9 116.7 201.1 113.8 201.1 111.9 194.5 111.0 194.9 109.3 192.8 104.0 192.8 100.1 188.3 95.9 187.1 93.2 189.2 94.6 193.1 94.7 194.8 96.7 201.6 96.6 205.3 100.1 206.4 100.1 207.4 99.3 207.9 95.8 210.9 94.4 213.5 95.0 216.8 94.0 219.5 93.1 222.2 90.8 225.0 90.6 228.7 87.1 228.6 85.2 227.6 84.0 228.5 83.8 233.6 83.6 235.1 85.2 234.7 88.6 233.5 90.7 238.0 92.2 237.6 93.7 239.5 96.7 238.2 99.0 236.5 100.1 236.7 102.5 235.3 106.1 235.1 109.1 236.1 112.4 237.4 113.3 237.4 117.0 238.3 118.5 242.7 122.2 246.4 124.0 249.9 123.2 249.9 121.6 251.6 120.1 254.7 120.8 255.2 119.5 259.1 119.0 261.3 116.6 263.8 115.9 266.6 117.2 270.2 116.6 275.4 117.4 275.8 115.6 273.6 113.4 275.4 110.8 277.7 111.9 281.1 111.6 285.2 110.0 286.2 111.5 287.8 111.6 290.0 113.6 290.0 342.0 255.1 342.0 253.4 337.6 256.4 335.8 253.7 333.4 257.0 326.8 257.8 326.4 257.2 325.1 260.0 318.1 256.7 311.1 255.1 311.1 251.0 308.3 250.2 303.0 251.5 300.9 251.5 298.8 233.2 298.7 232.6 290.8 229.2 287.0 232.3 286.9 232.0 282.2 230.3 277.8 231.0 276.2 229.9 273.9 224.2 270.9 217.1 271.3 213.8 267.6 207.3 266.0 204.8 264.1 204.3 262.7 201.5 262.8 198.1 260.8 195.6 261.3 190.8 260.4 189.9 258.5 185.1 255.8 184.1 253.4 183.1 253.5 181.1 248.5 181.8 246.2 180.5 241.1 182.0 237.5 181.0 233.1 179.4 234.0 169.2 235.0 160.8 239.9 157.8 242.8 154.3 243.0 151.9 245.8 148.8 247.1 142.7 245.6 135.4 245.3 131.6 246.7 129.7 245.5 128.6 246.1 128.6 234.2 129.6 230.4 122.6 235.7 113.6 236.1 111.2 231.1 102.9 230.1 105.3 227.2 105.3 225.9 102.0 222.5 101.4 220.8 99.5 219.5 97.2 215.4 97.8 213.8 95.0 211.6 95.4 209.8 97.8 209.1 97.0 206.8 97.4 205.1 103.6 200.7 102.6 197.0 105.2 192.3 106.1 187.2 116.6 181.0 125.3 179.5 127.0 177.7 131.0 177.5 132.6 179.0 135.3 179.0 141.0 147.9 138.9 143.6 138.7 141.1 134.3 137.4 134.5 130.2 140.3 128.7 142.2 129.7 143.5 129.4 143.4 127.4 141.9 125.5 136.5 125.4 136.5 118.9 139.6 118.3 153.2 118.8 152.4 117.5 153.1 116.1 155.6 118.5 159.4 115.3 161.0 114.8 163.8 119.0 164.2 124.1 166.2 123.8ZM141.9 315.4 138.8 308.0 144.8 302.4 144.7 300.8 146.6 299.4 142.8 297.5 140.8 292.4 143.3 288.4 141.3 285.6 141.4 284.0 146.3 277.7 144.3 272.8 145.2 271.0 145.2 264.8 147.4 262.9 148.1 261.0 139.2 245.5 146.5 246.1 147.7 247.2 148.8 247.1 151.9 245.8 154.3 243.0 157.8 242.8 160.8 239.9 169.2 235.0 179.4 234.0 181.0 233.1 182.0 237.5 180.5 241.1 181.8 246.2 181.1 248.5 183.1 253.5 184.1 253.4 185.1 255.8 189.9 258.5 190.8 260.4 195.6 261.3 198.1 260.8 201.5 262.8 204.3 262.7 204.8 264.1 207.3 266.0 213.8 267.6 217.1 271.3 224.2 270.9 229.9 273.9 231.0 276.2 230.3 277.8 232.0 282.2 232.3 286.9 229.2 287.0 232.6 290.8 233.2 298.7 251.5 298.8 251.5 300.9 250.2 303.0 251.0 308.3 255.1 311.1 256.7 311.1 260.0 318.1 257.2 325.1 257.8 326.4 257.0 326.8 253.7 333.4 256.4 335.8 254.1 337.5 253.4 337.6 253.2 334.2 244.1 328.9 234.9 329.0 217.4 332.5 215.8 336.6 212.2 342.0 149.8 342.0 147.5 340.6 148.1 339.1 147.4 337.2 149.4 335.7 148.0 333.2 150.3 330.1 145.3 325.7 143.5 317.4 144.1 316.5 141.9 315.4ZM131.2 319.3 135.7 318.1 137.0 315.9 136.5 313.0 139.9 311.1 141.9 315.4 144.1 316.5 143.5 317.4 145.3 325.7 150.3 330.1 148.0 333.2 149.4 335.7 147.4 337.2 148.1 339.1 147.5 340.6 149.8 342.0 133.1 342.0 133.5 334.1 131.2 319.3ZM227.6 84.0 221.1 76.6 223.7 73.9 223.0 70.1 223.5 69.1 227.8 68.3 231.5 66.0 231.5 64.5 228.7 63.9 228.9 62.8 227.8 60.6 229.9 57.9 234.7 55.5 236.5 53.5 234.8 50.5 236.6 52.3 238.3 52.4 243.0 55.3 249.9 62.0 250.2 65.6 248.3 72.1 250.9 67.5 252.0 67.2 255.2 68.1 259.6 72.7 262.7 74.2 263.1 80.5 261.8 82.6 262.9 84.0 261.7 85.8 257.9 86.1 256.2 87.2 256.5 89.3 254.5 95.0 256.7 99.2 258.5 100.8 258.5 102.1 262.0 102.2 263.0 107.5 268.0 115.6 270.2 116.6 266.6 117.2 263.8 115.9 261.8 116.4 259.5 118.7 255.2 119.5 254.7 120.8 251.6 120.1 249.9 121.6 249.9 123.2 246.8 124.0 242.7 122.2 238.3 118.5 237.4 117.0 237.4 113.3 236.1 112.4 235.1 109.1 235.3 106.1 236.7 102.5 236.5 100.1 238.2 99.0 239.5 96.7 237.6 93.7 238.0 92.2 233.5 90.7 234.7 88.6 235.1 85.2 232.6 83.4 227.6 84.0ZM289.6 112.6 288.4 112.7 287.8 111.6 286.2 111.5 285.2 110.0 281.1 111.6 277.7 111.9 275.2 110.8 273.6 113.4 275.8 115.6 275.7 117.1 274.8 117.6 270.2 116.6 267.4 114.9 263.0 107.5 262.0 102.2 258.5 102.1 258.5 100.8 256.7 99.2 254.5 95.0 256.5 89.3 255.8 87.8 257.9 86.1 261.9 85.5 262.9 83.9 261.8 82.6 264.4 76.6 265.3 76.1 270.3 76.6 275.6 78.0 276.0 79.0 275.9 77.1 276.7 76.4 290.0 76.7 289.6 112.6ZM61.1 49.6 60.2 51.0 63.0 56.3 61.5 57.6 61.5 58.9 59.6 60.3 57.4 59.0 57.6 60.6 56.0 63.7 53.3 60.6 50.8 55.4 52.1 55.1 52.2 53.5 53.6 52.1 57.4 54.7 54.9 52.7 54.0 51.0 52.8 52.0 51.0 50.9 50.9 52.4 49.9 49.7 44.1 46.0 39.9 46.3 38.1 47.5 36.8 49.6 37.5 50.0 30.4 53.9 30.4 55.2 34.2 59.3 34.9 61.0 28.3 63.7 26.0 63.2 24.4 57.0 22.3 59.7 20.0 58.8 17.7 54.6 13.4 54.1 12.6 52.9 8.2 52.8 6.3 53.5 6.2 55.3 4.7 52.6 6.4 51.5 5.8 48.6 7.7 46.8 5.6 45.4 5.6 41.5 7.0 40.1 8.6 40.9 9.4 40.2 11.3 41.7 11.6 43.9 13.1 44.1 12.6 45.7 14.2 46.7 17.2 46.4 16.1 44.6 19.5 47.7 21.5 48.2 26.6 47.1 29.5 45.2 33.7 43.9 39.2 40.0 43.9 40.6 45.7 41.7 50.0 41.9 54.2 43.6 61.1 49.6ZM18.4 62.7 16.5 61.5 17.5 59.8 18.9 62.2 18.4 62.7ZM9.3 40.4 8.6 40.9 7.0 40.1 5.6 41.5 5.6 45.4 7.7 46.8 5.8 48.6 6.4 51.5 4.7 52.6 6.2 55.3 3.8 52.5 3.4 50.1 0.3 48.9 2.1 51.9 -0.4 51.5 -2.3 49.9 -1.1 48.0 -1.4 45.6 -2.4 44.5 -7.2 41.4 -10.0 40.7 -10.0 26.0 -8.5 26.2 -6.7 28.2 -4.2 28.6 -2.1 28.1 -1.4 26.8 1.5 32.8 7.2 39.3 9.3 40.4ZM253.6 338.4 255.1 342.0 212.2 342.0 215.8 336.6 217.4 332.5 234.9 329.0 244.1 328.9 253.2 334.2 253.6 338.4Z";
    const VE = "M196.8 26.0 195.8 27.1 195.1 27.2 194.0 27.0 193.4 26.4 191.0 26.2 191.5 25.5 192.9 25.1 193.9 25.9 194.7 26.0 194.9 25.3 196.1 24.3 196.8 26.0ZM224.4 47.5 224.3 46.5 225.8 45.3 226.5 46.0 226.4 46.5 224.4 47.5ZM236.7 52.9 236.5 53.5 235.1 54.4 234.7 55.5 233.2 56.1 231.2 57.7 229.9 57.9 227.8 60.6 228.9 62.8 228.7 63.9 229.2 64.4 231.7 64.7 231.0 66.5 227.8 68.3 226.3 68.1 225.6 68.7 223.5 69.1 223.0 70.1 223.7 73.9 221.1 76.6 227.6 84.0 228.3 84.4 229.0 86.1 228.2 87.7 225.9 89.1 225.0 90.6 222.2 90.8 221.3 91.7 220.2 92.0 219.5 93.1 216.8 94.0 213.5 95.0 210.9 94.4 207.9 95.8 207.4 99.3 206.4 100.1 205.3 100.1 201.6 96.6 199.7 97.1 198.5 96.6 194.8 96.7 193.1 94.7 189.2 94.6 187.8 93.3 187.1 93.2 186.8 93.7 188.3 95.9 192.8 100.1 192.8 104.0 194.9 109.3 194.5 111.0 195.8 111.5 201.1 111.9 201.1 113.8 200.4 114.6 194.9 116.7 193.9 119.8 192.9 120.7 192.0 121.4 190.1 121.5 187.7 123.5 186.8 123.4 184.7 124.4 181.4 127.3 180.3 129.1 179.4 129.1 179.8 127.6 179.3 126.7 178.6 126.3 176.9 126.6 174.4 128.1 172.0 128.5 170.7 127.8 166.2 123.8 165.1 119.2 162.8 113.2 162.9 112.1 159.3 109.1 158.8 108.1 157.3 107.7 156.4 108.1 156.7 107.1 161.5 102.8 161.9 101.8 158.4 97.4 156.4 90.9 157.0 84.7 156.8 83.3 157.1 82.2 158.1 81.5 158.6 80.4 158.7 78.9 159.2 77.7 160.3 76.7 160.6 75.7 160.2 74.2 159.3 73.6 156.4 73.1 155.6 73.6 150.3 74.4 145.6 74.0 144.1 74.2 142.3 75.0 141.4 74.5 140.7 74.8 133.7 66.5 131.1 66.3 127.6 65.1 123.7 66.1 118.8 65.7 116.1 66.1 114.9 65.7 114.2 65.0 112.9 62.3 111.1 61.8 110.3 60.8 110.5 56.3 111.4 55.1 111.1 53.1 110.8 52.2 108.3 49.7 107.0 44.9 105.4 44.6 104.9 43.6 104.4 43.4 103.1 44.1 101.6 44.3 101.3 44.1 104.9 38.1 106.3 31.1 108.1 27.6 110.5 24.9 112.5 24.0 115.4 19.3 121.8 17.4 120.1 18.8 116.3 19.7 115.4 20.3 115.5 21.9 116.6 24.1 118.6 25.9 117.7 26.1 119.1 29.4 118.4 31.6 115.4 34.9 113.9 37.8 115.1 39.6 115.2 40.5 117.4 42.6 117.2 43.5 118.1 45.3 119.6 45.5 122.6 44.4 124.1 42.5 124.5 38.9 124.2 37.7 122.4 34.6 121.1 33.4 120.1 30.7 119.6 28.2 120.4 27.6 120.3 26.4 122.4 26.0 126.8 23.9 132.7 22.3 134.0 20.8 134.5 20.7 136.1 21.6 137.0 21.3 137.3 20.6 136.8 19.3 133.1 19.8 132.1 17.1 133.0 15.0 135.0 14.2 136.4 15.5 137.4 19.2 138.7 21.2 142.7 20.8 146.7 21.7 151.0 24.4 152.3 27.2 151.8 27.9 152.0 29.1 152.7 30.3 153.6 31.1 156.3 31.3 165.1 29.9 172.5 29.7 173.9 30.3 174.1 31.3 176.5 33.4 183.7 35.3 186.5 35.0 193.1 31.4 196.7 31.5 197.7 31.0 196.4 30.4 193.4 30.2 192.5 30.6 192.0 29.6 200.0 29.6 208.0 28.5 212.6 29.0 216.2 28.6 215.8 29.2 212.7 29.7 211.2 30.5 208.1 30.4 205.9 30.7 206.6 30.9 206.6 31.8 208.1 33.1 208.4 34.0 207.6 35.4 209.0 34.8 209.0 33.8 209.5 34.0 211.8 38.2 212.8 37.2 213.5 37.8 213.4 36.2 214.2 36.2 215.9 37.3 217.6 39.7 217.3 37.9 218.7 37.8 219.1 37.1 221.9 39.7 224.9 40.4 227.1 42.4 226.6 43.4 225.3 43.8 224.8 44.5 222.5 50.0 218.8 50.0 222.0 51.9 223.1 51.1 224.6 51.1 227.0 50.1 230.2 50.5 231.6 49.7 233.3 49.8 234.8 50.5 236.7 52.9Z";
    const PE = "M135.3 179.0 134.5 179.3 133.7 178.9 132.6 179.0 131.0 177.5 127.0 177.7 125.3 179.5 116.6 181.0 111.5 183.9 108.0 186.7 106.1 187.2 105.2 192.3 102.6 197.0 103.6 199.4 103.6 200.7 102.6 201.6 100.0 202.8 97.4 205.1 97.0 206.8 97.8 209.1 95.4 209.8 95.4 211.1 95.0 211.6 96.8 213.4 97.8 213.8 97.2 215.4 98.6 216.7 99.5 219.5 101.4 220.8 102.0 222.5 103.0 223.2 105.3 225.9 105.3 227.2 102.9 230.1 106.9 230.1 111.2 231.1 111.8 231.6 112.4 233.7 113.3 234.4 113.2 236.0 118.9 236.1 122.6 235.7 128.6 230.8 129.6 230.4 129.1 231.4 129.3 233.0 128.6 234.2 128.6 246.1 129.7 245.5 131.1 246.6 132.1 246.6 135.4 245.3 139.2 245.5 148.1 261.0 147.4 262.1 147.4 262.9 145.2 264.8 145.2 271.0 144.3 272.8 146.3 277.7 145.0 278.7 144.9 279.8 142.7 282.0 142.2 283.5 141.4 284.0 141.3 285.6 143.3 288.4 140.8 292.4 142.8 297.5 143.7 298.2 145.9 298.6 146.6 299.4 144.7 300.8 144.8 302.4 143.0 303.7 140.6 306.9 138.8 308.0 138.5 308.5 139.8 309.9 139.9 311.1 138.2 312.5 136.5 313.0 137.0 315.9 135.7 318.1 133.2 319.3 130.8 319.5 125.6 315.3 121.6 312.8 121.0 310.2 119.7 308.9 113.9 306.0 110.3 303.1 107.1 302.1 101.0 299.0 97.7 298.0 93.5 295.1 91.3 294.3 89.5 293.0 84.0 290.1 79.7 285.0 75.7 282.3 73.2 278.3 72.1 277.3 72.0 275.5 71.2 274.6 72.4 274.0 73.2 271.2 72.8 269.7 70.0 265.8 69.4 264.2 67.4 261.3 66.7 259.5 65.1 258.2 64.4 257.1 63.5 256.6 62.8 252.6 61.9 251.3 58.7 248.9 58.4 246.2 57.6 244.4 53.1 236.9 50.5 229.7 48.4 225.7 47.5 223.4 47.4 222.2 45.7 220.0 44.9 218.1 41.2 214.4 38.8 209.0 35.1 203.7 33.9 202.5 26.9 198.8 23.6 196.6 23.4 194.8 24.1 194.1 25.1 194.6 25.7 194.4 26.2 193.6 26.2 192.4 25.6 190.8 23.3 187.7 23.9 186.3 21.6 182.7 22.2 179.2 22.7 178.3 26.1 174.8 27.0 173.3 31.8 169.9 32.3 170.2 33.2 174.8 32.0 176.1 30.6 175.8 30.1 176.1 30.1 177.7 30.5 178.1 31.5 178.1 30.1 179.9 30.2 180.3 31.2 180.6 33.6 179.0 37.0 180.8 38.6 180.5 39.8 181.4 40.0 182.7 41.7 185.3 44.2 185.9 44.7 185.7 45.2 184.7 45.8 184.6 45.9 183.1 48.1 181.6 48.5 180.6 48.2 179.3 49.5 175.9 50.8 173.8 51.5 170.0 52.2 170.0 52.7 170.9 53.4 170.7 53.2 169.5 56.4 165.8 68.2 161.6 74.1 157.3 79.3 151.3 80.9 145.2 81.5 145.7 82.5 145.5 82.2 143.1 82.4 141.9 80.8 140.1 80.1 138.5 78.7 137.6 78.7 137.2 81.6 137.4 82.8 136.4 83.6 136.5 85.5 137.9 87.0 138.0 87.4 139.0 88.8 139.7 90.8 141.8 91.7 144.5 92.5 145.7 94.5 146.3 96.4 148.0 98.4 148.5 99.8 150.5 100.0 152.9 101.5 153.8 102.8 153.9 103.0 154.3 103.7 156.8 103.3 158.1 103.5 158.8 105.6 159.9 106.9 160.1 108.7 159.5 111.0 160.3 112.8 160.0 115.2 159.3 117.5 157.5 121.0 159.3 123.0 159.1 123.9 158.5 125.3 158.1 128.5 160.1 134.0 162.6 134.3 163.5 127.6 173.8 129.7 174.7 131.6 174.1 132.6 174.8 133.3 176.5 134.8 177.6 135.3 178.4 135.3 179.0Z";
    const A = [180.9, 71.8], B = [77.0, 228.1], C = [40, 120];   // Venezuela → Perú (curva por el oeste)
    const ROUTE = `M${A[0]} ${A[1]} Q${C[0]} ${C[1]} ${B[0]} ${B[1]}`;
    const grid = [15, 65, 115, 165, 215, 265].map((x) => `M${x} 0 V332`).join(" ") + " " + [36, 86, 136, 186, 236, 286].map((y) => `M0 ${y} H280`).join(" ");

    route.classList.add("map");
    route.innerHTML = `
      <svg class="map-svg" viewBox="0 0 280 332" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapa: el camino de Venezuela a Perú">
        <defs>
          <linearGradient id="mapSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sea-a"/><stop offset="1" class="sea-b"/></linearGradient>
          <radialGradient id="mapVe" cx=".5" cy=".4" r=".7"><stop offset="0" class="ve-a"/><stop offset="1" class="ve-b"/></radialGradient>
          <radialGradient id="mapPe" cx=".5" cy=".45" r=".7"><stop offset="0" class="pe-a"/><stop offset="1" class="pe-b"/></radialGradient>
        </defs>
        <rect class="map-sea" x="0" y="0" width="280" height="332" fill="url(#mapSea)"/>
        <path class="map-grid" d="${grid}"/>
        <text class="map-sea-label" x="150" y="14">Mar Caribe</text>
        <text class="map-sea-label" x="30" y="300">Océano</text>
        <text class="map-sea-label" x="30" y="310">Pacífico</text>
        <path class="map-land" d="${LAND}"/>
        <path class="map-borders" d="${BORDERS}"/>
        <path class="map-ve" d="${VE}" fill="url(#mapVe)"/>
        <path class="map-pe" d="${PE}" fill="url(#mapPe)"/>
        <text class="map-country" x="186.9" y="93.8">VENEZUELA</text>
        <text class="map-country" x="91.0" y="218.1">PERÚ</text>
        <path class="map-route-bg" d="${ROUTE}"/>
        <path class="map-route" id="mapRoute" d="${ROUTE}"/>
        <g class="map-pin pin-ve" transform="translate(${A[0]} ${A[1]})"><circle class="pin-pulse" r="9"/><circle class="pin-core" r="3.4"/></g>
        <g class="map-pin pin-pe" transform="translate(${B[0]} ${B[1]})"><circle class="pin-pulse" r="9"/><circle class="pin-core" r="3.4"/></g>
        <g class="map-hearts"></g>
        <g class="map-plane" opacity="0">
          <ellipse class="plane-shadow" cx="2" cy="4" rx="5" ry="1.6"/>
          <path class="plane-body" d="M8 0 C8 -0.9 6.6 -1.3 4.6 -1.3 L1.4 -1.3 L-1.6 -7.2 L-3.4 -7.2 L-1.9 -1.3 L-4.6 -1.2 L-6.1 -3.6 L-7.3 -3.6 L-6.6 0 L-7.3 3.6 L-6.1 3.6 L-4.6 1.2 L-1.9 1.3 L-3.4 7.2 L-1.6 7.2 L1.4 1.3 L4.6 1.3 C6.6 1.3 8 0.9 8 0 Z"/>
        </g>
      </svg>`;

    const path = $("#mapRoute", route);
    const plane = $(".map-plane", route);
    const hearts = $(".map-hearts", route);
    const pinPe = $(".pin-pe", route);
    const L = path.getTotalLength();
    path.style.strokeDasharray = `${L}`;
    path.style.strokeDashoffset = `${L}`;

    if (REDUCED) { path.style.strokeDashoffset = "0"; return; }

    const NS = "http://www.w3.org/2000/svg";
    const burst = () => {
      pinPe.classList.remove("arrive"); void pinPe.getBBox(); pinPe.classList.add("arrive");
      for (let i = 0; i < 7; i++) {
        const t = document.createElementNS(NS, "text");
        t.textContent = "♥";
        t.setAttribute("class", "map-heart");
        t.setAttribute("x", B[0] + rand(-6, 6));
        t.setAttribute("y", B[1] - 4);
        t.style.setProperty("--hx", `${rand(-16, 16)}px`);
        t.style.animationDelay = `${i * 0.08}s`;
        hearts.appendChild(t);
        setTimeout(() => t.remove(), 2200);
      }
    };

    const DUR = 7000;
    const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    let running = false, t0 = 0, burstDone = false;
    const frame = (now) => {
      if (!running) return;
      if (!t0) t0 = now;
      const p = ((now - t0) % DUR) / DUR;
      if (p < 0.02) burstDone = false;
      const k = Math.min(1, Math.max(0, (p - 0.06) / 0.66));     // vuelo
      const e = ease(k);
      const pt = path.getPointAtLength(e * L);
      const nx = path.getPointAtLength(Math.min(L, e * L + 1.5));
      const ang = Math.atan2(nx.y - pt.y, nx.x - pt.x) * 180 / Math.PI;
      const lift = Math.sin(Math.PI * k);                          // "altura": más grande a mitad del vuelo
      const sc = 0.85 + 0.35 * lift;
      plane.setAttribute("transform", `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)}) rotate(${ang.toFixed(1)}) scale(${sc.toFixed(3)})`);
      plane.setAttribute("opacity", p < 0.06 ? (p / 0.06).toFixed(2) : p > 0.74 ? Math.max(0, 1 - (p - 0.74) / 0.08).toFixed(2) : "1");
      $(".plane-shadow", plane).setAttribute("transform", `translate(${(lift * 2).toFixed(2)} ${(lift * 3).toFixed(2)})`);
      // la estela se dibuja detrás del avión y se borra al reiniciar
      path.style.strokeDashoffset = `${L * (1 - e) + (p > 0.9 ? L * (p - 0.9) * 10 : 0)}`;
      if (k >= 1 && !burstDone) { burstDone = true; burst(); }
      requestAnimationFrame(frame);
    };
    whenVisible(route, () => { if (!running) { running = true; t0 = 0; requestAnimationFrame(frame); } }, () => { running = false; });
  })();

  const steps = $$(".step");
  if (steps.length && typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          steps.forEach((s) => s.classList.remove("active"));
          e.target.classList.add("active");
        }
      });
    }, { rootMargin: "-42% 0px -42% 0px" });
    steps.forEach((s) => io.observe(s));
  }

  /* =========================================================
     8b. NUESTRA HISTORIA: la línea se dibuja y las fotos se revelan
     ========================================================= */
  (function timelineDraw() {
    const tl = $(".timeline");
    if (!tl) return;
    const fill = document.createElement("span");
    fill.className = "timeline-fill";
    fill.setAttribute("aria-hidden", "true");
    tl.prepend(fill);
    const memories = $$(".memory", tl);
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = tl.getBoundingClientRect();
      const tip = innerHeight * 0.62;                       // punto de la pantalla donde "va" la línea
      const p = Math.min(1, Math.max(0, (tip - r.top) / r.height));
      fill.style.transform = `scaleY(${p.toFixed(4)})`;
      memories.forEach((m) => {
        const dot = $(".memory-dot", m);
        if (!dot || m.classList.contains("lit")) return;
        if (dot.getBoundingClientRect().top < tip) m.classList.add("lit");
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    if (REDUCED) { fill.style.transform = "scaleY(1)"; memories.forEach((m) => m.classList.add("lit")); return; }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  })();

  /* =========================================================
     9. VISOR DE FOTOS (lightbox)
     ========================================================= */
  const lb = {
    el: $("#lightbox"), img: $("#lbImg"), cap: $("#lbCap"), count: $("#lbCount"),
    prev: $("#lbPrev"), next: $("#lbNext"), close: $("#lbClose"),
    items: [], i: 0, lastFocus: null
  };

  function lbShow() {
    const it = lb.items[lb.i];
    lb.img.style.animation = "none";
    void lb.img.offsetWidth;
    lb.img.style.animation = "";
    lb.img.src = it.src;
    lb.img.alt = it.alt || "";
    lb.cap.textContent = it.cap || "";
    const many = lb.items.length > 1;
    lb.count.textContent = many ? `${lb.i + 1} / ${lb.items.length}` : "";
    lb.prev.hidden = lb.next.hidden = !many;
  }

  function openLightbox(items, i = 0) {
    if (!lb.el || !items.length) return;
    lb.items = items; lb.i = i;
    lb.lastFocus = document.activeElement;
    lbShow();
    lb.el.hidden = false;
    lockScroll();
    lb.close.focus({ preventScroll: true });
  }

  function closeLightbox() {
    lb.el.hidden = true;
    unlockScroll();
    lb.lastFocus && lb.lastFocus.focus && lb.lastFocus.focus({ preventScroll: true });
  }

  const lbMove = (d) => { lb.i = (lb.i + d + lb.items.length) % lb.items.length; lbShow(); };

  if (lb.el) {
    lb.close.addEventListener("click", closeLightbox);
    lb.prev.addEventListener("click", () => lbMove(-1));
    lb.next.addEventListener("click", () => lbMove(1));
    lb.el.addEventListener("click", (e) => { if (e.target === lb.el || e.target.classList.contains("lb-figure")) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (lb.el.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") lbMove(-1);
      if (e.key === "ArrowRight") lbMove(1);
    });
    let sx = 0;
    lb.el.addEventListener("touchstart", (e) => { sx = e.changedTouches[0].clientX; }, { passive: true });
    lb.el.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50 && lb.items.length > 1) lbMove(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  const itemFromFigure = (fig) => {
    const img = $("img", fig);
    const cap = $("figcaption", fig);
    return { src: img.currentSrc || img.src, alt: img.alt, cap: cap ? cap.textContent : fig.dataset.caption || "" };
  };

  $$("[data-lightbox]").forEach((fig) => {
    fig.addEventListener("click", () => {
      const group = $$(`[data-lightbox="${fig.dataset.lightbox}"]`);
      openLightbox(group.map(itemFromFigure), group.indexOf(fig));
    });
  });

  /* =========================================================
     10. MOMENTOS JUNTOS
     ========================================================= */
  $$(".moment-card").forEach((card, cardIndex) => {
    const imgs = $$(".moment-carousel img", card);
    const tag = $(".moment-tag", card);
    const toItems = () => imgs.map((im) => ({ src: im.currentSrc || im.src, alt: im.alt, cap: tag ? tag.textContent : "" }));
    let current = Math.max(0, imgs.findIndex((im) => im.classList.contains("active")));

    let dots = [];
    if (imgs.length > 1) {
      const wrap = document.createElement("div");
      wrap.className = "moment-dots";
      wrap.innerHTML = imgs.map(() => "<i></i>").join("");
      card.appendChild(wrap);
      dots = $$("i", wrap);
      dots[current].classList.add("on");
    }

    const show = (i) => {
      imgs[current].classList.remove("active");
      dots[current] && dots[current].classList.remove("on");
      current = (i + imgs.length) % imgs.length;
      imgs[current].classList.add("active");
      dots[current] && dots[current].classList.add("on");
    };

    let timer = null;
    const play = () => {
      if (timer || imgs.length < 2 || REDUCED) return;
      timer = setTimeout(function tick() { show(current + 1); timer = setTimeout(tick, 3800); }, 1500 + cardIndex * 500);
    };
    const stop = () => { clearTimeout(timer); timer = null; };
    whenVisible(card, play, stop);

    // En celular el mensaje ya se ve siempre; tocar abre las fotos en grande.
    let swiped = false, sx = 0, sy = 0;
    card.addEventListener("touchstart", (e) => {
      swiped = false;
      sx = e.changedTouches[0].clientX; sy = e.changedTouches[0].clientY;
    }, { passive: true });
    card.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) && imgs.length > 1) {
        swiped = true;
        stop();
        show(current + (dx < 0 ? 1 : -1));
        play();
      }
    }, { passive: true });
    card.addEventListener("click", (e) => {
      if (e.target.closest(".moment-more")) return;
      if (swiped) { swiped = false; return; }
      openLightbox(toItems(), current);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(toItems(), current); }
    });
    const more = $(".moment-more", card);
    if (more && imgs.length > 1) more.textContent = `Ver las ${imgs.length} fotos`;
    more && more.addEventListener("click", (e) => { e.stopPropagation(); openLightbox(toItems(), current); });
  });

  /* =========================================================
     11. ÁLBUM EN 3D (coverflow)
     ========================================================= */
  (function coverflow() {
    const box = $("#coverflow");
    if (!box) return;
    const items = $$(".cf-item", box);
    const n = items.length;
    const caption = $("#cfCaption");
    const dotsWrap = $("#dots");
    const barEl = $("#cfBar");
    const DUR = 4200;
    let idx = 0, timer = null, visible = false, paused = false;

    if (dotsWrap) {
      dotsWrap.innerHTML = items.map((_, i) => `<button class="dot" aria-label="Ir a la foto ${i + 1}"></button>`).join("");
      $$(".dot", dotsWrap).forEach((d, i) => d.addEventListener("click", () => go(i)));
    }

    const layout = () => {
      const step = innerWidth < 600 ? 40 : 56;
      items.forEach((el, i) => {
        let o = i - idx;
        if (o > n / 2) o -= n;
        if (o < -n / 2) o += n;
        const a = Math.abs(o);
        const hidden = a > 2;
        el.style.transform = `translateX(${o * step}%) scale(${1 - a * 0.16}) rotateY(${o * -26}deg)`;
        el.style.zIndex = String(10 - a);
        el.style.opacity = hidden ? "0" : a === 0 ? "1" : a === 1 ? "0.8" : "0.4";
        el.style.filter = a ? `brightness(${1 - a * 0.28})` : "none";
        el.style.pointerEvents = hidden ? "none" : "auto";
        el.classList.toggle("is-center", o === 0);
      });
      if (caption) caption.textContent = items[idx].dataset.caption || "";
      $$(".dot", dotsWrap || document.createElement("div")).forEach((d, i) => d.classList.toggle("active", i === idx));
    };

    const restartBar = () => {
      if (!barEl) return;
      barEl.classList.remove("run");
      void barEl.offsetWidth;
      if (visible && !paused && !REDUCED) {
        barEl.style.setProperty("--dur", `${DUR}ms`);
        barEl.classList.add("run");
      }
    };

    const schedule = () => {
      clearTimeout(timer);
      restartBar();
      if (visible && !paused && !REDUCED) timer = setTimeout(() => go(idx + 1), DUR);
    };

    function go(i) {
      idx = (i + n) % n;
      layout();
      schedule();
    }

    items.forEach((el, i) => {
      el.addEventListener("click", () => {
        if (i === idx) openLightbox(items.map((f) => ({ src: $("img", f).currentSrc || $("img", f).src, alt: $("img", f).alt, cap: f.dataset.caption })), idx);
        else go(i);
      });
    });

    $("#prev") && $("#prev").addEventListener("click", () => go(idx - 1));
    $("#next") && $("#next").addEventListener("click", () => go(idx + 1));

    box.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
    });

    let sx = 0;
    box.addEventListener("touchstart", (e) => { sx = e.changedTouches[0].clientX; paused = true; schedule(); }, { passive: true });
    box.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      paused = false;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      else schedule();
    }, { passive: true });

    box.addEventListener("mouseenter", () => { paused = true; schedule(); });
    box.addEventListener("mouseleave", () => { paused = false; schedule(); });

    window.addEventListener("resize", layout);
    whenVisible(box, () => { visible = true; schedule(); }, () => { visible = false; schedule(); });
    layout();
  })();

  /* =========================================================
     12. CANCIONES: "SONANDO AHORA" + LISTA + NOTAS DEL DISCO
         (las canciones se siguen editando en el index.html)
     ========================================================= */
  (function soundtrack() {
    const grid = $("#playlist .songs-grid");
    if (!grid) return;
    const cards = $$(".song-card", grid);
    if (!cards.length) return;
    const songs = cards.map((c) => ({
      title: ($("h3", c) || {}).innerHTML || "",
      titleText: ($("h3", c) || {}).textContent || "",
      artist: ($(".song-artist", c) || {}).innerHTML || "",
      src: ($("iframe", c) || { getAttribute: () => "" }).getAttribute("src"),
      ded: ($(".song-dedication", c) || {}).innerHTML || ""
    }));
    const LABELS = [
      ["#f3b8c9", "#b85c7a"], ["#f4d692", "#a9772d"], ["#c9b8f5", "#6f55c2"], ["#a9e0d3", "#3f8f80"], ["#f7bfa4", "#c0603e"],
      ["#b8d4f5", "#4a72b8"], ["#f5c6e2", "#a8508a"], ["#e3d9a6", "#8a7a2c"], ["#f2a7a7", "#a8404a"], ["#cde8b5", "#5a8a3a"]
    ];
    const signName = (CONFIG.hisName || "").trim();

    const wrap = document.createElement("div");
    wrap.className = "album-player reveal";
    wrap.innerHTML = `
      <div class="ap-panel">
        <div class="np" aria-hidden="true">
          <span class="np-heart"><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2.1 0 3.6 1.2 4.4 2.6h2C13.8 6.2 15.3 5 17.4 5 21 5 23.1 8.6 21.6 11.9 19.5 16.4 12 21 12 21z"/></svg></span>
          <div class="np-info">
            <span class="np-kicker">Sonando ahora</span>
            <span class="np-title"></span>
            <span class="np-artist"></span>
          </div>
          <svg class="np-pulse" viewBox="0 0 300 40" preserveAspectRatio="none">
            <path class="np-line-bg" d="M0 20 H62 L70 20 L76 9 L82 31 L88 4 L94 36 L100 20 H146 L152 14 L158 26 L164 20 H206 L212 20 L218 7 L224 33 L230 20 H300"/>
            <path class="np-line" pathLength="100" d="M0 20 H62 L70 20 L76 9 L82 31 L88 4 L94 36 L100 20 H146 L152 14 L158 26 L164 20 H206 L212 20 L218 7 L224 33 L230 20 H300"/>
          </svg>
        </div>
        <ol class="tracklist" aria-label="Lista de canciones">
          ${songs.map((s, i) => `
            <li><button class="track" type="button" data-i="${i}" aria-pressed="false">
              <span class="tr-num">${String(i + 1).padStart(2, "0")}</span>
              <span class="tr-text"><span class="tr-title">${s.title}</span><span class="tr-artist">${s.artist}</span></span>
              <span class="tr-eq" aria-hidden="true"><i></i><i></i><i></i></span>
            </button></li>`).join("")}
        </ol>
      </div>
      <article class="liner" aria-live="polite">
        <p class="liner-kicker">Notas del disco · <span class="liner-num"></span></p>
        <h3 class="liner-title"></h3>
        <p class="liner-artist"></p>
        <div class="liner-player"><iframe title="" width="100%" height="152" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>
        <div class="liner-body"></div>
        ${signName ? `<p class="liner-sign">${escapeHTMLLocal(signName)} ♡</p>` : ""}
      </article>`;
    function escapeHTMLLocal(t) { return t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
    grid.replaceWith(wrap);

    const np = $(".np", wrap);
    const lTitle = $(".np-title", wrap), lArtist = $(".np-artist", wrap);
    const tracks = $$(".track", wrap);
    const liner = $(".liner", wrap), iframe = $(".liner-player iframe", wrap);
    let current = -1, swapT = null;

    function select(i, userAction) {
      if (i === current) return;
      const first = current === -1;
      current = i;
      const s = songs[i];
      tracks.forEach((b, k) => { b.classList.toggle("active", k === i); b.setAttribute("aria-pressed", k === i); });
      // el latido se detiene un instante, cambia de color y vuelve a latir
      np.classList.remove("playing");
      np.classList.add("swap");
      clearTimeout(swapT);
      swapT = setTimeout(() => {
        const [c1, c2] = LABELS[i % LABELS.length];
        np.style.setProperty("--np-c1", c1);
        np.style.setProperty("--np-c2", c2);
        lTitle.innerHTML = s.title;
        lArtist.innerHTML = s.artist;
        np.classList.remove("swap");
        setTimeout(() => np.classList.add("playing"), REDUCED ? 0 : 300);
      }, first || REDUCED ? 0 : 380);
      // notas del disco
      liner.classList.remove("show");
      void liner.offsetWidth;
      $(".liner-num", wrap).textContent = `canción ${String(i + 1).padStart(2, "0")} de ${songs.length}`;
      $(".liner-title", wrap).innerHTML = s.title;
      $(".liner-artist", wrap).innerHTML = s.artist;
      $(".liner-body", wrap).innerHTML = s.ded;
      $$(".liner-body p", wrap).forEach((p, k) => p.style.setProperty("--i", k));
      if (s.src && iframe.getAttribute("src") !== s.src) { iframe.setAttribute("src", s.src); iframe.title = `${s.titleText} en Spotify`; }
      liner.classList.add("show");
      if (userAction) {
        const r = liner.getBoundingClientRect();
        if (r.top > innerHeight * 0.75 || r.top < 0) liner.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
      }
    }

    tracks.forEach((b) => b.addEventListener("click", () => select(+b.dataset.i, true)));
    select(0, false);
  })();

  /* =========================================================
     13. CONSTELACIÓN QUE DIBUJA UN CORAZÓN
     ========================================================= */
  (function constellation() {
    const svg = $("#starSvg");
    const box = $("#starsBox");
    const text = $("#starText");
    const countEl = $("#starCount");
    if (!svg) return;
    const NS = "http://www.w3.org/2000/svg";
    const make = (tag, attrs = {}) => {
      const el = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      return el;
    };

    const heartPoint = (t) => [
      16 * Math.pow(Math.sin(t), 3) * 10,
      -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 10
    ];

    let d = "";
    for (let i = 0; i <= 240; i++) {
      const [x, y] = heartPoint((Math.PI * 2 * i) / 240);
      d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `;
    }
    d += "Z";

    const defs = make("defs");
    const grad = make("radialGradient", { id: "heartGlow", cx: "50%", cy: "45%", r: "60%" });
    grad.append(
      make("stop", { offset: "0%", "stop-color": "var(--gold)", "stop-opacity": "0.45" }),
      make("stop", { offset: "60%", "stop-color": "var(--rose)", "stop-opacity": "0.18" }),
      make("stop", { offset: "100%", "stop-color": "var(--rose)", "stop-opacity": "0" })
    );
    const halo = make("radialGradient", { id: "starHalo", cx: "50%", cy: "50%", r: "50%" });
    halo.append(
      make("stop", { offset: "0%", "stop-color": "#fff4d6", "stop-opacity": "0.55" }),
      make("stop", { offset: "35%", "stop-color": "#f6d696", "stop-opacity": "0.22" }),
      make("stop", { offset: "100%", "stop-color": "#e5a5b9", "stop-opacity": "0" })
    );
    defs.append(grad, halo);
    svg.append(defs);


    svg.append(make("path", { d, class: "heart-fill" }));
    svg.append(make("path", { d, class: "heart-guide" }));
    const line = make("path", { d, class: "heart-line" });
    svg.append(line);
    const L = line.getTotalLength();
    line.style.strokeDasharray = `${L}`;
    line.style.strokeDashoffset = `${L}`;

    const ts = [0.55, 1.45, 2.45, 3.83, 4.83, 5.73];
    const found = new Set();
    const total = CONFIG.starMessages.length;
    const starShape = "M0,-12 L2.8,-2.8 L12,0 L2.8,2.8 L0,12 L-2.8,2.8 L-12,0 L-2.8,-2.8 Z";

    const starPos = CONFIG.starMessages.map((_, i) => heartPoint(ts[i % ts.length]));
    const NSs = "http://www.w3.org/2000/svg";
    const shootTo = (from, to) => {
      if (REDUCED) return;
      const [x0, y0] = starPos[from], [x1, y1] = starPos[to];
      const ang = Math.atan2(y1 - y0, x1 - x0);
      const sg = document.createElementNS(NSs, "g");
      sg.setAttribute("class", "shoot");
      sg.innerHTML = `<path d="M0 0 L-46 0" class="shoot-tail"/><circle r="2.6" class="shoot-head"/>`;
      svg.appendChild(sg);
      const target = $$(".cstar", svg)[to];
      let t0 = 0;
      const D = 950;
      const step = (t) => {
        if (!t0) t0 = t;
        const k = Math.min(1, (t - t0) / D);
        const e = 1 - Math.pow(1 - k, 3);
        const bend = Math.sin(Math.PI * e) * 26;
        const x = x0 + (x1 - x0) * e - Math.sin(ang) * bend, y = y0 + (y1 - y0) * e + Math.cos(ang) * bend;
        sg.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang * 180 / Math.PI).toFixed(1)})`);
        sg.style.opacity = k < 0.8 ? 1 : (1 - k) / 0.2;
        if (k < 1) requestAnimationFrame(step);
        else {
          sg.remove();
          if (target && !target.classList.contains("found")) { target.classList.remove("hint"); void target.getBoundingClientRect(); target.classList.add("hint"); }
        }
      };
      requestAnimationFrame(step);
    };

    CONFIG.starMessages.forEach((msg, i) => {
      const [x, y] = heartPoint(ts[i % ts.length]);
      const g = make("g", { class: "cstar", transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, tabindex: "0", role: "button", "aria-label": `Estrella ${i + 1}` });
      g.append(make("circle", { class: "hit", r: "28" }), make("circle", { class: "halo", r: "26" }), make("circle", { class: "ring", r: "12" }), make("path", { class: "shape", d: starShape }));
      svg.append(g);

      const activate = () => {
        $$(".cstar", svg).forEach((s) => s.classList.remove("active"));
        void g.getBoundingClientRect();
        g.classList.add("active", "found");
        const wasNew = !found.has(i);
        found.add(i);

        text.classList.add("swap");
        setTimeout(() => { text.textContent = msg; text.classList.remove("swap"); }, 250);

        line.style.strokeDashoffset = `${L * (1 - found.size / total)}`;
        burstAt($(".shape", g), 12, 0.8);

        if (found.size === total && wasNew) {
          countEl.textContent = "¡Completaste nuestra constelación! Así se ve lo que siento por ti ♡";
          box.classList.add("complete");
          setTimeout(() => { burstAt(box, 40, 2.2); hearts(24); }, 900);
        } else if (found.size < total) {
          countEl.textContent = `${found.size} de ${total} estrellas encontradas`;
          if (wasNew) {
            // una estrella fugaz da la pista de la estrella más cercana que falta
            const rest = starPos.map((p, k) => k).filter((k) => !found.has(k));
            const next = rest.sort((a, b) => Math.hypot(starPos[a][0] - x, starPos[a][1] - y) - Math.hypot(starPos[b][0] - x, starPos[b][1] - y))[0];
            if (next !== undefined) setTimeout(() => shootTo(i, next), 450);
          }
        }
      };
      g.addEventListener("click", activate);
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); } });
    });
    if (countEl) countEl.textContent = `0 de ${total} estrellas encontradas`;

    /* ---------- Galaxia en espiral detrás del corazón ----------
       La galaxia se pinta UNA vez en un lienzo aparte y en cada cuadro solo se gira:
       se ve igual de rica pero cuesta muy poco, incluso en celulares sencillos. */
    const gc = document.createElement("canvas");
    gc.className = "galaxy";
    gc.setAttribute("aria-hidden", "true");
    box.insertBefore(gc, svg);
    const g2 = gc.getContext("2d");
    let GW = 0, GH = 0, GD = 1, R = 0, gal = null, sparkles = [], bgStars = [], gRun = false, glow = 1;
    const TILT = 0.46, ROT = -0.32, SPIN = 0.018;   // inclinación, giro de la galaxia y velocidad

    const sprites = {};
    const sprite = (rgb) => {
      if (sprites[rgb]) return sprites[rgb];
      const c = document.createElement("canvas"); c.width = c.height = 48;
      const x = c.getContext("2d");
      const gr = x.createRadialGradient(24, 24, 0, 24, 24, 24);
      gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(0.15, `rgba(${rgb},0.85)`);
      gr.addColorStop(0.4, `rgba(${rgb},0.18)`); gr.addColorStop(1, `rgba(${rgb},0)`);
      x.fillStyle = gr; x.fillRect(0, 0, 48, 48);
      return (sprites[rgb] = c);
    };
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    const colorFor = (k) => {
      if (k < 0.12) return pick(["255,244,220", "255,232,190"]);
      if (k < 0.35) return pick(["255,214,160", "255,196,206", "255,232,190"]);
      if (k < 0.7) return pick(["220,170,255", "229,165,185", "190,160,255", "255,214,160"]);
      return pick(["160,185,255", "190,170,255", "229,165,185"]);
    };
    const ARMS = 3;
    const armAngle = (i, k, spread) => (i % ARMS) * (Math.PI * 2 / ARMS) + k * 3.4 + gauss() * spread;

    function buildGalaxy() {
      GD = Math.min(window.devicePixelRatio || 1, 2);
      GW = box.clientWidth; GH = box.clientHeight;
      gc.width = GW * GD; gc.height = GH * GD;
      R = Math.max(GW, GH) * 0.62;
      const q = Math.min(GD, 1.5);
      const S = Math.ceil(R * 2 * q);
      gal = document.createElement("canvas");
      gal.width = gal.height = S;
      const g = gal.getContext("2d");
      g.translate(S / 2, S / 2);
      g.scale(q, q);
      g.globalCompositeOperation = "lighter";

      const halo = (r, rgb, a) => {
        const gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
        gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
        g.fillStyle = gr; g.fillRect(-r, -r, r * 2, r * 2);
      };
      halo(R * 0.95, "110,70,180", 0.16);
      halo(R * 0.6, "229,140,185", 0.13);
      halo(R * 0.34, "255,200,150", 0.3);
      halo(R * 0.16, "255,236,200", 0.55);
      halo(R * 0.07, "255,250,238", 0.85);

      const small = GW < 600;
      // neblina de color a lo largo de los brazos
      for (let i = 0; i < (small ? 180 : 280); i++) {
        const k = 0.12 + Math.pow(Math.random(), 0.9) * 0.88;
        const th = armAngle(i, k, 0.28), r = k * R;
        const rgb = k < 0.35 ? pick(["255,190,160", "255,170,200"]) : k < 0.7 ? pick(["200,130,255", "235,140,200", "170,120,255"]) : pick(["120,150,255", "160,130,255"]);
        const sz = rand(7, 15) * (small ? 0.8 : 1) * 5;
        g.globalAlpha = rand(0.05, 0.12);
        g.drawImage(sprite(rgb), Math.cos(th) * r - sz / 2, Math.sin(th) * r - sz / 2, sz, sz);
      }
      // estrellas de los brazos y del disco
      for (let i = 0; i < (small ? 1100 : 1800); i++) {
        const disk = Math.random() < 0.22;
        const k = disk ? Math.pow(Math.random(), 1.4) : Math.pow(Math.random(), 0.8);
        const th = disk ? Math.random() * Math.PI * 2 : armAngle(i, k, 0.42 - k * 0.22);
        const r = k * R;
        const sz = (k < 0.1 ? rand(1.2, 2.2) : rand(0.55, 1.7)) * 5;
        g.globalAlpha = k < 0.1 ? rand(0.4, 0.8) : rand(0.4, 0.95);
        g.drawImage(sprite(colorFor(k)), Math.cos(th) * r - sz / 2, Math.sin(th) * r - sz / 2, sz, sz);
      }

      // estrellas que titilan encima (giran junto con la galaxia)
      sparkles = Array.from({ length: small ? 70 : 120 }, (_, i) => {
        const k = Math.pow(Math.random(), 0.8);
        return { k, th: armAngle(i, k, 0.35), s: rand(1, 2.2), rgb: colorFor(k), tw: Math.random() * 6.28, sp: rand(0.8, 2.4) };
      });
      bgStars = Array.from({ length: small ? 70 : 130 }, () => ({
        x: Math.random(), y: Math.random(), s: rand(0.3, 1), tw: Math.random() * 6.28, sp: rand(0.5, 1.8), rgb: pick(["255,255,255", "206,222,255", "255,238,210"])
      }));
    }

    function drawGalaxy(now) {
      const t = now / 1000;
      const target = box.classList.contains("complete") ? 1.55 : 1;
      glow += (target - glow) * 0.03;
      g2.setTransform(GD, 0, 0, GD, 0, 0);
      g2.clearRect(0, 0, GW, GH);
      g2.globalCompositeOperation = "lighter";

      // estrellas lejanas
      for (const b of bgStars) {
        g2.globalAlpha = (0.35 + 0.45 * Math.sin(t * b.sp + b.tw)) * 0.8;
        const sz = b.s * 5;
        g2.drawImage(sprite(b.rgb), b.x * GW - sz / 2, b.y * GH - sz / 2, sz, sz);
      }

      const spin = REDUCED ? 0 : t * SPIN;
      g2.save();
      g2.translate(GW / 2, GH / 2);
      g2.rotate(ROT);
      g2.scale(1, TILT);
      g2.rotate(spin);
      g2.globalAlpha = 1;
      g2.drawImage(gal, -R, -R, R * 2, R * 2);
      if (glow > 1.01) { g2.globalAlpha = glow - 1; g2.drawImage(gal, -R, -R, R * 2, R * 2); }   // más luz al completar
      g2.restore();

      // destellos que titilan, siguiendo el mismo giro
      const cr = Math.cos(ROT), sr = Math.sin(ROT);
      for (const p of sparkles) {
        const th = p.th + spin, r = p.k * R;
        const px = Math.cos(th) * r, py = Math.sin(th) * r * TILT;
        const x = GW / 2 + px * cr - py * sr, y = GH / 2 + px * sr + py * cr;
        if (x < -10 || y < -10 || x > GW + 10 || y > GH + 10) continue;
        const tw = Math.max(0, Math.sin(t * p.sp + p.tw));
        g2.globalAlpha = Math.min(1, tw * 0.95 * glow);
        const sz = p.s * 6;
        g2.drawImage(sprite(p.rgb), x - sz / 2, y - sz / 2, sz, sz);
      }
      g2.globalAlpha = 1;
      g2.globalCompositeOperation = "source-over";
    }

    // de día no hay galaxia: se ve un atardecer (CSS) y el lienzo no trabaja
    const gLoop = (now) => {
      if (!gRun) return;
      if (!document.body.classList.contains("light")) drawGalaxy(now);
      requestAnimationFrame(gLoop);
    };
    buildGalaxy();
    if (REDUCED) drawGalaxy(0);
    else whenVisible(box, () => { if (!gRun) { gRun = true; requestAnimationFrame(gLoop); } }, () => { gRun = false; });
    let gT = null;
    window.addEventListener("resize", () => {
      clearTimeout(gT);
      gT = setTimeout(() => {
        if (box.clientWidth !== GW || Math.abs(box.clientHeight - GH) > 40) { buildGalaxy(); if (REDUCED) drawGalaxy(0); }
      }, 200);
    });
  })();

  /* =========================================================
     14. LA CARTA
     ========================================================= */
  const seal = $("#openLetter");
  const envelope = $("#envelope");
  const envWrap = $("#envelopeWrap");
  const letter = $("#letterPaper");
  if (seal && envelope && letter) {
    $$("p, .signature", letter).forEach((el, i) => el.style.setProperty("--i", i));
    // Máquina de escribir: el texto aparece letra por letra, con pausas naturales
    const parts = $$("p", letter).map((p) => ({ el: p, html: p.innerHTML, text: p.textContent }));
    const sign = $(".signature", letter);
    let skip = false, lastUserScroll = 0;
    ["wheel", "touchmove", "keydown"].forEach((ev) => window.addEventListener(ev, () => { lastUserScroll = performance.now(); }, { passive: true }));
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const caret = document.createElement("span");
    caret.className = "type-caret";
    caret.setAttribute("aria-hidden", "true");

    const follow = () => {
      if (performance.now() - lastUserScroll < 2500) return;          // si ella está moviendo la página, no la fuerza
      const r = caret.getBoundingClientRect();
      if (r.bottom > innerHeight - 90) window.scrollBy({ top: r.bottom - innerHeight + 160, behavior: "smooth" });
    };

    const finish = () => {
      parts.forEach((p) => { p.el.innerHTML = p.html; p.el.classList.add("typed"); });
      caret.remove();
      letter.classList.remove("typing");
      letter.classList.add("typed-all");
      if (sign) sign.classList.add("write");
      if (!finish.done) { finish.done = true; setTimeout(() => window.petalRain && window.petalRain(34), 2400); }
    };

    async function typeLetter() {
      letter.classList.add("typing");
      letter.setAttribute("aria-busy", "true");
      parts.forEach((p) => { p.el.textContent = ""; });
      for (const p of parts) {
        if (skip) break;
        p.el.classList.add("typed");
        p.el.appendChild(caret);
        const txt = document.createTextNode("");
        p.el.insertBefore(txt, caret);
        for (const ch of p.text) {
          if (skip) break;
          txt.data += ch;
          let d = 26 + Math.random() * 22;
          if (ch === "," || ch === ";") d += 170;
          else if (ch === "." || ch === "!" || ch === "?" || ch === "…") d += 360;
          else if (ch === ":") d += 260;
          if (Math.random() < 0.06) follow();
          await wait(d);
        }
        if (skip) break;
        p.el.innerHTML = p.html;              // conserva negritas u otros detalles del texto original
        await wait(420);
        follow();
      }
      finish();
      letter.removeAttribute("aria-busy");
    }
    letter.addEventListener("click", () => { if (letter.classList.contains("typing")) { skip = true; finish(); } });

    seal.addEventListener("click", () => {
      burstAt(seal, 26, 1.3);
      envelope.classList.add("open");
      setTimeout(() => {
        envWrap.classList.add("gone");
        letter.hidden = false;
        letter.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
        if (REDUCED) finish();
        else setTimeout(typeLetter, 900);
      }, REDUCED ? 0 : 1600);
    });
  }

  /* =========================================================
     15. MACHU PICCHU: PASE DE ABORDAR, CARTA DEL VIAJE Y LISTA
     ========================================================= */
  (function trip() {
    const flightAt = new Date(CONFIG.flightDate);
    const ticket = $("#ticket");
    const cd = $("#flight-countdown");
    const setText = (sel, v) => { const el = $(sel); if (el && v) el.textContent = v; };

    setText("#tFromCode", CONFIG.tripFrom && CONFIG.tripFrom.code);
    setText("#tFromCity", CONFIG.tripFrom && CONFIG.tripFrom.city);
    setText("#tToCode", CONFIG.tripTo && CONFIG.tripTo.code);
    setText("#tToCity", CONFIG.tripTo && CONFIG.tripTo.city);
    setText("#tDate", flightAt.toLocaleDateString("es-PE", { day: "numeric", month: "short", year: "numeric" }).replace(".", ""));
    // Fecha y hora en que se abre la carta del talón
    const letterAt = new Date((CONFIG.tripLetter && CONFIG.tripLetter.openAt) || CONFIG.flightDate);
    const letterWhen = `${letterAt.toLocaleDateString("es-PE", { day: "numeric", month: "long" })} a las ${letterAt.toLocaleTimeString("es-PE", { hour: "numeric", minute: "2-digit" })}`;
    setText("#stubNote", `Se abre el ${letterWhen}`);

    // Carta del talón
    const btn = $("#tripLetterBtn");
    const unlockStub = (preview) => {
      if (!ticket || ticket.classList.contains("unlocked")) return;
      ticket.classList.add("unlocked");
      setText("#stubLock", "💌");
      setText("#stubNote", preview ? "Vista previa: ella todavía la verá cerrada." : "¡Llegó el momento! Ya puedes abrirla ♡");
      if (btn) btn.hidden = false;
    };
    btn && btn.addEventListener("click", () => {
      burstAt(btn, 30, 1.6);
      hearts(24);
      const L = CONFIG.tripLetter || {};
      setTimeout(() => openReader({ kicker: "Carta para el día del viaje ✈️", title: L.title || "", text: L.text || [] }), REDUCED ? 0 : 500);
    });

    // Cuenta regresiva
    if (cd) {
      const els = ["#cd-days", "#cd-hours", "#cd-minutes", "#cd-seconds"].map((s) => $(s));
      const plane = $(".t-plane");
      let timer = null;
      const set = (el, v) => {
        if (!el || el.textContent === v) return;
        el.textContent = v;
        if (!REDUCED) { el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); }
      };
      const update = () => {
        const diff = flightAt.getTime() - Date.now();
        if (diff <= 0) {
          cd.innerHTML = `<div class="cd-arrived">¡Hoy volamos a Cusco! ✈️✨</div>`;
          if (ticket && !$(".boarded-stamp", ticket)) {
            const st = document.createElement("div");
            st.className = "boarded-stamp";
            st.setAttribute("aria-hidden", "true");
            st.innerHTML = `<span>Embarcado</span><small>${flightAt.toLocaleDateString("es-PE", { day: "numeric", month: "short", year: "numeric" }).replace(".", "")} ✈</small>`;
            $(".ticket-main", ticket).appendChild(st);
            ticket.classList.add("boarded");
          }
          setText("#cdLabel", "Embarque");
          if (plane) plane.style.setProperty("--trip-p", "92%");
          unlockStub(false);
          clearInterval(timer);
          return;
        }
        set(els[0], pad(Math.floor(diff / 86400000)));
        set(els[1], pad(Math.floor((diff % 86400000) / 3600000)));
        set(els[2], pad(Math.floor((diff % 3600000) / 60000)));
        set(els[3], pad(Math.floor((diff % 60000) / 1000)));
        // el avión avanza en los últimos 60 días
        if (plane) {
          const days = diff / 86400000;
          const p = Math.min(1, Math.max(0, 1 - days / 60));
          plane.style.setProperty("--trip-p", `${8 + p * 84}%`);
        }
      };
      update();
      timer = setInterval(update, 1000);
    }
    if (PREVIEW) unlockStub(true);

    // Revisa cada segundo si ya es la hora de la carta (aunque la página siga abierta)
    const checkLetter = () => {
      if (!ticket || ticket.classList.contains("unlocked")) return true;
      const left = letterAt.getTime() - Date.now();
      if (left <= 0) { unlockStub(false); return true; }
      if (left < 48 * 3600000) {
        const h = Math.floor(left / 3600000), m = Math.floor((left % 3600000) / 60000), sec = Math.floor((left % 60000) / 1000);
        setText("#stubNote", `Se abre en ${h ? h + " h " : ""}${m} min ${pad(sec)} s`);
      }
      return false;
    };
    if (!checkLetter()) {
      const lt = setInterval(() => { if (checkLetter()) clearInterval(lt); }, 1000);
    }

    // Lista "Lo que quiero vivir contigo allá"
    const list = $("#tripItems");
    if (list && CONFIG.tripPlans) {
      const done = new Set(store.get("trip-done-v5", []));
      const total = CONFIG.tripPlans.length;
      const barEl = $("#tripBar");
      list.innerHTML = CONFIG.tripPlans.map((t, i) => `
        <button class="trip-item${done.has(i) ? " done" : ""}" type="button" aria-pressed="${done.has(i)}">
          <span class="trip-check" aria-hidden="true">✓</span>
          <span class="trip-text">${t}</span>
        </button>`).join("");
      const refresh = () => { if (barEl) barEl.style.width = `${(done.size / total) * 100}%`; };
      refresh();
      $$(".trip-item", list).forEach((item, i) => {
        item.addEventListener("click", () => {
          const on = item.classList.toggle("done");
          item.setAttribute("aria-pressed", on);
          on ? done.add(i) : done.delete(i);
          store.set("trip-done-v5", [...done]);
          refresh();
          if (on) burstAt($(".trip-check", item), 12, 0.8);
          if (on && done.size === total) hearts(24);
        });
      });
    }
  })();

  /* =========================================================
     16. 10 SUEÑOS (se guardan en el navegador)
     ========================================================= */
  const dreamsGrid = $("#dreamsGrid");
  if (dreamsGrid) {
    const done = new Set(store.get("dreams-done-v2", []));
    const total = CONFIG.dreams.length;
    const barFill = $("#dreamsBar");
    const countTxt = $("#dreamsCount");

    dreamsGrid.innerHTML = CONFIG.dreams.map((text, i) => `
      <button class="dream reveal${done.has(i) ? " done" : ""}" type="button" aria-pressed="${done.has(i)}" style="transition-delay:${(i % 4) * 70}ms">
        <span class="dream-num">${i + 1}</span>
        <span class="dream-text">${text}</span>
      </button>`).join("");

    const refresh = () => {
      if (barFill) barFill.style.width = `${(done.size / total) * 100}%`;
      if (countTxt) countTxt.textContent = done.size === total ? `¡Los ${total} cumplidos! ♡` : `${done.size} de ${total} cumplidos`;
    };
    refresh();

    $$(".dream", dreamsGrid).forEach((btn, i) => {
      btn.addEventListener("click", (e) => {
        const isDone = btn.classList.toggle("done");
        btn.setAttribute("aria-pressed", isDone);
        isDone ? done.add(i) : done.delete(i);
        store.set("dreams-done-v2", [...done]);
        refresh();
        if (isDone) {
          burstAt($(".dream-num", btn), 14, 0.9);
          if (done.size === total) hearts(30);
        }
      });
      btn.addEventListener("transitionend", () => { btn.style.transitionDelay = "0ms"; }, { once: true });
    });
  }

  /* =========================================================
     17. SORPRESA CON PALABRA SECRETA
     ========================================================= */
  const secretForm = $("#secretForm");
  const secretBox = $("#secretBox");
  if (secretForm && secretBox) {
    const input = $("#secretInput");
    const hint = $("#secretHint");
    const normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
    const valid = CONFIG.secretWords.map(normalize);
    let attempts = 0;

    secretForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = normalize(input.value);
      if (!val) { hint.textContent = "Escribe la palabra para abrir el mensaje."; return; }

      if (valid.includes(val)) {
        secretBox.classList.add("unlocked");
        $("#secretCaption").textContent = CONFIG.secretCaption;
        $("#secretMsg").textContent = CONFIG.secretMessage;
        $("#secretReveal").hidden = false;
        burstAt($(".lock", secretBox), 36, 1.8);
        hearts(26);
      } else {
        attempts++;
        hint.textContent = attempts >= 2 ? CONFIG.secretHint : "Esa no es. Inténtalo otra vez ♡";
        secretBox.classList.remove("shake");
        void secretBox.offsetWidth;
        secretBox.classList.add("shake");
        input.select();
      }
    });
  }

  /* =========================================================
     18. LA PREGUNTA FINAL
     ========================================================= */
  const actions = $("#actions");
  const noBtn = $("#no");
  const yesBtn = $("#yes");
  const finalMsg = $("#final");
  const noTexts = ["¿Segura? 🥺", "Piénsalo bien…", "Mira el otro botón 👉", "No te escapas 😌", "Última oportunidad…", "Casi… 🙈"];
  let noCount = 0;

  if (noBtn && actions && yesBtn) {
    const overlaps = (a, b) => !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
    const moveNo = () => {
      noBtn.classList.add("runaway");
      const box = actions.getBoundingClientRect();
      noCount++;
      const grow = Math.min(1.5, 1 + noCount * 0.08);
      yesBtn.style.setProperty("--grow", grow);
      const y0 = yesBtn.getBoundingClientRect();
      const cur = parseFloat(getComputedStyle(yesBtn).getPropertyValue("--grow")) || 1;
      const ex = (y0.width / cur) * (grow - 1) / 2 + 22;
      const ey = (y0.height / cur) * (grow - 1) / 2 + 22;
      const yes = { left: y0.left - ex, right: y0.right + ex, top: y0.top - ey, bottom: y0.bottom + ey };
      const w = noBtn.offsetWidth, h = noBtn.offsetHeight;
      let x = 0, y = 0, ok = false;
      for (let k = 0; k < 40 && !ok; k++) {
        x = rand(0, Math.max(0, box.width - w));
        y = rand(0, Math.max(0, box.height - h));
        ok = !overlaps({ left: box.left + x, right: box.left + x + w, top: box.top + y, bottom: box.top + y + h }, yes);
      }
      if (!ok) y = Math.max(0, box.height - h); // si no hay hueco, al fondo del área
      noBtn.style.left = `${x}px`;
      noBtn.style.top = `${y}px`;
      noBtn.textContent = noTexts[(noCount - 1) % noTexts.length];
    };
    noBtn.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") moveNo(); });
    noBtn.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") { e.preventDefault(); moveNo(); } });
    noBtn.addEventListener("click", (e) => { e.preventDefault(); moveNo(); });
  }

  if (yesBtn) {
    yesBtn.addEventListener("click", () => {
      if (yesBtn.disabled) return;
      yesBtn.disabled = true;
      yesBtn.textContent = "¡Sí! ♡";
      yesBtn.style.setProperty("--grow", 1.15);
      noBtn && noBtn.classList.add("gone");
      finalMsg && finalMsg.classList.add("show");
      burstAt(yesBtn, 40, 2);
      fireworks(8);
      hearts(44);
    });
  }

  /* =========================================================
     18b. LECTOR DE CARTAS (compartido)
     ========================================================= */
  const reader = {
    el: $("#reader"), kicker: $("#readerKicker"), title: $("#readerTitle"),
    body: $("#readerBody"), sign: $("#readerSign"), close: $("#readerClose"), paper: $("#readerPaper"),
    lastFocus: null
  };
  const escapeHTML = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function openReader({ kicker = "", title = "", text = [], sign = `${CONFIG.hisName || ""} ♡`.trim() }) {
    if (!reader.el) return;
    reader.lastFocus = document.activeElement;
    reader.kicker.textContent = kicker;
    reader.title.textContent = title;
    reader.sign.textContent = sign;
    reader.body.innerHTML = text.map((t, i) => `<p style="--i:${i}">${escapeHTML(t)}</p>`).join("");
    reader.paper.style.animation = "none";
    void reader.paper.offsetWidth;
    reader.paper.style.animation = "";
    reader.paper.scrollTop = 0;
    reader.el.hidden = false;
    lockScroll();
    reader.close.focus({ preventScroll: true });
  }

  function closeReader() {
    reader.el.hidden = true;
    unlockScroll();
    reader.lastFocus && reader.lastFocus.focus && reader.lastFocus.focus({ preventScroll: true });
  }

  if (reader.el) {
    reader.close.addEventListener("click", closeReader);
    reader.el.addEventListener("click", (e) => { if (e.target === reader.el) closeReader(); });
    document.addEventListener("keydown", (e) => { if (!reader.el.hidden && e.key === "Escape") closeReader(); });
  }

  /* =========================================================
     18c. ÁBRELA CUANDO…
     ========================================================= */
  const owGrid = $("#owGrid");
  if (owGrid && CONFIG.openWhen) {
    const readSet = new Set(store.get("openwhen-read", []));
    const readDates = store.get("openwhen-dates", {});
    const readLabel = (i) => {
      const d = readDates[i] ? new Date(readDates[i]) : null;
      return d && !isNaN(d) ? `leída el ${d.toLocaleDateString("es-PE", { day: "numeric", month: "short" }).replace(".", "")} ♡` : "leída ♡";
    };
    owGrid.innerHTML = CONFIG.openWhen.map((c, i) => `
      <button class="ow-card reveal${readSet.has(i) ? " read" : ""}" type="button" style="transition-delay:${(i % 3) * 80}ms" aria-label="Ábrela cuando ${escapeHTML(c.when)}">
        <span class="ow-read">${readLabel(i)}</span>
        <span class="ow-seal" aria-hidden="true">${c.icon || "♡"}</span>
        <span class="ow-label">Ábrela cuando</span>
        <span class="ow-when">${escapeHTML(c.when)}</span>
      </button>`).join("");

    $$(".ow-card", owGrid).forEach((card, i) => {
      card.addEventListener("transitionend", () => { card.style.transitionDelay = "0ms"; }, { once: true });
      card.addEventListener("click", () => {
        const c = CONFIG.openWhen[i];
        card.classList.add("opening");
        burstAt($(".ow-seal", card), 14, 0.9);
        if (!REDUCED) {
          const r = card.getBoundingClientRect();
          const fly = document.createElement("div");
          fly.className = "ow-fly";
          fly.setAttribute("aria-hidden", "true");
          fly.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
          fly.innerHTML = `<div class="owf-env"><div class="owf-back"></div><div class="owf-paper"><span>${c.icon || "♡"}</span><i></i><i></i><i></i></div><div class="owf-front"></div><div class="owf-flap"></div></div>`;
          document.body.appendChild(fly);
          const tx = innerWidth / 2 - (r.left + r.width / 2), ty = innerHeight / 2 - (r.top + r.height / 2);
          const sc = Math.min(1.6, (innerWidth * 0.8) / r.width);
          fly.style.setProperty("--tx", `${tx}px`); fly.style.setProperty("--ty", `${ty}px`); fly.style.setProperty("--sc", sc.toFixed(2));
          requestAnimationFrame(() => fly.classList.add("go"));
          setTimeout(() => fly.classList.add("flap"), 650);
          setTimeout(() => fly.classList.add("paper"), 1000);
          setTimeout(() => fly.classList.add("fade"), 1380);
          setTimeout(() => fly.remove(), 1900);
        }
        setTimeout(() => {
          openReader({ kicker: "Ábrela cuando…", title: c.when.charAt(0).toUpperCase() + c.when.slice(1), text: c.text });
          card.classList.remove("opening");
          card.classList.add("read");
          if (!readSet.has(i)) {
            readSet.add(i);
            readDates[i] = new Date().toISOString();
            store.set("openwhen-read", [...readSet]);
            store.set("openwhen-dates", readDates);
            $(".ow-read", card).textContent = readLabel(i);
          }
        }, REDUCED ? 0 : 1400);
      });
    });
  }

  /* =========================================================
     18d. CÁPSULA DEL TIEMPO
     ========================================================= */
  const capsWrap = $("#capsules");
  if (capsWrap && CONFIG.capsules) {
    const fmtDate = (d) => d.toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" });
    const caps = CONFIG.capsules.map((c) => ({ ...c, at: new Date(c.date) }));

    capsWrap.innerHTML = caps.map((c, i) => `
      <article class="capsule reveal" data-i="${i}" style="transition-delay:${(i % 2) * 90}ms">
        <div class="capsule-orb"><span></span></div>
        <h3 class="capsule-title">${escapeHTML(c.title)}</h3>
        <p class="capsule-date">Se abre el ${fmtDate(c.at)}</p>
        <div class="capsule-cd" aria-label="Tiempo que falta"></div>
        <p class="capsule-note"></p>
        <button class="btn" type="button" hidden>Abrir cápsula ♡</button>
      </article>`).join("");

    capsWrap.classList.toggle("single", caps.length === 1);
    const cards = $$(".capsule", capsWrap);

    const render = () => {
      const now = Date.now();
      caps.forEach((c, i) => {
        const card = cards[i];
        const orb = $(".capsule-orb span", card);
        const cdEl = $(".capsule-cd", card);
        const note = $(".capsule-note", card);
        const btn = $(".btn", card);
        const diff = c.at.getTime() - now;
        const open = PREVIEW || diff <= 0;

        if (open) {
          if (!card.classList.contains("unlocked")) {
            card.classList.add("unlocked");
            orb.textContent = c.icon || "💌";
            cdEl.hidden = true;
            note.textContent = PREVIEW && diff > 0 ? "Vista previa: ella todavía la verá cerrada." : "Llegó el día. Ya puedes abrirla ♡";
            btn.hidden = false;
          }
          return;
        }

        if (orb.dataset.state !== "locked") {
          orb.dataset.state = "locked";
          orb.innerHTML = `<svg class="hourglass" viewBox="0 0 40 56" aria-hidden="true">
            <path class="hg-frame" d="M6 3h28M6 53h28"/>
            <path class="hg-glass" d="M9 4c0 12 9 15 9 24s-9 12-9 24h22c0-12-9-15-9-24s9-12 9-24z"/>
            <path class="hg-top" d="M11 9h18c-1 7-7 10-9 15-2-5-8-8-9-15z"/>
            <path class="hg-bottom" d="M11 50h18c-2-6-6-8-9-8s-7 2-9 8z"/>
            <line class="hg-stream" x1="20" y1="25" x2="20" y2="48"/>
          </svg>`;
        }
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        cdEl.innerHTML = [[d, "días"], [h, "horas"], [m, "min"], [s, "seg"]]
          .map(([v, l]) => `<div><b>${pad(v)}</b><small>${l}</small></div>`).join("");
        note.textContent = "Todavía no, mi amor. Ten paciencia ♡";
      });
    };

    cards.forEach((card, i) => {
      card.addEventListener("transitionend", () => { card.style.transitionDelay = "0ms"; }, { once: true });
      $(".btn", card).addEventListener("click", (e) => {
        const c = caps[i];
        burstAt(e.currentTarget, 30, 1.6);
        hearts(22);
        setTimeout(() => openReader({ kicker: `Cápsula del tiempo · ${fmtDate(c.at)}`, title: c.title, text: c.text }), REDUCED ? 0 : 500);
      });
    });

    render();
    setInterval(render, 1000);
  }

  /* =========================================================
     18e. ANIMALITOS: cacatúas ninfa (Milo y Gringo), perros y gatos
     ========================================================= */
  (function critters() {
    let uidN = 0;
    const uid = () => `cr${++uidN}`;

    const BIRD_PAL = {
      gris: {
        bodyL: "#c9c9cf", body: "#9a9aa2", bodyD: "#62626b", under: "#b3b3ba",
        wingL: "#a2a2aa", wing: "#828289", wingD: "#4f4f57", patch: "#f7f7f3", patchD: "#cfcfc7",
        head: "#f6d64a", headL: "#fdeb92", headD: "#cfa21e", nape: "#9c9ca4",
        crest: "#f1cc3c", crestTip: "#7f7f87", tail: "#6e6e77", tailD: "#3f3f47", tailL: "#9a9aa3",
        beak: "#8f8a86", beakL: "#c6c0ba", beakD: "#57524e", feet: "#7b7474", feetL: "#a39b9a", feetD: "#4a4444",
        ring: "#b9b2a6", iris: ["#4a2c1c", "#1d100a"]
      },
      lutino: {
        bodyL: "#fffdf3", body: "#f4ecd0", bodyD: "#cdbf8c", under: "#fbf4dc",
        wingL: "#fbf3d6", wing: "#efe2b4", wingD: "#c9b678", patch: "#fffdf6", patchD: "#e6d9b0",
        head: "#f8da52", headL: "#fff2ad", headD: "#dcb22b", nape: "#f3e7bf",
        crest: "#f5d447", crestTip: "#f8e8a6", tail: "#ebdfb2", tailD: "#c2af74", tailL: "#fbf5df",
        beak: "#e8d6c2", beakL: "#f8ede0", beakD: "#b39c86", feet: "#ebb3aa", feetL: "#f6d0c9", feetD: "#c58b82",
        ring: "#efdcc4", iris: ["#a3283c", "#4a0a16"]
      }
    };
    const birdPal = (i) => BIRD_PAL[((typeof CONFIG !== "undefined" && CONFIG.birds && CONFIG.birds[i]) || {}).color] || BIRD_PAL.gris;

    /* Dibujos con volumen de ilustración: cada pieza conserva su clase animada. */
    const softGradient = (id, light, mid, dark, cx = '.32', cy = '.22') =>
      `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".85"><stop stop-color="${light}"/><stop offset=".48" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></radialGradient>`;
    const petEye = (id, x, y, rx, ry, lid, cat = false) => `
      <ellipse cx="${x}" cy="${y + .3}" rx="${rx + .65}" ry="${ry + .65}" fill="#30282b"/>
      <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id}eye)"/>
      <ellipse ${cat ? 'class="c-pupil"' : ''} cx="${x + .25}" cy="${y + .15}" rx="${cat ? rx * .22 : rx * .58}" ry="${ry * .86}" fill="#100e15"/>
      <ellipse cx="${x - rx * .3}" cy="${y - ry * .4}" rx="${rx * .3}" ry="${ry * .25}" fill="#fffdf6"/>
      <circle cx="${x + rx * .4}" cy="${y + ry * .4}" r="${rx * .13}" fill="#fef5d9" opacity=".75"/>
      <ellipse class="p-lid" cx="${x}" cy="${y}" rx="${rx + 1}" ry="${ry + 1}" fill="${lid}"/>`;

    /* Ninfas: pecho redondo, máscara facial amplia y alas de plumas individuales. */
    const perchedSVG = (p) => {
      const id = uid();
      const pale = p === BIRD_PAL.lutino;
      const body = 'M52 37 C68 35 78 49 77 67 C76 83 67 96 54 98 C41 99 33 89 33 74 C32 57 38 43 52 37Z';
      const wing = 'M45 43 C58 42 65 55 61 70 C58 85 46 101 35 109 C28 95 29 78 33 63 C35 53 39 46 45 43Z';
      const feathers = Array.from({length:7}, (_,i) => {
        const x=32+i*3.5, y=65+i*.7, end=110-i*4.2;
        return `<path d="M${x} ${y} Q${x+9} ${y-5} ${x+7} ${y+10} Q${x+4} ${end-5} ${x-1} ${end} Q${x-4} ${end-12} ${x} ${y}Z" fill="url(#${id}wing)" stroke="${p.wingD}" stroke-width=".45"/><path d="M${x+3} ${y+5} Q${x+4} ${end-17} ${x} ${end-3}" fill="none" stroke="${p.wingL}" stroke-width=".55" opacity=".65"/>`;
      }).join('');
      return `<svg viewBox="0 -12 100 128" aria-hidden="true" focusable="false">
        <defs>
          ${softGradient(id+'body',p.bodyL,p.body,p.bodyD)}
          ${softGradient(id+'wing',p.wingL,p.wing,p.wingD)}
          ${softGradient(id+'face','#fff6b8',p.head,p.headD)}
          ${softGradient(id+'cheek','#ffb54c','#f47926','#cf4b21')}
          ${softGradient(id+'beak',p.beakL,p.beak,p.beakD)}
          ${softGradient(id+'eye',p.iris[0],p.iris[1],'#100e16')}
          ${softGradient(id+'white','#ffffff',p.patch,p.patchD)}
          <clipPath id="${id}wingClip"><path d="${wing}"/></clipPath>
          <clipPath id="${id}bodyClip"><path d="${body}"/></clipPath>
        </defs>
        <g class="t-bird">
          <g class="t-tail">
            <path d="M42 83 Q30 102 12 121 Q13 126 18 124 Q38 109 49 88Z" fill="${p.tailD}"/>
            <path d="M46 87 Q38 110 25 127 Q31 131 35 125 Q48 110 53 91Z" fill="${p.tail}"/>
            <path d="M51 90 Q48 112 39 125 Q43 128 46 123 Q56 107 56 91Z" fill="${p.tailL}"/>
            <path d="M44 90 L16 122 M49 94 L30 126 M54 95 L42 124" stroke="${p.tailL}" stroke-width=".65" fill="none"/>
          </g>
          <g class="t-body">
            <path d="${body}" fill="url(#${id}body)"/>
            <g clip-path="url(#${id}bodyClip)">
              <ellipse cx="65" cy="59" rx="15" ry="25" fill="${p.under}" opacity=".42"/>
              <path d="M62 46 Q70 48 73 56 M61 56 Q68 60 72 58 M62 67 Q68 71 73 67 M58 78 Q65 83 70 79 M53 87 Q59 91 65 86" fill="none" stroke="${p.bodyD}" stroke-width=".65" opacity=".26" stroke-linecap="round"/>
              <path d="M67 45 Q77 57 73 70" fill="none" stroke="${p.bodyL}" stroke-width="1.5" opacity=".75"/>
            </g>
            <g class="t-wing">
              <path d="${wing}" fill="url(#${id}wing)"/>
              <g clip-path="url(#${id}wingClip)">
                ${feathers}
                <path d="M29 40 L65 38 L66 64 Q61 76 57 74 Q52 79 48 76 Q43 81 39 76 Q35 80 29 74Z" fill="url(#${id}wing)"/>
                <path d="M48 47 C57 47 62 56 59 70 L54 84 Q47 75 47 65 Q44 55 48 47Z" fill="url(#${id}white)"/>
                <path d="M51 51 Q55 64 54 77 M55 53 Q59 64 57 74" stroke="${p.patchD}" stroke-width=".7" fill="none"/>
                <path d="M35 57 Q39 61 43 58 M33 64 Q38 68 42 65 M32 71 Q37 75 42 71 M39 50 Q42 53 45 51" stroke="${p.wingD}" stroke-width=".7" opacity=".5" fill="none"/>
              </g>
              <path d="M43 46 Q34 57 33 72" stroke="${p.bodyL}" stroke-width="1.2" fill="none" opacity=".7"/>
            </g>
          </g>
          <g class="t-feet" fill="none" stroke-linecap="round">
            <path d="M49 94 L50 99 M61 94 L61 99 M50 99 Q45 96 44 101 M50 99 Q53 97 55 101 M61 99 Q57 97 56 101 M61 99 Q65 97 66 101" stroke="${p.feetD}" stroke-width="2.8"/>
            <path d="M49 94 L50 98 M61 94 L61 98 M45 99 L48 99 M52 99 L54 100 M57 99 L60 99 M63 99 L65 100" stroke="${p.feetL}" stroke-width="1.1"/>
          </g>
          <g class="t-head">
            <g class="t-crest" fill="url(#${id}face)">
              <path d="M54 14 Q46 1 36 -3 Q45 -3 59 13Z"/>
              <path d="M58 13 Q52 -4 45 -11 Q57 -7 63 14Z"/>
              <path d="M63 13 Q63 -4 57 -12 Q68 -6 67 15Z"/>
              <path d="M67 15 Q73 3 69 -6 Q78 3 71 19Z"/>
              <path d="M55 10 Q49 0 44 -4 M62 9 Q61 -2 58 -6" stroke="#fff9d2" stroke-width=".7" fill="none"/>
            </g>
            <path d="M47 33 Q47 43 60 46 Q74 45 79 34Z" fill="${p.bodyD}" opacity=".2"/>
            <path d="M44 25 C44 12 54 8 64 10 C77 10 82 20 80 31 C79 42 67 47 56 43 C47 41 41 34 44 25Z" fill="url(#${id}face)"/>
            <path d="M44 24 Q44 14 54 11 Q48 21 50 31 Q51 39 57 42 Q44 40 44 31Z" fill="${p.nape}" opacity=".7"/>
            <path d="M50 38 l3 4 2 -2 3 4 2 -2 3 3 3 -2" fill="none" stroke="${p.headL}" stroke-width="1.2" opacity=".7"/>
            <ellipse cx="69" cy="34" rx="6.4" ry="6" fill="url(#${id}cheek)"/>
            <path d="M65 30 Q68 28 71 30" stroke="#ffca6b" stroke-width=".8" opacity=".7" fill="none"/>
            <ellipse cx="67" cy="23" rx="4.1" ry="4.7" fill="${p.ring}"/>
            <ellipse cx="67.1" cy="23" rx="3.3" ry="3.9" fill="url(#${id}eye)"/>
            <ellipse cx="67.4" cy="23.5" rx="1.9" ry="2.7" fill="${pale ? '#350e1c' : '#080b12'}"/>
            <ellipse cx="66.3" cy="21.5" rx="1.2" ry="1.35" fill="#fff"/>
            <circle cx="68.6" cy="24.6" r=".55" fill="#fff6d8" opacity=".8"/>
            <ellipse class="t-lid" cx="67" cy="23" rx="4.3" ry="4.9" fill="${p.head}"/>
            <path d="M63 18 Q67 16 70 19" stroke="${p.headD}" stroke-width=".8" fill="none" opacity=".5"/>
            <path d="M78 24 C86 23 88 28 83 35 Q82 30 77 30Z" fill="url(#${id}beak)"/>
            <path d="M77 30 L82 33 Q79 37 76 33Z" fill="${p.beakD}"/>
            <path d="M80 25 Q84 25 84 28" stroke="${p.beakL}" stroke-width=".9" fill="none"/>
            <ellipse cx="80" cy="26.5" rx=".8" ry=".55" fill="${p.beakD}"/>
          </g>
        </g>
      </svg>`;
    };

    /* Ninfa en vuelo: cuerpo estilizado, cola larga en punta, cresta peinada por el viento.
       .f-bird sube y baja con cada aletazo; las alas giran desde el hombro. */
    const flyingSVG = (p) => {
      const id=uid();
      const wing = 'M46 39 C41 29 40 16 45 3 Q47 1 49 4 L50 11 Q52 1 56 0 Q59 1 59 9 L59 14 Q62 5 66 6 Q68 9 66 18 Q69 13 72 15 Q73 21 68 30 Q70 29 71 31 Q70 36 66 39Z';
      return `<svg viewBox="0 0 120 70" aria-hidden="true" focusable="false">
        <defs>${softGradient(id+'body',p.bodyL,p.body,p.bodyD)}${softGradient(id+'wing',p.wingL,p.wing,p.wingD)}${softGradient(id+'far',p.wing,p.wingD,p.tailD)}${softGradient(id+'face','#fff6bd',p.head,p.headD)}${softGradient(id+'cheek','#ffb64a','#f57b27','#d35521')}${softGradient(id+'beak',p.beakL,p.beak,p.beakD)}${softGradient(id+'eye',p.iris[0],p.iris[1],'#100e16')}</defs>
        <g class="f-bird">
          <g class="f-wing f-wing-far">
            <path d="M53 38 C50 27 51 15 57 5 Q59 4 60 7 L60 13 Q63 5 66 5 Q68 7 67 14 Q70 10 72 12 Q73 18 69 27 Q71 25 73 27 Q72 33 68 38Z" fill="url(#${id}far)"/>
            <path d="M57 8 Q56 22 59 37 M64 8 Q62 24 63 37" stroke="${p.tailD}" stroke-width=".6" fill="none" opacity=".6"/>
          </g>
          <g class="f-tail">
            <path d="M40 41 Q22 42 2 46 Q1 48.5 4 49 Q24 49 42 46Z" fill="${p.tailD}"/>
            <path d="M42 44 Q25 49 7 56 Q7 58.5 10 58 Q28 53 45 48Z" fill="${p.tail}"/>
            <path d="M41 42.5 Q22 45 4 47.5 M43 46 Q26 51 9 57" stroke="${p.tailL}" stroke-width=".7" fill="none" opacity=".8"/>
          </g>
          <path d="M36 43 C38 34 52 30 68 31 C81 32 89 37 89 43 C89 50 79 55 64 55 C51 55 39 51 36 43Z" fill="url(#${id}body)"/>
          <path d="M48 50 Q64 56 82 49 Q78 54 64 55 Q52 55 48 50Z" fill="${p.under}" opacity=".55"/>
          <path d="M58 50 Q62 52 66 50 M68 49 Q72 51 76 48" fill="none" stroke="${p.bodyD}" stroke-width=".6" opacity=".45"/>
          <path d="M40 40 Q52 33 70 33" stroke="${p.bodyL}" stroke-width="1.1" fill="none" opacity=".7"/>
          <path d="M66 53 Q68 57 73 57 M70 53 Q73 57 77 56" stroke="${p.feet}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          <g class="f-head">
            <g fill="url(#${id}face)">
              <path d="M87 23 Q79 13 66 9 Q77 10 90 22Z"/>
              <path d="M91 22 Q86 10 75 3 Q87 6 94 22Z"/>
              <path d="M95 23 Q95 12 88 6 Q98 10 98 24Z"/>
            </g>
            <path d="M78 34 C77 25 84 20 92 21 C100 22 105 28 104 35 C103 43 95 47 88 46 C82 45 78 40 78 34Z" fill="url(#${id}face)"/>
            <path d="M79 33 C78 27 82 22 87 21 Q83 27 84 34 Q85 41 88 45 C82 43 79 39 79 33Z" fill="${p.nape}" opacity=".45"/>
            <ellipse cx="94" cy="38.5" rx="4.6" ry="4" fill="url(#${id}cheek)"/>
            <ellipse cx="95" cy="30" rx="2.9" ry="3.2" fill="${p.ring}"/>
            <ellipse cx="95.1" cy="30" rx="2.3" ry="2.6" fill="url(#${id}eye)"/>
            <ellipse cx="95.4" cy="30.4" rx="1.3" ry="1.8" fill="#080b12"/>
            <circle cx="94.4" cy="29" r=".85" fill="#fff"/>
            <path d="M102 30 C108 29 110 34 106 39 Q105 35 101 35Z" fill="url(#${id}beak)"/>
            <path d="M101 35 L105 37 Q103 40 100 37Z" fill="${p.beakD}"/>
          </g>
          <g class="f-wing">
            <path d="${wing}" fill="url(#${id}wing)"/>
            <path d="M47 6 Q46 22 50 37 M55 3 Q54 22 56 37 M62 8 Q60 24 60 37 M68 17 Q65 28 64 37" stroke="${p.wingD}" stroke-width=".7" fill="none" opacity=".6"/>
            <path d="M47 37 Q47 30 53 27 Q60 25 66 29 Q68 33 66 37 Q63 33.5 60 35.5 Q57 33 54 35.5 Q51 33 47 37Z" fill="${p.patch}"/>
            <path d="M52 31 Q57 29 62 30" stroke="${p.patchD}" stroke-width=".6" fill="none"/>
            <path d="M44 8 Q42 22 47 34" stroke="${p.wingL}" stroke-width="1" fill="none" opacity=".8"/>
          </g>
        </g>
      </svg>`;
    };

    /* Jack Russell: frente en tres cuartos, hocico modelado y orejas plegadas. */
    const jackSVG = () => {
      const id=uid();
      return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <defs>
          ${softGradient(id+'white','#fffefa','#eee9e1','#a69c91')}
          ${softGradient(id+'chest','#ffffff','#f7f2e9','#c2b6a7')}
          ${softGradient(id+'tan','#efbc7b','#bf7b3d','#71401e')}
          ${softGradient(id+'ear','#bd824a','#85512c','#472818')}
          ${softGradient(id+'nose','#6b6468','#302c34','#11111b')}
          ${softGradient(id+'eye','#e7ac60','#80502c','#231a19')}
          ${softGradient(id+'gold','#fff3ae','#dfb553','#9b692c')}
        </defs>
        <ellipse class="p-shadow" cx="49" cy="94" rx="33" ry="3" fill="#0b0914" opacity=".22"/>
        <g class="p-all">
        <g class="p-tail"><path d="M25 70 C13 65 13 49 16 43 Q18 40 20 44 Q19 56 30 62Z" fill="url(#${id}white)"/><path d="M17 53 Q19 61 26 63 L28 69 Q20 66 17 61Z" fill="url(#${id}tan)"/></g>
        <g class="p-body">
          <path d="M44 41 C58 35 72 44 72 60 L67 87 Q66 94 57 94 L30 94 Q16 91 20 75 Q22 58 44 41Z" fill="url(#${id}white)"/>
          <path d="M27 60 Q28 51 44 45 Q52 47 45 57 Q35 64 27 60Z" fill="url(#${id}tan)"/>
          <path d="M51 50 C56 42 67 44 69 53 Q72 65 64 77 Q60 80 53 75 Q48 64 51 50Z" fill="url(#${id}chest)"/>
          <path d="M59 66 L58 87 Q56 93 63 94 L72 94 Q76 91 70 88 L69 66Z" fill="url(#${id}white)"/>
          <path d="M51 64 Q49 74 50 88 Q47 92 53 94 L63 94 Q68 91 60 88 L61 65Z" fill="url(#${id}chest)"/>
          <ellipse cx="34" cy="77" rx="16" ry="16" fill="url(#${id}white)"/>
          <path d="M23 76 Q22 63 35 62 Q44 62 47 69" stroke="#fffdf7" stroke-width="1.2" fill="none" opacity=".75"/>
          <path d="M43 70 Q50 80 43 88" stroke="#ada093" stroke-width=".8" fill="none" opacity=".6"/>
          <path d="M30 87 Q42 86 48 89 Q53 94 44 94 L29 94 Q23 91 30 87Z" fill="url(#${id}chest)"/>
          <path d="M39 91 v2 M43 91 v2 M55 91 v2 M59 91 v2 M66 91 v2 M70 91 v2" stroke="#b6a798" stroke-width=".65" stroke-linecap="round"/>
          <path d="M47 52 l3 4 1 -2 2 5 1 -2 2 4 M30 65 l-2 3 3 -1 M26 72 l-2 4 3 -1" stroke="#d4cabc" stroke-width=".6" fill="none" opacity=".7"/>
          <path d="M43 45 Q54 54 70 48" fill="none" stroke="#9a294b" stroke-width="4.3" stroke-linecap="round"/>
          <path d="M44 44 Q57 51 69 47" fill="none" stroke="#f5809b" stroke-width="1.1" stroke-linecap="round"/>
          <circle cx="58" cy="54" r="3.3" fill="url(#${id}gold)" stroke="#b37f33" stroke-width=".45"/><path d="M57 53 l1 2 1 -2" stroke="#a06d2c" stroke-width=".7" fill="none"/>
        </g>
        <g class="p-head">
          <g class="p-ear p-ear2"><path d="M71 13 Q84 7 88 17 Q89 23 82 29 L74 26Z" fill="url(#${id}ear)"/><path d="M78 15 Q83 13 85 18" fill="none" stroke="#dbac7a" stroke-width=".8"/></g>
          <path d="M40 26 C40 12 53 6 66 10 C79 10 85 19 83 32 C81 44 71 50 58 47 C45 45 37 38 40 26Z" fill="url(#${id}tan)"/>
          <path d="M60 10 Q66 18 63 28 L72 35 L59 40 Q56 33 58 26 Q61 17 56 10Z" fill="url(#${id}chest)"/>
          <path d="M43 36 Q46 32 49 34 Q52 39 59 39 Q68 34 79 35 Q81 44 69 48 Q52 52 43 39Z" fill="url(#${id}white)"/>
          <path d="M47 24 Q51 20 56 22 M69 21 Q73 19 77 22" fill="none" stroke="#f6d2a0" stroke-width="1.8" stroke-linecap="round"/>
          ${petEye(id,52,28,3.8,4.1,'#ce945b')}
          ${petEye(id,73,26.5,3,3.5,'#ca8b50')}
          <path d="M59 32 C64 28 77 28 83 33 Q88 38 80 43 Q69 49 58 42 Q54 38 59 32Z" fill="url(#${id}chest)"/>
          <path d="M62 42 Q70 46 78 41" fill="none" stroke="#b7a495" stroke-width=".8"/>
          <path d="M74 31 Q80 28 84 32 Q87 35 82 38 Q77 40 73 36 Q71 33 74 31Z" fill="url(#${id}nose)"/>
          <ellipse cx="77.5" cy="32" rx="2.3" ry=".8" fill="#c2bac0" opacity=".65"/>
          <path d="M74 35 l2 .4 M82 34 l-1 1" stroke="#080912" stroke-width="1" stroke-linecap="round"/>
          <path d="M79 38 L78 40 Q74 45 67 42 M78 40 Q80 43 83 40" fill="none" stroke="#65504a" stroke-width=".75" stroke-linecap="round"/>
          <g class="p-tongue"><path d="M71 43 Q78 44 79 41 Q81 49 76 50 Q71 50 71 43Z" fill="#ed8c9b"/><path d="M76 44 L76 48" stroke="#c66078" stroke-width=".6"/></g>
          <g fill="#ad9989"><circle cx="64" cy="37" r=".45"/><circle cx="66" cy="39" r=".4"/><circle cx="68" cy="36.8" r=".4"/></g>
          <g class="p-ear"><path d="M39 17 C42 9 51 8 57 12 Q55 25 44 31 Q38 27 37 22Z" fill="url(#${id}ear)"/><path d="M40 18 Q45 12 52 12 Q50 21 44 25" stroke="#d6a06b" stroke-width="1" fill="none"/><path d="M44 29 Q51 23 55 14" stroke="#512c1a" stroke-width=".7" fill="none"/></g>
        </g>
        </g>
      </svg>`;
    };

    const dachSVG = () => {
      const id=uid();
      const leg=(x,cls,dark=false)=>`<g transform="translate(${x} 43)"><g class="d-leg ${cls}"><path d="M0 0 Q-2 8 1 16 Q-1 22 7 22 L13 22 Q16 20 12 17 L9 1Z" fill="${dark ? '#60321f' : 'url(#'+id+'coat)'}"/><path d="M8 19 v2 M11 19 v2" stroke="#663821" stroke-width=".6"/></g></g>`;
      return `<svg viewBox="0 0 152 70" aria-hidden="true" focusable="false">
        <defs>${softGradient(id+'coat','#e7ad6b','#ae642f','#68371e')}${softGradient(id+'ear','#b97844','#754127','#3d241e')}${softGradient(id+'muzzle','#ecc08a','#cf9558','#9b5a30')}${softGradient(id+'nose','#71646a','#302b32','#111119')}${softGradient(id+'eye','#dba45f','#765032','#241c1c')}${softGradient(id+'gold','#fff0ac','#d1ac57','#956e30')}</defs>
        <ellipse cx="79" cy="66" rx="55" ry="2.5" fill="#100c16" opacity=".23"/>
        ${leg(38,'legB',true)}${leg(99,'legA',true)}
        <g class="d-tail"><path d="M35 32 Q18 29 12 13 Q12 9 15 12 Q24 24 39 25Z" fill="url(#${id}coat)"/><path d="M16 16 Q24 26 33 27" fill="none" stroke="#edbd85" stroke-width=".8" opacity=".7"/></g>
        <g class="d-body">
          <path d="M28 33 C28 22 41 20 55 22 Q77 26 98 22 C112 19 120 28 118 38 Q119 50 107 52 Q94 55 84 50 Q65 47 50 51 C36 55 28 48 28 33Z" fill="url(#${id}coat)"/>
          <path d="M37 28 C57 23 76 30 95 25 Q110 23 114 32 Q93 28 77 31 Q54 28 37 32Z" fill="#f7cd95" opacity=".25"/>
          <path d="M35 42 Q42 48 52 46 Q74 42 91 47 Q104 52 113 43" fill="none" stroke="#713b20" stroke-width="1.1" opacity=".35"/>
          <path d="M40 30 Q33 37 38 44 M105 29 Q112 33 110 42" fill="none" stroke="#f2be81" stroke-width=".9" opacity=".35"/>
        </g>
        ${leg(42,'legA')}${leg(105,'legB')}
        <g class="d-head">
          <path d="M108 18 Q117 16 123 24 L119 39 Q112 44 106 37Z" fill="url(#${id}coat)"/>
          <path d="M107 31 Q114 36 123 31" stroke="#286b58" stroke-width="4" fill="none"/><path d="M108 30 Q115 33 122 30" stroke="#7cc4a5" stroke-width=".8" fill="none"/>
          <circle cx="117" cy="37" r="2.5" fill="url(#${id}gold)"/>
          <path d="M106 17 C107 5 126 4 132 15 Q137 24 130 30 Q120 38 108 30 Q102 26 106 17Z" fill="url(#${id}coat)"/>
          <path d="M125 22 Q136 18 144 26 Q150 31 144 35 Q135 39 124 32Z" fill="url(#${id}muzzle)"/>
          <path d="M128 34 Q137 38 144 32" stroke="#6e3f2d" stroke-width=".9" fill="none" stroke-linecap="round"/>
          <path d="M141 25 Q147 23 150 27 Q152 31 147 32 Q142 33 140 29Z" fill="url(#${id}nose)"/><ellipse cx="145" cy="26" rx="1.6" ry=".65" fill="#c6bac0" opacity=".65"/>
          <path d="M119 15 Q123 12 128 15" stroke="#edbf83" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          ${petEye(id,124,19,3.1,3.5,'#ba7d43')}
          <g fill="#925b36"><circle cx="135" cy="29" r=".45"/><circle cx="137" cy="31" r=".4"/><circle cx="138" cy="28.5" r=".35"/></g>
          <g class="d-ear"><path d="M112 12 Q100 10 99 24 C96 39 103 48 109 43 Q117 36 116 22 Q115 15 112 12Z" fill="url(#${id}ear)"/><path d="M107 16 C102 21 100 34 106 40" stroke="#d19a65" stroke-width="1.2" fill="none" opacity=".6"/><path d="M112 22 Q114 33 109 40" stroke="#47281d" stroke-width=".8" fill="none" opacity=".7"/></g>
        </g>
      </svg>`;
    };

    const catMoonSVG = () => {
      const id=uid();
      return `<svg viewBox="0 0 130 86" aria-hidden="true" focusable="false">
        <defs>${softGradient(id+'coat','#ffdb9e','#e9a15a','#ac5b2b')}${softGradient(id+'face','#ffe3b4','#f1b471','#c67738')}${softGradient(id+'cream','#fff9e7','#ffe5bf','#e2b57d')}${softGradient(id+'pink','#ffd3c9','#e6a09d','#bd6b76')}${softGradient(id+'moon','#fff9da','#f4d88d','#c59440')}${softGradient(id+'eye','#fff2ad','#a9b85e','#527443')}</defs>
        <g fill="#ffebbc"><path d="M13 15 l1.3 4 4 1.3 -4 1.3 -1.3 4 -1.3 -4 -4 -1.3 4 -1.3Z"/><path d="M118 11 l.8 2.5 2.5 .8 -2.5 .8 -.8 2.5 -.8 -2.5 -2.5 -.8 2.5 -.8Z"/><circle cx="34" cy="22" r=".8"/><circle cx="70" cy="13" r=".7"/></g>
        <path class="c-moon" d="M4 51 C21 78 105 78 126 49 C123 74 99 84 65 83 C31 84 8 73 4 51Z" fill="url(#${id}moon)"/>
        <path d="M8 58 Q60 93 122 57" fill="none" stroke="#fff1c4" stroke-width="1.1" opacity=".8"/>
        <ellipse cx="65" cy="69" rx="43" ry="3.2" fill="#94652e" opacity=".24"/>
        <g class="c-tail"><path d="M30 60 C15 57 8 65 10 76 Q11 84 17 82 Q20 81 17 76 Q16 68 30 69Z" fill="url(#${id}coat)"/><path d="M11 69 Q14 67 18 69 M10 74 L16 74 M12 79 L17 78" stroke="#ad6235" stroke-width="2" opacity=".65" fill="none"/></g>
        <g class="c-body">
          <path d="M21 58 C19 42 33 33 51 33 C71 31 89 39 95 51 Q100 64 87 69 L37 70 Q22 69 21 58Z" fill="url(#${id}coat)"/>
          <path d="M28 55 C29 41 48 38 58 46 Q66 55 54 65 Q39 72 28 62Z" fill="url(#${id}face)"/>
          <path d="M32 53 Q35 43 47 45 M47 66 Q62 62 57 51" fill="none" stroke="#b8773e" stroke-width=".8" opacity=".65"/>
          <g fill="#b36a36" opacity=".72"><path d="M36 36 Q43 39 42 47 Q39 42 33 38Z"/><path d="M48 33 Q55 36 55 44 Q51 39 45 35Z"/><path d="M62 34 Q68 38 66 48 Q64 41 58 35Z"/><path d="M75 37 Q81 43 77 51 Q77 44 71 37Z"/></g>
          <path d="M34 38 Q43 33 53 35" stroke="#ffeac3" stroke-width="1.4" fill="none" opacity=".65"/>
          <path d="M28 59 l2 3 1 -2 2 3 M61 57 l2 2 1 -2" stroke="#fbd49b" stroke-width=".65" fill="none"/>
        </g>
        <g class="c-paws"><path d="M79 62 Q89 57 99 62 Q105 66 100 70 L82 70 Q76 69 79 62Z" fill="url(#${id}cream)"/><path d="M92 65 Q104 60 112 65 Q118 70 111 72 L97 72 Q91 71 92 65Z" fill="url(#${id}cream)"/><path d="M104 67 L104 71 M108 67 L108 71 M87 65 L87 69" stroke="#c89464" stroke-width=".6" fill="none"/></g>
        <g class="c-head">
          <g class="c-ear"><path d="M81 43 Q75 30 79 22 Q89 24 94 34Z" fill="url(#${id}coat)"/><path d="M83 37 L81 27 Q88 29 90 34Z" fill="url(#${id}pink)"/><path d="M82 31 l4 3 -3 1" stroke="#ffe5bf" stroke-width=".7" fill="none"/></g>
          <g class="c-ear c-ear2"><path d="M100 34 Q106 24 115 24 L112 44Z" fill="url(#${id}coat)"/><path d="M105 35 L112 29 L110 39Z" fill="url(#${id}pink)"/></g>
          <path d="M78 46 C77 35 89 31 99 33 Q115 34 116 46 Q120 60 103 65 Q87 68 79 57 L76 54 L79 52 L76 50Z" fill="url(#${id}face)"/>
          <g fill="#b7733a" opacity=".75"><path d="M89 34 L93 35 L95 42 Q91 40 89 34Z"/><path d="M98 33 L101 34 L100 41 L98 42Z"/><path d="M107 35 L110 37 L104 43Z"/><path d="M79 47 L85 49 L79 50Z"/><path d="M114 46 L109 49 L115 49Z"/></g>
          <path d="M86 54 Q91 49 98 54 Q106 49 111 54 Q113 61 104 63 Q94 67 87 61Z" fill="url(#${id}cream)"/>
          <g class="c-sleep" fill="none" stroke="#68452e" stroke-width="1.35" stroke-linecap="round"><path d="M84 47 Q89 52 94 47 M102 47 Q107 52 112 47"/><path d="M84 48 l-1 1 M112 48 l1 1" stroke-width=".7"/></g>
          <g class="c-awake">${petEye(id,89,47.5,3.4,3.2,'#f0b06d',true)}${petEye(id,107,47.5,3.4,3.2,'#f0b06d',true)}</g>
          <path d="M95 53 Q98 51 101 53 Q100 56 98 56.5 Q95 55 95 53Z" fill="url(#${id}pink)"/><path d="M98 56 v2 Q95 61 92 58 M98 58 Q101 61 104 58" fill="none" stroke="#996450" stroke-width=".65" stroke-linecap="round"/>
          <g stroke="#fff3db" stroke-width=".55" fill="none" stroke-linecap="round"><path d="M89 55 Q80 52 72 53 M89 58 Q80 58 73 61 M107 55 Q116 52 123 53 M107 58 Q116 58 122 61"/></g>
        </g>
      </svg>`;
    };

    const catLettersSVG = () => {
      const id=uid();
      return `<svg viewBox="0 0 80 114" aria-hidden="true" focusable="false">
        <defs>${softGradient(id+'coat','#c9cdd7','#8e95a4','#51596a')}${softGradient(id+'face','#d9dce3','#a2a9b7','#657081')}${softGradient(id+'cream','#fffef7','#edece8','#bebfc6')}${softGradient(id+'pink','#f9ccc9','#dca2aa','#ab7384')}${softGradient(id+'eye','#f4f4b7','#a8c66f','#4b7953')}${softGradient(id+'paper','#fff9ed','#f0e1c9','#c9ad91')}</defs>
        <ellipse cx="41" cy="110" rx="32" ry="2.5" fill="#10101a" opacity=".22"/>
        <g><rect x="7" y="96" width="66" height="13" rx="2" fill="#d7bda1" transform="rotate(-4 40 102)"/><rect x="9" y="92" width="62" height="15" rx="2" fill="url(#${id}paper)"/><path d="M10 93 L40 103 L70 93 M10 106 L30 99 M70 106 L50 99" fill="none" stroke="#c6aa8f" stroke-width=".65"/><rect x="60" y="94" width="7" height="8" rx=".7" fill="#e9bfc5" stroke="#bd8794" stroke-width=".5" stroke-dasharray="1 .8"/><circle cx="40" cy="102" r="3.2" fill="#b85270"/><path d="M40 104 C35 100 39 99 40 101 C41 99 45 100 40 104Z" fill="#f4ced5"/></g>
        <g class="c-cat">
        <g class="c-tail"><path d="M54 85 Q70 85 67 71 Q63 59 69 58 Q76 58 76 73 Q77 93 56 94Z" fill="url(#${id}coat)"/><path d="M69 64 L75 64 M69 71 L76 72 M67 80 L73 84" stroke="#515d70" stroke-width="2.5" opacity=".65" fill="none"/></g>
        <g class="c-body">
          <path d="M29 42 Q40 37 51 43 Q58 51 60 65 Q67 82 58 91 Q40 98 23 91 Q14 82 20 65 Q23 49 29 42Z" fill="url(#${id}coat)"/>
          <path d="M29 49 Q40 55 51 49 L49 60 L51 62 L47 70 L48 73 L44 80 L40 86 L36 80 L32 73 L33 69 L29 61 L31 58Z" fill="url(#${id}cream)"/>
          <path d="M22 68 Q25 62 29 64 M57 68 Q54 62 51 64 M21 77 Q24 73 27 75 M59 77 Q56 73 53 75" fill="none" stroke="#5f6a7d" stroke-width="2" opacity=".6" stroke-linecap="round"/>
          <path d="M29 65 L28 87 Q24 92 30 94 L37 94 Q41 92 38 88 L37 69Z" fill="url(#${id}coat)"/>
          <path d="M43 69 L42 88 Q39 92 43 94 L50 94 Q56 92 52 87 L51 65Z" fill="url(#${id}coat)"/>
          <path d="M28 86 Q33 88 38 86 L38 91 Q38 95 30 94 Q25 93 28 86Z M42 86 Q47 88 52 86 Q56 93 50 94 L44 94 Q40 93 42 86Z" fill="url(#${id}cream)"/>
          <path d="M31 90 v3 M34 90 v3 M46 90 v3 M49 90 v3" stroke="#b5b5be" stroke-width=".6"/>
          <path d="M35 55 l3 3 2 -2 2 3 3 -3" stroke="#fff" stroke-width=".8" fill="none" opacity=".8"/>
        </g>
        <g class="c-head">
          <g class="c-ear"><path d="M19 25 Q14 13 17 3 Q27 4 34 17Z" fill="url(#${id}coat)"/><path d="M21 20 L20 8 Q27 11 29 17Z" fill="url(#${id}pink)"/><path d="M21 13 l5 3 -4 1" stroke="#e6e6e8" stroke-width=".7" fill="none"/></g>
          <g class="c-ear c-ear2"><path d="M46 17 Q53 4 63 3 Q66 13 61 25Z" fill="url(#${id}coat)"/><path d="M51 17 Q54 11 60 8 L59 20Z" fill="url(#${id}pink)"/><path d="M59 13 l-5 3 4 1" stroke="#e6e6e8" stroke-width=".7" fill="none"/></g>
          <path d="M16 30 C16 18 27 12 40 13 C53 12 64 18 64 30 L63 36 L66 39 L62 40 L64 43 L59 44 Q56 52 40 53 Q24 52 21 44 L16 43 L18 40 L14 39 L17 36Z" fill="url(#${id}face)"/>
          <g fill="#586579" opacity=".65"><path d="M28 15 Q31 14 33 15 L36 24 Q31 22 28 15Z"/><path d="M38 13 L42 13 L41 23 L39 24Z"/><path d="M47 15 L52 15 Q49 22 44 24Z"/><path d="M17 33 L25 36 L17 37Z"/><path d="M63 33 L55 36 L63 37Z"/><path d="M20 41 L27 42 L22 45Z"/><path d="M60 41 L53 42 L58 45Z"/></g>
          <path d="M40 30 Q44 33 45 36 Q54 35 55 41 Q55 49 40 50 Q25 49 25 41 Q26 35 35 36 Q36 33 40 30Z" fill="url(#${id}cream)"/>
          <path d="M23 26 Q28 22 34 25 M46 25 Q52 22 57 26" fill="none" stroke="#e8e9e9" stroke-width="1.3" stroke-linecap="round"/>
          ${petEye(id,29,31,5,4.5,'#a8afbb',true)}
          ${petEye(id,51,31,5,4.5,'#a8afbb',true)}
          <path d="M37 38 Q40 36.7 43 38 Q42.5 40.5 40 41 Q37.5 40.5 37 38Z" fill="url(#${id}pink)"/><path d="M38.4 38.1 L40.5 38" stroke="#ffe4df" stroke-width=".65" stroke-linecap="round"/>
          <path d="M40 41 v1 Q37 46 34 43 M40 42 Q43 46 46 43" fill="none" stroke="#7b7b87" stroke-width=".7" stroke-linecap="round"/>
          <g fill="#a0a0a8"><circle cx="31" cy="41" r=".4"/><circle cx="33" cy="40" r=".35"/><circle cx="49" cy="41" r=".4"/><circle cx="47" cy="40" r=".35"/></g>
          <g stroke="#fff8e9" stroke-width=".5" fill="none" stroke-linecap="round"><path d="M30 41 Q19 37 8 38 M30 43 Q19 42 9 46 M30 45 Q21 47 15 51 M50 41 Q61 37 72 38 M50 43 Q61 42 71 46 M50 45 Q59 47 65 51"/></g>
        </g>
        </g>
      </svg>`;
    };

    /* ---------- Silbido de cacatúa ---------- */
    let actx = null;
    // Cada nota: [inicio, frecuencia inicial, pico, final, duración] (segundos / Hz)
    const WHISTLES = [
      [[0, 1800, 3000, 2200, 0.17], [0.2, 2050, 3150, 2200, 0.17]],          // pío-pío
      [[0, 1500, 2700, 2600, 0.12], [0.2, 1500, 3000, 1700, 0.34]],          // fiu-fiuuu
      [[0, 2600, 3200, 2500, 0.07], [0.09, 2600, 3300, 2500, 0.07], [0.18, 2700, 3400, 2300, 0.1]] // trino
    ];
    let lastWhistle = -1;
    const chirp = () => {
      if (!CONFIG.birdSound) return;
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === "suspended") actx.resume();
        const t = actx.currentTime;
        let w = Math.floor(Math.random() * WHISTLES.length);
        if (w === lastWhistle) w = (w + 1) % WHISTLES.length;
        lastWhistle = w;
        WHISTLES[w].forEach(([off, f0, f1, f2, dur]) => {
          const o = actx.createOscillator();
          const g = actx.createGain();
          o.type = "sine";
          o.frequency.setValueAtTime(f0, t + off);
          o.frequency.exponentialRampToValueAtTime(f1, t + off + dur * 0.45);
          o.frequency.exponentialRampToValueAtTime(f2, t + off + dur);
          g.gain.setValueAtTime(0.0001, t + off);
          g.gain.exponentialRampToValueAtTime(0.06, t + off + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + off + dur);
          o.connect(g).connect(actx.destination);
          o.start(t + off);
          o.stop(t + off + dur + 0.01);
        });
      } catch { /* sin audio */ }
    };

    // Los animalitos no muestran mensajes: al tocarlos solo reaccionan (animación, silbido y chispas)
    const allPets = [];
    const replay = (btn, cls, ms) => {
      btn.classList.remove(cls);
      void btn.offsetWidth;
      btn.classList.add(cls);
      clearTimeout(btn["_t" + cls]);
      btn["_t" + cls] = setTimeout(() => btn.classList.remove(cls), ms);
    };
    // Las animaciones en bucle se pausan cuando el animalito no está en pantalla (ahorra batería)
    const sleepOffscreen = (el) => whenVisible(el, () => el.classList.remove("zz"), () => el.classList.add("zz"), { rootMargin: "120px" });

    /* ---------- Cacatúas posadas ---------- */
    (CONFIG.birdPerches || []).forEach((perch, pi) => {
      const head = $(`${perch.section} .section-head`) || $(perch.section);
      if (!head) return;
      const wrap = document.createElement("div");
      wrap.className = `perch ${perch.side === "left" ? "left" : "right"}${perch.sing ? " singing" : ""}`;
      wrap.innerHTML = `<span class="branch" aria-hidden="true"></span>` + perch.birds.map((bi, k) => {
        const b = CONFIG.birds[bi] || CONFIG.birds[0];
        return `<button class="tiel critter-btn" type="button" style="--d:${(-(pi * 1.7 + k * 0.9)).toFixed(1)}s" aria-label="${escapeHTML(b.name)}, cacatúa ninfa. Tócalo">
          ${perchedSVG(birdPal(bi))}
        </button>`;
      }).join("");
      head.appendChild(wrap);
      sleepOffscreen(wrap);

      $$(".tiel", wrap).forEach((btn) => {
        allPets.push(btn);
        btn.addEventListener("click", () => {
          btn.classList.remove("idle");
          replay(btn, "happy", 1200);
          chirp();
          const r = btn.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + r.height * 0.3, 10, 0.7);
        });
      });

      if (perch.sing && !REDUCED) {
        let singT = null;
        const sing = () => {
          const n = document.createElement("span");
          n.className = "note";
          n.textContent = pick(["♪", "♫", "♩", "♬"]);
          n.style.setProperty("--nx", `${rand(-16, 22)}px`);
          wrap.appendChild(n);
          setTimeout(() => n.remove(), 2600);
        };
        whenVisible(wrap, () => { if (!singT) singT = setInterval(sing, 1100); }, () => { clearInterval(singT); singT = null; });
      }
    });

    /* ---------- Mascotas ---------- */
    const PET_DEFS = {
      jack:       { svg: jackSVG,       ratio: 1,        label: "Jack Russell",           hop: "jump" },
      salchicha:  { svg: dachSVG,       ratio: 70 / 152, label: "Perro salchicha",        hop: "wag" },
      gatoLuna:   { svg: catMoonSVG,    ratio: 84 / 130, label: "Gato durmiendo en la luna", hop: "wake" },
      gatoSobres: { svg: catLettersSVG, ratio: 112 / 80, label: "Gato sobre las cartas",  hop: "bump" }
    };

    (CONFIG.pets || []).forEach((pet) => {
      const def = PET_DEFS[pet.type];
      if (!def) return;
      const btnHTML = `<button class="pet pet-${pet.type} critter-btn" type="button" aria-label="${escapeHTML(pet.name || def.label)}. Tócalo">
          ${def.svg()}
        </button>`;

      if (pet.walk) {
        // Camina de un lado a otro por la parte de abajo de la sección
        const sec = $(pet.section);
        if (!sec) return;
        const walker = document.createElement("div");
        walker.className = "walker";
        walker.innerHTML = btnHTML;
        sec.appendChild(walker);
        sleepOffscreen(walker);
        const btn = $(".pet", walker);
        allPets.push(btn);

        let x = 30, dir = 1, last = 0, running = false, pausedUntil = 0, nextSniff = performance.now() + rand(6000, 12000);
        const speed = 38; // px por segundo
        // Se detiene a olfatear: al llegar a un borde (y luego da la vuelta) o de vez en cuando por el camino
        const sniffStop = (ms) => { pausedUntil = performance.now() + ms; walker.classList.add("stop", "sniff"); };
        const step = (t) => {
          if (!running) return;
          const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
          last = t;
          const now = performance.now();
          const maxX = sec.clientWidth - walker.offsetWidth - 12;
          if (now > pausedUntil) {
            walker.classList.remove("stop", "sniff");
            x += dir * speed * dt;
            if (x > maxX) { x = maxX; dir = -1; sniffStop(1500); }
            else if (x < 12) { x = 12; dir = 1; sniffStop(1500); }
            else if (now > nextSniff) { nextSniff = now + rand(9000, 16000); sniffStop(1800); }
          }
          walker.style.transform = `translateX(${x}px)`;
          // Da la vuelta a mitad de la pausa, no apenas toca el borde
          if (now > pausedUntil - 700) walker.classList.toggle("flip", dir < 0);
          requestAnimationFrame(step);
        };
        if (REDUCED) { walker.style.transform = "translateX(24px)"; walker.classList.add("stop"); }
        else whenVisible(sec, () => { if (!running) { running = true; last = 0; requestAnimationFrame(step); } }, () => { running = false; });

        btn.addEventListener("click", () => {
          pausedUntil = performance.now() + 2800;
          walker.classList.remove("sniff");
          walker.classList.add("stop");
          replay(btn, "happy", 2600);
          const r = btn.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + r.height * 0.2, 10, 0.7);
        });
        return;
      }

      const head = $(`${pet.section} .section-head`) || $(pet.section);
      if (!head) return;
      const wrap = document.createElement("div");
      wrap.className = `critter ${pet.side === "left" ? "left" : "right"} critter-${pet.type}`;
      wrap.style.setProperty("--ratio", def.ratio);
      wrap.innerHTML = btnHTML;
      head.appendChild(wrap);
      sleepOffscreen(wrap);
      const btn = $(".pet", wrap);
      allPets.push(btn);

      btn.addEventListener("click", () => {
        btn.classList.remove("idle");
        replay(btn, "happy", def.hop === "wake" ? 3200 : 1300);
        const r = btn.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height * 0.3, 10, 0.7);
      });

      // Zetas del gato dormido
      if (pet.type === "gatoLuna" && !REDUCED) {
        let zT = null;
        const z = () => {
          if (btn.classList.contains("happy")) return;
          const n = document.createElement("span");
          n.className = "note zzz";
          n.textContent = pick(["z", "Z", "z"]);
          n.style.setProperty("--nx", `${rand(6, 26)}px`);
          wrap.appendChild(n);
          setTimeout(() => n.remove(), 2600);
        };
        whenVisible(wrap, () => { if (!zT) zT = setInterval(z, 1400); }, () => { clearInterval(zT); zT = null; });
      }
    });

    /* ---------- Gestos espontáneos (uno al azar, si está a la vista) ----------
       Cada animal tiene varios gestos (data-g): la cacatúa ladea la cabeza, se acicala,
       estira el ala o se esponja; el perro ladea la cabeza o para las orejas; etc. */
    const GESTURES = { tiel: 4, "pet-jack": 2, "pet-gatoSobres": 2, "pet-gatoLuna": 2, "pet-salchicha": 1 };
    const gestureCount = (b) => {
      for (const k in GESTURES) if (b.classList.contains(k)) return GESTURES[k];
      return 1;
    };
    if (!REDUCED && allPets.length) {
      setInterval(() => {
        if (document.hidden) return;
        const visible = allPets.filter((b) => {
          const r = b.getBoundingClientRect();
          return r.top > 0 && r.bottom < innerHeight && !b.classList.contains("happy") && !b.classList.contains("idle");
        });
        if (!visible.length) return;
        const b = pick(visible);
        const n = gestureCount(b);
        let g = 1 + Math.floor(Math.random() * n);
        if (n > 1 && String(g) === b.dataset.g) g = (g % n) + 1; // no repite el mismo gesto seguido
        b.dataset.g = g;
        replay(b, "idle", 1800);
      }, 4200);
    }

    /* ---------- Vuelos de las cacatúas ---------- */
    const layer = $("#fx");
    function flyAcross({ bird = 0, y = innerHeight * 0.3, dir = 1, dur = 7000, delay = 0, heart = false, away = false } = {}) {
      if (!layer || REDUCED) return;
      setTimeout(() => {
        const el = document.createElement("div");
        el.className = "tiel-fly";
        el.innerHTML = flyingSVG(birdPal(bird)) + (heart ? `<span class="fly-heart">💛</span>` : "");
        layer.appendChild(el);
        const w = el.offsetWidth || 70;
        const W = innerWidth;
        const span = W + w * 2 + 40;
        // Un tramo planeando (alas extendidas, sin aletear) en algún punto del recorrido
        const g0 = rand(0.3, 0.55), g1 = g0 + rand(0.12, 0.2);
        const glides = !away && Math.random() < 0.7;
        const path = (p) => {
          let yy = y + Math.sin(p * Math.PI * 3) * 22 - Math.sin(p * Math.PI) * 30;
          if (away) yy -= p * innerHeight * 0.3;
          return yy;
        };
        let t0 = 0;
        const step = (t) => {
          if (!t0) t0 = t;
          const p = (t - t0) / dur;
          if (p >= 1) { el.remove(); return; }
          const x = dir > 0 ? -w - 20 + p * span : W + 20 - p * span;
          const yy = path(p);
          // Inclinación: el pico apunta hacia donde va (sube = nariz arriba, baja = nariz abajo)
          const dy = (path(Math.min(1, p + 0.01)) - yy) / 0.01;
          const tilt = Math.max(-16, Math.min(16, Math.atan2(dy, span) * 57.3 * 0.9)) * dir;
          let sc = 1;
          if (away) { sc = 1 - 0.7 * p; el.style.opacity = p > 0.75 ? (1 - p) / 0.25 : 1; }
          if (glides) el.classList.toggle("glide", p > g0 && p < g1);
          el.style.transform = `translate(${x}px, ${yy}px) rotate(${tilt.toFixed(2)}deg) scale(${(sc * dir).toFixed(3)}, ${sc.toFixed(3)})`;
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, delay);
    }

    if (CONFIG.birdFlights && !REDUCED && CONFIG.birds && CONFIG.birds.length) {
      const randomFlight = () => {
        if (!document.hidden && document.body.classList.contains("opened")) {
          const two = Math.random() < 0.35 && CONFIG.birds.length > 1;
          const dir = Math.random() < 0.5 ? 1 : -1;
          const y = rand(innerHeight * 0.12, innerHeight * 0.5);
          const first = Math.floor(Math.random() * CONFIG.birds.length);
          flyAcross({ bird: first, y, dir, dur: rand(6500, 9000) });
          if (two) flyAcross({ bird: (first + 1) % CONFIG.birds.length, y: y + rand(25, 50), dir, dur: rand(6500, 9000), delay: 450 });
        }
        setTimeout(randomFlight, rand(30000, 60000));
      };
      setTimeout(randomFlight, 9000);
    }

    // Despedida: al llegar al final de la página, Milo y Gringo se van volando juntos hacia el horizonte
    const footer = $("footer");
    if (footer && CONFIG.birds && CONFIG.birds.length && typeof IntersectionObserver !== "undefined") {
      let bye = false;
      new IntersectionObserver((en, obs) => {
        if (bye || !en[0].isIntersecting || !document.body.classList.contains("opened")) return;
        bye = true; obs.disconnect();
        footer.classList.add("bye");
        const y = innerHeight * 0.62;
        flyAcross({ bird: 0, y, dir: 1, dur: 6200, heart: true, away: true });
        if (CONFIG.birds.length > 1) flyAcross({ bird: 1, y: y + 34, dir: 1, dur: 6200, delay: 380, away: true });
      }, { threshold: 0.9 }).observe(footer);
    }

    // Al decir "Sí", Milo y Gringo cruzan juntos llevando un corazón
    const yes = $("#yes");
    yes && yes.addEventListener("click", () => {
      const y = innerHeight * 0.28;
      flyAcross({ bird: 0, y, dir: 1, dur: 6500, heart: true });
      if (CONFIG.birds.length > 1) flyAcross({ bird: 1, y: y + 40, dir: 1, dur: 6500, delay: 350 });
    }, { once: true });
  })();

  /* =========================================================
     18f. FINAL INOLVIDABLE
          · Noche: las estrellas viajan y forman sus nombres
          · Día: pétalos amarillos traídos por la brisa forman sus nombres
            sobre un atardecer en el mar
     ========================================================= */
  (function finale() {
    const yes = $("#yes");
    if (!yes) return;

    const names = [CONFIG.hisName || "Tú", CONFIG.herName || "Yo"];
    const startDate = new Date(CONFIG.startDate);
    const sinceTxt = startDate.toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" });
    const FONT = '"Instrument Serif", Georgia, "Times New Roman", serif';

    let overlay, canvas, ctx, W, H, DPR, P = [], T0 = 0, raf = 0, textShown = false, open = false, day = false, PARTS = [];

    /* ---------- pétalos (se pintan una vez) ---------- */
    const petalSprite = (fill, edge) => {
      const c = document.createElement("canvas");
      c.width = 40; c.height = 24;
      const g = c.getContext("2d");
      const grd = g.createLinearGradient(0, 0, 40, 0);
      grd.addColorStop(0, edge); grd.addColorStop(0.45, fill); grd.addColorStop(1, edge);
      g.fillStyle = grd;
      g.beginPath();
      g.moveTo(2, 12);
      g.bezierCurveTo(10, 0, 30, 0, 38, 12);
      g.bezierCurveTo(30, 24, 10, 24, 2, 12);
      g.fill();
      g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(6, 12); g.quadraticCurveTo(20, 9, 34, 12); g.stroke();
      return c;
    };
    let PETALS = null;
    const petals = () => PETALS || (PETALS = {
      yellow: [petalSprite("#ffd23a", "#e39a12"), petalSprite("#ffdc5c", "#eaa618"), petalSprite("#ffc82e", "#d98c0c")],
      rose: [petalSprite("#f29a1a", "#c46a00"), petalSprite("#f5a623", "#cc7400")]
    });

    // Puntos de destino: se dibuja el texto en un lienzo oculto y se leen sus píxeles
    function buildTargets() {
      const c = document.createElement("canvas");
      c.width = W; c.height = H;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = "#fff";
      const narrow = W < 640;
      const parts = [];
      if (narrow) {
        const fs = Math.min(W * 0.23, H * 0.13, 130);
        const top = H * 0.27;
        parts.push({ text: names[0], x: W / 2, y: top, fs, kind: "name" });
        parts.push({ text: "♥", x: W / 2, y: top + fs * 0.98, fs: fs * 0.78, kind: "heart" });
        parts.push({ text: names[1], x: W / 2, y: top + fs * 1.96, fs, kind: "name" });
      } else {
        const fs = Math.min(W * 0.11, H * 0.24, 180);
        g.font = `italic 600 ${fs}px ${FONT}`;
        const w0 = g.measureText(names[0]).width;
        const w1 = g.measureText(names[1]).width;
        g.font = `${fs * 0.78}px ${FONT}`;
        const wh = g.measureText("♥").width;
        const gap = fs * 0.32;
        let x = W / 2 - (w0 + gap + wh + gap + w1) / 2;
        const y = H * 0.42;
        parts.push({ text: names[0], x: x + w0 / 2, y, fs, kind: "name" }); x += w0 + gap;
        parts.push({ text: "♥", x: x + wh / 2, y: y + fs * 0.04, fs: fs * 0.78, kind: "heart" }); x += wh + gap;
        parts.push({ text: names[1], x: x + w1 / 2, y, fs, kind: "name" });
      }

      PARTS = parts;
      const pts = [];
      parts.forEach((p) => {
        g.clearRect(0, 0, W, H);
        g.font = p.kind === "heart" ? `${p.fs}px ${FONT}` : `italic 600 ${p.fs}px ${FONT}`;
        g.fillText(p.text, p.x, p.y);
        const bw = Math.ceil(g.measureText(p.text).width) + 20;
        const x0 = Math.max(0, Math.floor(p.x - bw / 2)), y0 = Math.max(0, Math.floor(p.y - p.fs));
        const w = Math.min(W - x0, bw), h = Math.min(H - y0, Math.ceil(p.fs * 2));
        if (w <= 0 || h <= 0) return;
        const data = g.getImageData(x0, y0, w, h).data;
        const step = day ? Math.max(2, Math.round(p.fs / (narrow ? 22 : 30))) : Math.max(3, Math.round(p.fs / (narrow ? 21 : 27)));
        for (let yy = 0; yy < h; yy += step) {
          for (let xx = 0; xx < w; xx += step) {
            if (data[(yy * w + xx) * 4 + 3] > 140) {
              pts.push({ x: x0 + xx + (Math.random() - 0.5) * step * 0.6, y: y0 + yy + (Math.random() - 0.5) * step * 0.6, kind: p.kind });
            }
          }
        }
      });

      const max = narrow ? (day ? 900 : 750) : (day ? 1600 : 1200);
      for (let i = pts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pts[i], pts[j]] = [pts[j], pts[i]]; }
      return pts.slice(0, max);
    }

    function makeParticles(instant) {
      const targets = buildTargets();
      P = targets.map((t) => {
        const p = {
          tx: t.x, ty: t.y, kind: t.kind,
          d: Math.random() * 1.1 + (t.x / W) * 0.7,
          r: t.kind === "heart" ? rand(1.2, 2.1) : rand(0.8, 1.75),
          tw: Math.random() * Math.PI * 2,
          sp: rand(1.4, 3.6),
          curve: rand(-90, 90),
          big: Math.random() < 0.06
        };
        if (day) {
          // los pétalos llegan con la brisa desde la izquierda y desde arriba
          const fromTop = Math.random() < 0.35;
          p.sx = fromTop ? rand(-0.1 * W, W * 0.7) : rand(-0.35 * W, -20);
          p.sy = fromTop ? rand(-0.4 * H, -20) : rand(-0.1 * H, H * 0.9);
          p.d = Math.random() * 1.3 + (t.x / W) * 0.9;
          p.curve = rand(-140, 140);
          p.spin = rand(-6, 6);
          p.rot0 = rand(0, Math.PI * 2);
          p.size = (t.kind === "heart" ? rand(5, 8) : rand(3.6, 6)) * (W < 640 ? 0.7 : 1);
          p.img = pick(t.kind === "heart" ? petals().rose : petals().yellow);
        } else {
          p.sx = Math.random() * W; p.sy = Math.random() * H;
        }
        return p;
      });
      // de noche: estrellas de fondo · de día: pétalos sueltos que siguen volando
      const extra = W < 640 ? (day ? 40 : 90) : (day ? 70 : 160);
      for (let i = 0; i < extra; i++) {
        const x = Math.random() * W, y = Math.random() * H;
        P.push(day
          ? { kind: "drift", x, y, vx: rand(25, 60), vy: rand(-6, 14), rot0: rand(0, 6.28), spin: rand(-3, 3), size: rand(7, 12), img: pick(petals().yellow.concat(petals().rose)), tw: rand(0, 6.28), sp: rand(1, 2) }
          : { tx: x, ty: y, sx: x, sy: y, kind: "bg", d: 0, r: rand(0.4, 1.1), tw: Math.random() * 6.28, sp: rand(0.8, 2.2), curve: 0, big: false });
      }
      if (instant) T0 = performance.now() - 10000;
    }

    const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
    const NIGHT = 0.9, TRAVEL = 2.8;

    function frameNight(t) {
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      const fadeIn = Math.min(1, t / NIGHT);
      let arrived = 0, total = 0;
      for (const p of P) {
        let x = p.tx, y = p.ty, k = 1;
        if (p.kind !== "bg") {
          total++;
          k = REDUCED ? 1 : Math.min(1, Math.max(0, (t - NIGHT - p.d) / TRAVEL));
          if (k >= 1) arrived++;
          const e = ease(k);
          const nx = -(p.ty - p.sy), ny = p.tx - p.sx;
          const len = Math.hypot(nx, ny) || 1;
          const bend = Math.sin(e * Math.PI) * p.curve;
          x = p.sx + (p.tx - p.sx) * e + (nx / len) * bend;
          y = p.sy + (p.ty - p.sy) * e + (ny / len) * bend;
          if (k >= 1) { x += Math.sin(t * 0.9 + p.tw) * 0.35; y += Math.cos(t * 0.8 + p.tw) * 0.35; }
        }
        const tw = 0.55 + 0.45 * Math.sin(t * p.sp + p.tw);
        const a = fadeIn * (p.kind === "bg" ? 0.55 * tw : 0.65 + 0.35 * tw);
        const glowC = p.kind === "heart" ? "255,190,60" : "255,214,140";
        ctx.fillStyle = `rgba(${glowC},${a * 0.16})`;
        ctx.beginPath(); ctx.arc(x, y, p.r * 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = p.kind === "heart" ? `rgba(255,214,110,${a})` : `rgba(255,248,232,${a})`;
        ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();
        if (p.big && k >= 1) {
          const s = p.r * 5 * tw;
          ctx.strokeStyle = `rgba(255,240,210,${a * 0.6})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.moveTo(x, y - s); ctx.lineTo(x, y + s); ctx.stroke();
        }
      }
      return [arrived, total];
    }

    let glowAmt = 0;
    function frameDay(t, dt) {
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      const fadeIn = Math.min(1, t / NIGHT);
      // resplandor cálido detrás de los nombres (aparece cuando los pétalos llegan)
      glowAmt += ((t > NIGHT + TRAVEL * 0.55 ? 1 : 0) - glowAmt) * 0.035;
      if (glowAmt > 0.01) {
        ctx.save();
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(255,255,255,0.95)";
        ctx.shadowBlur = 28;
        ctx.fillStyle = `rgba(255,250,240,${0.45 * glowAmt})`;
        PARTS.forEach((p) => {
          ctx.font = p.kind === "heart" ? `${p.fs}px ${FONT}` : `italic 600 ${p.fs}px ${FONT}`;
          ctx.fillText(p.text, p.x, p.y);
        });
        ctx.restore();
        // los nombres, nítidos, en letra dorada con borde blanco: siempre se leen
        ctx.save();
        ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
        PARTS.forEach((p) => {
          ctx.font = p.kind === "heart" ? `${p.fs}px ${FONT}` : `italic 600 ${p.fs}px ${FONT}`;
          const gr = ctx.createLinearGradient(0, p.y - p.fs * 0.45, 0, p.y + p.fs * 0.45);
          if (p.kind === "heart") { gr.addColorStop(0, "#f5a623"); gr.addColorStop(1, "#b35f00"); }
          else { gr.addColorStop(0, "#f6c443"); gr.addColorStop(0.55, "#e09a14"); gr.addColorStop(1, "#b9700a"); }
          ctx.globalAlpha = glowAmt;
          ctx.lineWidth = Math.max(3, p.fs * 0.05);
          ctx.strokeStyle = "rgba(255,255,255,0.9)";
          ctx.strokeText(p.text, p.x, p.y);
          ctx.fillStyle = gr;
          ctx.fillText(p.text, p.x, p.y);
        });
        ctx.restore();
      }
      let arrived = 0, total = 0;
      const DUR = TRAVEL + 0.6;
      for (const p of P) {
        let x, y, rot, a = fadeIn;
        if (p.kind === "drift") {
          if (!REDUCED) { p.x += p.vx * dt; p.y += (p.vy + Math.sin(t * p.sp + p.tw) * 18) * dt; }
          if (p.x > W + 20) { p.x = -20; p.y = Math.random() * H; }
          x = p.x; y = p.y; rot = p.rot0 + t * p.spin; a *= 0.75;
        } else {
          total++;
          const k = REDUCED ? 1 : Math.min(1, Math.max(0, (t - NIGHT - p.d) / DUR));
          if (k >= 1) arrived++;
          const e = ease(k);
          const nx = -(p.ty - p.sy), ny = p.tx - p.sx;
          const len = Math.hypot(nx, ny) || 1;
          const bend = Math.sin(e * Math.PI) * p.curve;
          x = p.sx + (p.tx - p.sx) * e + (nx / len) * bend;
          y = p.sy + (p.ty - p.sy) * e + (ny / len) * bend;
          // giran mientras vuelan y, al llegar, se mecen con la brisa
          rot = p.rot0 + p.spin * (1 - e) * 3 + (k >= 1 ? Math.sin(t * 1.4 + p.tw) * 0.18 : 0);
          if (k >= 1) { x += Math.sin(t * 1.1 + p.tw) * 0.5; y += Math.cos(t * 0.9 + p.tw) * 0.4; }
          a *= 1 - 0.3 * glowAmt;
        }
        const s = p.size;
        const c = Math.cos(rot), sn = Math.sin(rot);
        ctx.setTransform(DPR * c, DPR * sn, -DPR * sn, DPR * c, DPR * x, DPR * y);
        ctx.globalAlpha = a;
        ctx.drawImage(p.img, -s, -s * 0.6, s * 2, s * 1.2);
      }
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.globalAlpha = 1;
      // destellos de sol entre las letras
      if (arrived > total * 0.6) {
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < P.length; i += 23) {
          const p = P[i];
          if (p.kind === "drift" || !p.tx) continue;
          const k = Math.max(0, Math.sin(t * 1.6 + p.tw * 3));
          if (k < 0.75) continue;
          const L = 10 * (k - 0.75) * 4;
          ctx.globalAlpha = (k - 0.75) * 3;
          ctx.strokeStyle = "rgba(255,250,220,1)";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.tx - L, p.ty); ctx.lineTo(p.tx + L, p.ty); ctx.moveTo(p.tx, p.ty - L); ctx.lineTo(p.tx, p.ty + L); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      return [arrived, total];
    }

    let lastF = 0;
    function frame(now) {
      if (!open) return;
      const t = (now - T0) / 1000;
      const dt = lastF ? Math.min(0.05, (now - lastF) / 1000) : 0;
      lastF = now;
      const [arrived, total] = day ? frameDay(t, dt) : frameNight(t);
      if (!textShown && (arrived >= total * 0.98 || t > NIGHT + TRAVEL + 2.6)) {
        textShown = true;
        overlay.classList.add("show-text");
        hearts(20);
        setTimeout(() => { const b = $(".finale-close", overlay); b && b.focus({ preventScroll: true }); }, 900);
      }
      raf = requestAnimationFrame(frame);
    }

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      canvas.width = W * DPR; canvas.height = H * DPR;
    }

    function build() {
      overlay = document.createElement("div");
      overlay.className = "finale";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-label", "Final de nuestra historia");
      overlay.innerHTML = `
        <div class="finale-sea" aria-hidden="true"></div>
        <canvas aria-hidden="true"></canvas>
        <p class="sr-only">${escapeHTML(names[0])} y ${escapeHTML(names[1])}</p>
        <div class="finale-text">
          <p class="finale-cont">Continuará…</p>
          <p class="finale-sub">Nuestra historia · desde el ${escapeHTML(sinceTxt)}</p>
          <button class="btn finale-close" type="button">Volver a nuestra historia ♡</button>
        </div>`;
      document.body.appendChild(overlay);
      canvas = $("canvas", overlay);
      ctx = canvas.getContext("2d");
      $(".finale-close", overlay).addEventListener("click", close);
      document.addEventListener("keydown", (e) => { if (open && textShown && e.key === "Escape") close(); });
      let rt = null;
      window.addEventListener("resize", () => {
        if (!open) return;
        clearTimeout(rt);
        rt = setTimeout(() => {
          const bigChange = innerWidth !== W || Math.abs(innerHeight - H) > 160;
          resize();
          if (bigChange) makeParticles(true);
        }, 200);
      });
    }

    async function start() {
      if (open) return;
      if (!overlay) build();
      day = document.body.classList.contains("light");
      overlay.classList.toggle("day", day);
      try {
        await Promise.race([document.fonts.load(`italic 400 100px "Instrument Serif"`), new Promise((r) => setTimeout(r, 1200))]);
      } catch { /* usa la fuente de respaldo */ }
      resize();
      textShown = false;
      glowAmt = 0;
      overlay.classList.remove("show-text");
      makeParticles(false);
      open = true;
      lastF = 0;
      lockScroll();
      T0 = performance.now();
      requestAnimationFrame(() => overlay.classList.add("on"));
      raf = requestAnimationFrame(frame);
    }

    function close() {
      overlay.classList.remove("on");
      setTimeout(() => { open = false; cancelAnimationFrame(raf); }, 1200);
      unlockScroll();
      addReplay();
    }

    function addReplay() {
      const fin = $("#final");
      if (!fin || $(".final-replay", fin)) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "final-replay";
      b.textContent = "Ver otra vez nuestro final ✨";
      b.addEventListener("click", start);
      fin.appendChild(b);
    }

    yes.addEventListener("click", () => setTimeout(start, REDUCED ? 400 : 2600), { once: true });
  })();

  /* =========================================================
     18g. ÍNDICE DE CAPÍTULOS
     ========================================================= */
  (function chapters() {
    const LIST = [
      ["#hero", "Nuestro pequeño universo"], ["#reasons", "¿Por qué tú?"], ["#journey", "Dos caminos"],
      ["#memories", "Nuestra historia"], ["#moments", "Nuestros momentos juntos"], ["#album", "Un álbum de nosotros"],
      ["#playlist", "Nuestra banda sonora"], ["#constellation", "Toca una estrella"], ["#letter", "Una carta para ti"],
      ["#openwhen", "Ábrela cuando…"], ["#trip", "Nuestro camino a Machu Picchu"], ["#dreams", "10 cosas que quiero vivir contigo"],
      ["#capsule", "Cápsula del tiempo"], ["#secret", "Una pequeña sorpresa"], ["#proposal", "Una pregunta"]
    ].filter(([sel]) => $(sel));
    const controls = $(".controls");
    if (!controls || !LIST.length) return;
    const roman = (n) => [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((acc, [v, r]) => { while (n >= v) { acc += r; n -= v; } return acc; }, "");

    const btn = document.createElement("button");
    btn.className = "icon chapters-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", "Índice de capítulos");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"/></svg>';
    controls.prepend(btn);

    const nav = document.createElement("nav");
    nav.className = "chapters";
    nav.setAttribute("aria-label", "Capítulos");
    nav.hidden = true;
    nav.innerHTML = `
      <div class="ch-sheet" role="dialog" aria-modal="true" aria-labelledby="chTitle">
        <button class="ch-close" type="button" aria-label="Cerrar índice">✕</button>
        <p class="ch-kicker">nuestra historia</p>
        <h2 class="ch-title" id="chTitle">Capítulos</h2>
        <ol class="ch-list">
          ${LIST.map(([sel, name], i) => `<li><a href="${sel}" data-i="${i}"><span class="ch-num">${roman(i + 1)}</span><span class="ch-name">${name}</span><span class="ch-here">aquí estás</span></a></li>`).join("")}
        </ol>
      </div>`;
    document.body.appendChild(nav);
    const links = $$(".ch-list a", nav);
    let isOpen = false, lastFocus = null;

    function openNav() {
      if (isOpen) return;
      isOpen = true;
      lastFocus = document.activeElement;
      nav.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      lockScroll();
      requestAnimationFrame(() => nav.classList.add("open"));
      const cur = $(".ch-list a.current", nav) || links[0];
      setTimeout(() => { cur.scrollIntoView({ block: "center" }); cur.focus({ preventScroll: true }); }, 60);
    }
    function closeNav(then) {
      if (!isOpen) return;
      isOpen = false;
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      unlockScroll();
      setTimeout(() => { nav.hidden = true; }, 350);
      if (then) setTimeout(then, 30);
      else if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    btn.addEventListener("click", () => (isOpen ? closeNav() : openNav()));
    $(".ch-close", nav).addEventListener("click", () => closeNav());
    nav.addEventListener("click", (e) => { if (e.target === nav) closeNav(); });
    document.addEventListener("keydown", (e) => { if (isOpen && e.key === "Escape") closeNav(); });
    links.forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const target = $(a.getAttribute("href"));
      closeNav(() => target && target.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" }));
    }));

    // marca el capítulo en el que está ella
    if (typeof IntersectionObserver !== "undefined") {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const i = LIST.findIndex(([sel]) => en.target.matches(sel));
          links.forEach((a, k) => a.classList.toggle("current", k === i));
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      LIST.forEach(([sel]) => io.observe($(sel)));
    }
  })();

  /* =========================================================
     18h. DETALLES: pétalos, vibración y mesiversario
     ========================================================= */
  // Lluvia de pétalos amarillos (y algunos rosados)
  window.petalRain = (count = 30) => {
    if (REDUCED) return;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "petal-fall" + (Math.random() < 0.25 ? " rose" : "");
      p.style.left = `${Math.random() * 100}vw`;
      p.style.setProperty("--dur", `${rand(3.6, 6.4).toFixed(2)}s`);
      p.style.setProperty("--dx", `${rand(-120, 120).toFixed(0)}px`);
      p.style.setProperty("--rot", `${rand(240, 900).toFixed(0)}deg`);
      p.style.animationDelay = `${rand(0, 1.8).toFixed(2)}s`;
      const sz = rand(0.7, 1.35);
      p.style.width = `${16 * sz}px`; p.style.height = `${10 * sz}px`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 9000);
    }
  };

  // Vibración suave en el celular (Android) en los momentos especiales
  const buzz = (pattern) => { try { if (navigator.vibrate && IS_TOUCH_DEVICE()) navigator.vibrate(pattern); } catch { /* sin vibración */ } };
  function IS_TOUCH_DEVICE() { return document.documentElement.classList.contains("is-touch"); }
  const onTap = (sel, pattern) => document.addEventListener("click", (e) => { if (e.target.closest(sel)) buzz(pattern); });
  onTap("#openLetter", [18, 40, 28]);
  onTap(".cstar", 14);
  onTap(".ow-card", 12);
  onTap(".reason", 10);
  onTap("#yes", [30, 60, 30, 60, 80]);

  // Machu Picchu: el mensaje largo se pliega con "seguir leyendo"
  (function compactTrip() {
    const fm = $(".flight-message");
    if (!fm) return;
    const ps = $$("p:not(.highlight-quote)", fm);
    if (ps.length < 2) return;
    const more = document.createElement("div");
    more.className = "fm-more";
    const inner = document.createElement("div");
    ps.slice(1).forEach((p) => inner.appendChild(p));
    more.appendChild(inner);
    ps[0].after(more);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fm-toggle";
    btn.textContent = "Seguir leyendo ♡";
    more.after(btn);
    btn.addEventListener("click", () => fm.classList.add("expanded"));
  })();

  // Mesiversario: cada 25 del mes, al abrir la página, una pantalla especial (una vez por día)
  window.showMonthiversary = () => {
    const start = new Date(CONFIG.startDate);
    const now = new Date();
    const forced = new URLSearchParams(location.search).has("mes");
    if (!forced && now.getDate() !== start.getDate()) return;
    let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    if (forced && months < 1) months = 1;
    if (months < 1) return;
    const key = `mesiversario-${now.getFullYear()}-${now.getMonth()}`;
    if (!forced && store.get(key, false)) return;
    store.set(key, true);
    const years = Math.floor(months / 12), rest = months % 12;
    const label = years && !rest ? (years === 1 ? "año" : "años") : (months === 1 ? "mes" : "meses");
    const num = years && !rest ? years : months;
    const msgs = [
      "Otro mes eligiéndonos. Gracias por cada día de este capítulo.",
      "Un mes más de canciones, risas y flores amarillas. Y todavía nos falta tanto por vivir.",
      "Cada 25 me recuerda la suerte que tengo de que nuestros caminos se hayan cruzado.",
      "Un mes más contigo es un mes más de mi vida que se siente en casa."
    ];
    const ov = document.createElement("div");
    ov.className = "monthiv";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-label", "Feliz mesiversario");
    ov.innerHTML = `
      <div class="monthiv-card">
        <p class="monthiv-kicker">hoy es 25, mi amor</p>
        <p class="monthiv-num">${num}</p>
        <h2 class="monthiv-title">${label} juntos ♡</h2>
        <p class="monthiv-msg">${msgs[months % msgs.length]}</p>
        <button class="btn" type="button">Seguir con nuestra historia</button>
      </div>`;
    document.body.appendChild(ov);
    lockScroll();
    requestAnimationFrame(() => ov.classList.add("on"));
    window.petalRain(46);
    buzz([20, 50, 20]);
    const close = () => { ov.classList.remove("on"); unlockScroll(); setTimeout(() => ov.remove(), 800); };
    $(".btn", ov).addEventListener("click", close);
    setTimeout(() => $(".btn", ov).focus({ preventScroll: true }), 1300);
  };

  /* =========================================================
     19. APARICIÓN AL HACER SCROLL
     ========================================================= */
  $$(".song-card").forEach((c, i) => { c.style.transitionDelay = `${(i % 2) * 90}ms`; });
  const reveals = $$(".reveal");
  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
});
