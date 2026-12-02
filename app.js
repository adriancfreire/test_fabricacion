/**
 * Tipo Test Fabricación
 * Aplicación web pura (HTML + CSS + JS) sin dependencias externas.
 * Incluye las 52 preguntas oficiales extraídas del documento PDF de Fabricación.
 */

'use strict';

// Banco completo de 52 preguntas (fiel al PDF, excluyendo el ejemplo de RUFIÁN)
const QUESTIONS_BANK = [
  // Bloque 1
  {
    question: '¿Cuál es la principal diferencia entre los procedimientos de fabricación con arranque de viruta y sin arranque de viruta?',
    options: [
      'Los procedimientos con arranque de viruta eliminan material, mientras que los otros conservan el material.',
      'Los procedimientos sin arranque de viruta necesitan siempre temperaturas elevadas.',
      'Los procedimientos con arranque de viruta únicamente se utilizan para fabricar piezas metálicas.',
      'Los procedimientos sin arranque de viruta consisten siempre en unir dos o más piezas mediante tornillos o adhesivos.'
    ],
    correctIndex: 0
  },
  {
    question: 'Las máquinas-herramientas permiten realizar diferentes operaciones de mecanizado sobre los materiales. ¿Cuál es la función principal de una taladradora?',
    options: [
      'Reducir el espesor de una pieza metálica mediante el paso de varios rodillos.',
      'Obtener superficies planas mediante el desplazamiento de una herramienta abrasiva.',
      'Realizar agujeros redondos mediante una broca que gira y avanza, arrancando material en forma de viruta.',
      'Fabricar piezas de revolución haciendo girar la pieza mientras una herramienta corta el material.'
    ],
    correctIndex: 2
  },
  {
    question: 'La colada a la cera perdida es un procedimiento tradicional utilizado para fabricar objetos artísticos y decorativos. ¿Cuál es el primer paso de este proceso?',
    options: [
      'Cubrir directamente la pieza con metal fundido.',
      'Crear un modelo de la pieza utilizando cera mediante la unión de partes más pequeñas.',
      'Introducir el metal en un molde permanente y dejarlo enfriar.',
      'Calentar el metal hasta alcanzar su temperatura de fusión antes de fabricar el modelo.'
    ],
    correctIndex: 1
  },
  {
    question: 'En los procesos de fabricación mediante corte existen diferentes técnicas para separar el material. ¿En qué consiste principalmente la cizalladura?',
    options: [
      'En cortar un material utilizando una herramienta formada por dos cuchillas que se desplazan en direcciones contrarias.',
      'En calentar un material hasta convertirlo en líquido para introducirlo en un molde.',
      'En golpear un metal con un martillo para modificar su forma.',
      'En separar una parte del material mediante un punzón y una matriz, aplicando un golpe de prensa.'
    ],
    correctIndex: 0
  },

  // Bloque 2
  {
    question: '¿Por qué se calienta previamente un molde permanente antes de verter el metal fundido?',
    options: [
      'Para conseguir que el metal se solidifique más rápidamente.',
      'Para evitar que el metal se enfríe demasiado rápido al entrar en contacto con el molde.',
      'Para reducir la cantidad de metal necesaria para fabricar la pieza.',
      'Para facilitar la extracción de la pieza sin separar las partes del molde.'
    ],
    correctIndex: 1
  },
  {
    question: 'Al utilizar una sierra, ¿qué función tiene el triscado de sus dientes?',
    options: [
      'Aumentar la velocidad de corte mediante una mayor presión.',
      'Evitar que la hoja se caliente por el contacto con el material.',
      'Evitar que los laterales de la sierra rocen con el material durante el corte.',
      'Conseguir que todos los dientes tengan la misma altura.'
    ],
    correctIndex: 2
  },
  {
    question: 'En un torno, ¿qué movimiento realiza la pieza durante el mecanizado?',
    options: [
      'Gira sobre su eje mientras la herramienta se desplaza para eliminar material.',
      'Permanece inmóvil mientras la herramienta gira a su alrededor.',
      'Se desplaza verticalmente mientras la herramienta permanece fija.',
      'Gira junto con la herramienta, manteniendo siempre la misma posición relativa.'
    ],
    correctIndex: 0
  },
  {
    question: 'Una empresa necesita fabricar muchas piezas de plástico mediante impresión 3D. ¿Qué característica del PLA podría resultar interesante para elegir este material?',
    options: [
      'Su capacidad para disolverse en agua.',
      'Su procedencia del petróleo y su resistencia a las altas temperaturas.',
      'Su elasticidad, que permite fabricar piezas flexibles.',
      'Su origen vegetal y su carácter biodegradable.'
    ],
    correctIndex: 3
  },

  // Bloque 3
  {
    question: '¿En qué consiste el proceso de laminación y qué diferencia existe entre la laminación en caliente y en frío?',
    options: [
      'Consiste en cortar un lingote mediante cuchillas; en caliente se utiliza una temperatura superior a la de fusión y en frío se trabaja a temperatura ambiente.',
      'Consiste en hacer pasar un lingote entre dos o más rodillos para reducir su espesor; en caliente se calienta previamente el material y en frío se deforma a temperatura ambiente.',
      'Consiste en comprimir un metal mediante una prensa; en caliente se consigue mayor dureza y en frío mayor plasticidad.',
      'Consiste en estirar una barra metálica; en caliente se reduce su longitud y en frío aumenta su sección.'
    ],
    correctIndex: 1
  },
  {
    question: '¿Qué diferencia fundamental existe entre el estirado y el recalcado dentro de los procesos de forja?',
    options: [
      'El estirado aumenta la sección de la pieza y reduce su longitud, mientras que el recalcado disminuye la sección y aumenta su longitud.',
      'Ambos procesos reducen la sección de la pieza, pero el recalcado se realiza exclusivamente en frío.',
      'El estirado reduce la sección de la pieza y aumenta su longitud, mientras que el recalcado disminuye su longitud y aumenta su sección.',
      'El estirado consiste en deformar chapas y el recalcado en obtener piezas mediante moldes.'
    ],
    correctIndex: 2
  },
  {
    question: '¿Cuál es el principio de funcionamiento de la técnica de impresión 3D mediante deposición de material fundido (FDM/FFF)?',
    options: [
      'Se utiliza un láser para solidificar selectivamente un material en polvo, formando la pieza mediante capas sucesivas.',
      'Se cortan láminas de material y se unen mediante presión y calor hasta conseguir la forma deseada.',
      'Se deposita material fundido mediante un extrusor que sigue una trayectoria determinada, formando capas superpuestas que se enfrían y solidifican.',
      'Se introduce un bloque de material en una máquina que elimina las partes sobrantes mediante herramientas de corte.'
    ],
    correctIndex: 2
  },
  {
    question: 'En la fabricación manual de tuercas y tornillos, ¿qué herramientas se utilizan y qué operación realiza cada una?',
    options: [
      'Los machos de roscar fabrican roscas exteriores en cilindros y los cojinetes realizan roscas interiores en agujeros.',
      'Los machos de roscar realizan roscas interiores en agujeros previamente taladrados, mientras que los cojinetes o terrajas realizan roscas exteriores en cilindros.',
      'Los machos de roscar sirven para aumentar el diámetro de los agujeros y los cojinetes para reducir el diámetro de los cilindros.',
      'Ambas herramientas realizan roscas exteriores, pero los machos se utilizan para materiales blandos y los cojinetes para materiales duros.'
    ],
    correctIndex: 1
  },

  // Bloque 4
  {
    question: '¿Cómo se denomina el chorro de gas fuertemente calentado por un arco voltaico que se utiliza para fundir y cortar piezas metálicas?',
    options: [
      'Llama oxiacetilénica',
      'Haz láser',
      'Plasma',
      'Efecto Joule'
    ],
    correctIndex: 2
  },
  {
    question: '¿Qué herramienta se utiliza para realizar el aserrado?',
    options: [
      'Un martillo.',
      'Una broca.',
      'Una lima.',
      'Una sierra.'
    ],
    correctIndex: 3
  },
  {
    question: '¿Para qué sirve una impresora 3D?',
    options: [
      'Para fabricar piezas en tres dimensiones.',
      'Para cortar metales.',
      'Para unir piezas de madera.',
      'Para hacer agujeros.'
    ],
    correctIndex: 0
  },
  {
    question: '¿Qué significa CNC?',
    options: [
      'Construcción numérica continua.',
      'Control numérico computarizado.',
      'Corte numérico controlado.',
      'Control numérico circular.'
    ],
    correctIndex: 1
  },

  // Bloque 5
  {
    question: 'En el proceso de sinterizado o pulvimetalurgia, ¿a qué rango de temperatura se calienta la pieza en el horno en relación con su temperatura de fusión?',
    options: [
      'Por debajo del 50 % de la temperatura de fusión.',
      'Entre el 70 % y el 80 % del valor de la temperatura de fusión.',
      'Exactamente en el 100 % de la temperatura de fusión.',
      'Por encima del 110 % de la temperatura de fusión.'
    ],
    correctIndex: 1
  },
  {
    question: '¿Qué ventaja presenta la colada continua sobre moldes permanentes que ayuda a abaratar los productos obtenidos?',
    options: [
      'Permite prescindir por completo de los trenes de laminación.',
      'Elimina la necesidad de refrigerar el molde durante el vaciado.',
      'Evita tener que calentar el metal para la laminación en caliente.',
      'Permite emplear moldes de arena reutilizables sin coste de mantenimiento.'
    ],
    correctIndex: 2
  },
  {
    question: 'Como norma de precaución al realizar un corte mediante oxicorte, ¿por dónde debe iniciarse el corte sobre el metal?',
    options: [
      'Por el centro de la chapa para evitar deformaciones térmicas.',
      'Por un extremo del metal y nunca por el centro.',
      'Aplicando primero el chorro de oxígeno en frío en el punto medio.',
      'Desde la cara inferior de la pieza hacia el borde superior.'
    ],
    correctIndex: 1
  },
  {
    question: 'En una rectificadora para piezas cilíndricas, ¿cómo giran la pieza y la herramienta (muela)?',
    options: [
      'La pieza permanece fija y solo gira la muela en sentido horario.',
      'Girando en sentidos opuestos para aumentar el arranque de viruta.',
      'Ambas giran simultáneamente en el mismo sentido.',
      'Solo gira la pieza mientras la muela se desplaza sin rotar.'
    ],
    correctIndex: 2
  },

  // Bloque 6
  {
    question: 'En una rosca de varios hilos, ¿cómo se calcula el avance por vuelta?',
    options: [
      'Dividiendo el paso entre el número de hilos.',
      'Multiplicando el paso por el número de hilos.',
      'Sumando el diámetro nominal y el paso.',
      'Multiplicando el diámetro por el número de hilos.'
    ],
    correctIndex: 1
  },
  {
    question: '¿Qué ventaja presenta la automatización mediante CNC en la fabricación industrial?',
    options: [
      'Aumenta el tiempo necesario para fabricar cada pieza.',
      'Hace innecesario realizar cualquier diseño previo.',
      'Reduce los errores y permite abaratar los costes en series grandes.',
      'Impide fabricar piezas con formas complejas.'
    ],
    correctIndex: 2
  },
  {
    question: 'En una taladradora, ¿qué puede ocurrir si la velocidad de giro de la broca es demasiado elevada?',
    options: [
      'La broca puede calentarse excesivamente y quemarse.',
      'El agujero se realiza automáticamente con mayor precisión.',
      'La pieza aumenta su dureza sin sufrir ningún daño.',
      'La broca deja de arrancar material.'
    ],
    correctIndex: 0
  },
  {
    question: '¿Qué característica diferencia principalmente una cepilladora de una lijadora?',
    options: [
      'La cepilladora utiliza una lija y la lijadora utiliza cuchillas.',
      'La cepilladora arranca virutas mediante cuchillas, mientras que la lijadora desgasta la superficie mediante un material abrasivo.',
      'Ambas funcionan exactamente de la misma manera.',
      'La lijadora solo puede trabajar con materiales metálicos.'
    ],
    correctIndex: 1
  },

  // Bloque 7
  {
    question: 'En la colada por gravedad sobre moldes permanentes, los moldes suelen ser de acero o fundición gris y pueden usarse muchísimas veces sin deteriorarse. ¿Qué nombre reciben estos moldes?',
    options: [
      'Molde en verde.',
      'Mazarota.',
      'Coquilla.',
      'Bebedero.'
    ],
    correctIndex: 2
  },
  {
    question: '¿Qué técnica de forja consiste en golpear los extremos de un tocho para disminuir su longitud y aumentar su sección?',
    options: [
      'Estirado.',
      'Recalcado.',
      'Trefilado.',
      'Extrusión.'
    ],
    correctIndex: 1
  },
  {
    question: 'Se quiere separar una porción de material de una pieza delgada (de metal, cuero o plástico) dándole una forma determinada mediante un golpe de prensa y un utillaje adecuado. ¿Cómo se denomina este procedimiento?',
    options: [
      'Cizalladura.',
      'Estampado.',
      'Aserrado.',
      'Troquelado.'
    ],
    correctIndex: 3
  },
  {
    question: '¿Dónde y cuándo tiene su origen el control numérico computarizado (CNC)?',
    options: [
      'En la década de los años cincuenta, en el Instituto Tecnológico de Massachusetts (MIT), automatizando una fresadora.',
      'En la década de los años setenta, en Alemania, automatizando un torno.',
      'En la década de los años ochenta, en Japón, con la automatización de robots de soldadura.',
      'A finales del siglo XIX, en Inglaterra, con la automatización de los telares.'
    ],
    correctIndex: 0
  },

  // Bloque 8
  {
    question: 'En los procesos de forja, ¿en qué consiste la operación de extrusión?',
    options: [
      'En calentar un tocho metálico a una temperatura próxima a la de fusión y hacerlo pasar a presión por un agujero con forma determinada para obtener barras o tubos.',
      'En golpear los extremos de un tocho para disminuir su longitud y aumentar su sección transversal.',
      'En cortar chapas delgadas mediante dos cuchillas que se deslizan en sentidos opuestos.',
      'En unir dos piezas de madera directamente sin emplear tornillos ni clavos.'
    ],
    correctIndex: 0
  },
  {
    question: 'Dentro de las técnicas de impresión 3D, ¿qué ventaja característica presenta el sinterizado selectivo por láser (SLS) respecto a otros métodos?',
    options: [
      'Elimina material de un bloque macizo mediante herramientas de corte rotativas.',
      'Es el único método que utiliza hojas de papel encoladas y prensadas con rodillo caliente.',
      'Funciona exclusivamente con filamentos plásticos de origen vegetal y sin usar láser.',
      'Permite reutilizar el material en polvo sobrante que no ha sido fundido por el láser.'
    ],
    correctIndex: 3
  },
  {
    question: 'En una limadora, ¿cuándo se produce el arranque de viruta y qué ocurre durante el movimiento de retroceso de la herramienta?',
    options: [
      'La viruta se arranca únicamente durante el retroceso y el avance sirve para enfriar la herramienta.',
      'La viruta se arranca en el avance de la herramienta y el retroceso se realiza en vacío, momento en el que avanza la pieza para la siguiente pasada.',
      'La herramienta gira continuamente sin retroceder mientras la pieza permanece inmóvil.',
      'La viruta se arranca frotando un papel abrasivo en movimientos circulares.'
    ],
    correctIndex: 1
  },
  {
    question: '¿Qué fenómeno calienta el hilo metálico en un cortador por hilo caliente y para qué tipo de material se emplea especialmente?',
    options: [
      'Se calienta por fricción mecánica y se usa para tallar roscas interiores en tuercas metálicas.',
      'Se calienta por combustión con oxígeno puro y se usa exclusivamente en vigas de acero grueso.',
      'Se calienta por efecto Joule y se usa especialmente para cortes finos y rápidos en materiales termoplásticos como el poliestireno expandido.',
      'Se calienta mediante un haz de luz ultravioleta y se usa para solidificar resinas líquidas.'
    ],
    correctIndex: 2
  },

  // Bloque 9
  {
    question: '¿Qué metales se emplean principalmente en el procedimiento de colada a la cera perdida?',
    options: [
      'Acero inoxidable y fundición gris.',
      'Oro o bronce.',
      'Aluminio y plomo.',
      'Estaño y acero al carbono.'
    ],
    correctIndex: 1
  },
  {
    question: 'En la colada por gravedad sobre moldes de arena, ¿qué proporciones se mezclan para preparar la arena de moldeo?',
    options: [
      '50% de arena de sílice, 40% de arcilla y 10% de agua.',
      '80% de arena de sílice, 15% de bentonita y 5% de aceite.',
      '75% de arena de sílice, 20% de arcilla y 5% de agua.',
      '70% de arena de sílice, 25% de yeso y 5% de agua.'
    ],
    correctIndex: 2
  },
  {
    question: 'Dentro de los procesos de forja, ¿en qué consiste el método del trefilado y en qué condiciones térmicas se realiza?',
    options: [
      'Consiste en hacer pasar una barra muy delgada por una hilera para obtener alambres, y se produce en frío.',
      'Consiste en calentar un tocho a temperatura de fusión para obtener tubos, y se produce en caliente.',
      'Consiste en golpear una chapa entre dos moldes para fabricar monedas, y se produce siempre en caliente.',
      'Consiste en martillear el lateral de una barra para reducir su longitud, y se produce a temperatura de recristalización.'
    ],
    correctIndex: 0
  },
  {
    question: 'En las técnicas de impresión 3D, ¿qué inconvenientes principales presenta la fabricación laminada (LOM)?',
    options: [
      'El elevado coste de los filamentos termoplásticos y la lentitud extrema en piezas pequeñas.',
      'La necesidad de mantener una temperatura muy precisa y constante, el gran desperdicio de material y su sensibilidad frente a la humedad.',
      'La imposibilidad de utilizar archivos CAD y la baja resistencia mecánica de los modelos obtenidos.',
      'El uso exclusivo de resinas líquidas tóxicas y la necesidad de un horno de sinterizado posterior.'
    ],
    correctIndex: 1
  },

  // Bloque 10
  {
    question: 'En el proceso de sinterizado, ¿qué función tiene la operación de prensado?',
    options: [
      'Calentar el material hasta convertirlo completamente en líquido.',
      'Comprimir el polvo dentro de matrices de acero para darle forma.',
      'Eliminar las impurezas mediante un proceso de filtrado.',
      'Enfriar rápidamente el material para aumentar su dureza.'
    ],
    correctIndex: 1
  },
  {
    question: '¿Qué función tiene la mazarota en un molde de arena durante el proceso de colada?',
    options: [
      'Permitir la salida del aire del interior del molde.',
      'Evitar que el metal entre en contacto con la arena.',
      'Servir como depósito de metal fundido para compensar la contracción durante la solidificación.',
      'Facilitar la extracción de la pieza terminada.'
    ],
    correctIndex: 2
  },
  {
    question: 'En la colada en molde que gira, ¿qué efecto produce la fuerza centrífuga sobre el metal fundido?',
    options: [
      'Hace que el metal se acumule en el centro del molde.',
      'Provoca que el metal se adhiera a las paredes del molde.',
      'Consigue que el metal se solidifique antes de entrar en el molde.',
      'Reduce la temperatura de fusión del material.'
    ],
    correctIndex: 1
  },
  {
    question: '¿Por qué la colada por inyección se utiliza principalmente cuando se necesita fabricar un gran número de piezas?',
    options: [
      'Porque no necesita ningún tipo de molde.',
      'Porque permite fabricar piezas sin utilizar metal fundido.',
      'Porque los moldes empleados son económicos y desechables.',
      'Porque los moldes utilizados son costosos y se aprovechan para fabricar muchas piezas.'
    ],
    correctIndex: 3
  },

  // Bloque 11
  {
    question: 'En la fabricación de piezas mediante el método de embutición (dentro de los procesos de forja), ¿qué característica fundamental presenta el grosor de la chapa utilizada tras ser deformada?',
    options: [
      'Disminuye progresivamente hacia los bordes debido al estiramiento del material.',
      'Permanece constante durante todo el proceso de deformación.',
      'Aumenta en las zonas de mayor curvatura por acumulación de material.',
      'Se reduce a la mitad para facilitar la extracción del molde.'
    ],
    correctIndex: 1
  },
  {
    question: 'En el proceso de impresión 3D mediante deposición de polímero fundido (MPD), ¿qué información contiene un fichero G-Code y por qué no es universal para cualquier máquina?',
    options: [
      'Define únicamente la geometría exterior en 3D y falla por incompatibilidad de colores entre impresoras.',
      'Contiene las coordenadas exactas del diseño original, pero solo funciona en impresoras que utilicen filamento ABS.',
      'Incluye los parámetros de impresión específicos (como temperatura y posicionamiento) para un tipo determinado de impresora, por lo que no es válido para todas.',
      'Almacena el código fuente del programa CAD, requiriendo que todas las impresoras tengan el mismo software de diseño instalado.'
    ],
    correctIndex: 2
  },
  {
    question: 'Al realizar una operación de limado manual, ¿qué dirección y forma de aplicar la fuerza deben seguirse para conseguir que la superficie quede plana?',
    options: [
      'Desplazar la lima formando ángulos de 45° con la pieza y apretar hacia abajo únicamente en el movimiento de avance.',
      'Mover la lima de forma totalmente perpendicular (90°) a la pieza, ejerciendo la misma presión en el avance y en el retroceso.',
      'Realizar pasadas circulares continuas aplicando presión constante para evitar marcas en el metal.',
      'Desplazar la lima en paralelo al eje longitudinal de la pieza, apretando solo durante el movimiento de retroceso.'
    ],
    correctIndex: 0
  },
  {
    question: 'En una fresadora, ¿cómo se denomina la parte o accesorio donde se deben colocar las fresas que disponen de vástago o mango?',
    options: [
      'Vástago portafresas.',
      'Cabezal universal.',
      'Husillo divisor.',
      'Carro transversal.'
    ],
    correctIndex: 1
  },

  // Bloque 12
  {
    question: '¿Qué técnica de impresión 3D fue el primer método utilizado en el prototipado, mediante una resina líquida fotopolimérica que se solidifica con luz?',
    options: [
      'Modelado por deposición fundida (FDM)',
      'Estereolitografía (SLA)',
      'Sinterizado selectivo por láser (SLS)',
      'Fabricación laminada (LOM)'
    ],
    correctIndex: 1
  },
  {
    question: '¿Qué técnica de forja consiste en colocar la pieza entre dos moldes y someterla a un golpe de prensa o martillo, y es la que se emplea para fabricar monedas?',
    options: [
      'Trefilado',
      'Estampado',
      'Embutición',
      'Extrusión'
    ],
    correctIndex: 1
  },
  {
    question: 'En la colada por gravedad sobre moldes de arena, ¿cómo se llama el orificio por el que se introduce el metal fundido?',
    options: [
      'Mazarota',
      'Bebedero',
      'Coquilla',
      'Matriz'
    ],
    correctIndex: 1
  },
  {
    question: '¿Qué máquina-herramienta se utiliza para fabricar piezas de revolución, es decir, piezas cuya sección transversal tiene forma circular?',
    options: [
      'Taladradora',
      'Fresadora',
      'Torno',
      'Limadora'
    ],
    correctIndex: 2
  },

  // Bloque 13
  {
    question: '¿Qué proceso de fabricación se utiliza para unir dos piezas metálicas mediante calor y, en ocasiones, un material de aportación?',
    options: [
      'Aserrado.',
      'Soldadura.',
      'Laminación.',
      'Trefilado.'
    ],
    correctIndex: 1
  },
  {
    question: '¿En qué consiste el doblado de chapa?',
    options: [
      'En eliminar material mediante una herramienta de corte.',
      'En fundir el metal para introducirlo en un molde.',
      'En deformar una chapa para cambiar su forma sin separar el material.',
      'En unir dos chapas mediante tornillos.'
    ],
    correctIndex: 2
  },
  {
    question: '¿Qué herramienta se utiliza para eliminar pequeñas cantidades de material y mejorar el acabado de una superficie?',
    options: [
      'Lima.',
      'Martillo.',
      'Broca.',
      'Alicates.'
    ],
    correctIndex: 0
  },
  {
    question: '¿Qué operación realiza principalmente una fresadora?',
    options: [
      'Fundir el material para darle forma.',
      'Fabricar roscas interiores en agujeros.',
      'Unir piezas mediante soldadura.',
      'Arrancar material mediante una herramienta de corte giratoria llamada fresa.'
    ],
    correctIndex: 3
  }
];

const OPTION_LETTERS = ['a', 'b', 'c', 'd'];

// Estado global de la sesión
const state = {
  mode: null, // 'study' | 'exam'
  questions: [],
  currentIndex: 0,
  userAnswers: [], // null o índice 0..3 por pregunta
  correctCount: 0,
  wrongCount: 0,
  modalConfirmCallback: null
};

// Referencias al DOM
const dom = {
  screenHome: document.getElementById('screen-home'),
  screenQuiz: document.getElementById('screen-quiz'),
  screenStudyResults: document.getElementById('screen-study-results'),
  screenExamResults: document.getElementById('screen-exam-results'),

  totalQuestionsBadge: document.getElementById('total-questions-badge'),
  btnExitTest: document.getElementById('btn-exit-test'),

  btnStartStudy: document.getElementById('btn-start-study'),
  btnStartExam: document.getElementById('btn-start-exam'),

  quizModeLabel: document.getElementById('quiz-mode-label'),
  quizProgressText: document.getElementById('quiz-progress-text'),
  studyCounters: document.getElementById('study-counters'),
  countCorrect: document.getElementById('count-correct'),
  countWrong: document.getElementById('count-wrong'),
  progressBarContainer: document.getElementById('progress-bar-container'),
  progressFill: document.getElementById('progress-fill'),
  questionText: document.getElementById('question-text'),
  optionsList: document.getElementById('options-list'),
  studyFeedback: document.getElementById('study-feedback'),

  btnPrev: document.getElementById('btn-prev'),
  btnNext: document.getElementById('btn-next'),
  btnFinishExam: document.getElementById('btn-finish-exam'),

  studyFinalCorrect: document.getElementById('study-final-correct'),
  studyFinalWrong: document.getElementById('study-final-wrong'),
  studyFinalPercent: document.getElementById('study-final-percent'),
  btnRepeatStudy: document.getElementById('btn-repeat-study'),
  btnStudyHome: document.getElementById('btn-study-home'),

  examScoreFraction: document.getElementById('exam-score-fraction'),
  examScorePercent: document.getElementById('exam-score-percent'),
  examScoreTen: document.getElementById('exam-score-ten'),
  btnReviewExam: document.getElementById('btn-review-exam'),
  btnRepeatExam: document.getElementById('btn-repeat-exam'),
  btnExamHome: document.getElementById('btn-exam-home'),
  examReviewContainer: document.getElementById('exam-review-container'),
  examReviewList: document.getElementById('exam-review-list'),

  confirmModal: document.getElementById('confirm-modal'),
  modalTitle: document.getElementById('modal-title'),
  modalMessage: document.getElementById('modal-message'),
  btnModalCancel: document.getElementById('btn-modal-cancel'),
  btnModalConfirm: document.getElementById('btn-modal-confirm')
};

/**
 * Algoritmo de mezcla Fisher-Yates (in-place sobre copia).
 * Garantiza una permutación uniforme y sin sesgos.
 * @param {Array} array
 * @returns {Array}
 */
function shuffleFisherYates(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Prepara las preguntas de la sesión:
 * 1. Mezcla todas las preguntas con Fisher-Yates.
 * 2. Mezcla las 4 opciones de cada pregunta con Fisher-Yates y recalcula correctIndex.
 */
function prepareSessionQuestions() {
  const shuffledQuestions = shuffleFisherYates(QUESTIONS_BANK);

  return shuffledQuestions.map((item) => {
    const taggedOptions = item.options.map((text, index) => ({
      text,
      isCorrect: index === item.correctIndex
    }));

    const shuffledOptions = shuffleFisherYates(taggedOptions);
    const newCorrectIndex = shuffledOptions.findIndex((opt) => opt.isCorrect);

    return {
      question: item.question,
      options: shuffledOptions.map((opt) => opt.text),
      correctIndex: newCorrectIndex
    };
  });
}

/**
 * Muestra una pantalla y oculta las demás.
 */
function showScreen(screenToShow) {
  const screens = [
    dom.screenHome,
    dom.screenQuiz,
    dom.screenStudyResults,
    dom.screenExamResults
  ];

  screens.forEach((screen) => {
    screen.classList.toggle('hidden', screen !== screenToShow);
  });

  // El botón "Salir" está visible durante el quiz para volver al inicio en cualquier momento
  dom.btnExitTest.classList.toggle('hidden', screenToShow !== dom.screenQuiz);
}

/**
 * Inicia una nueva sesión en el modo indicado ('study' o 'exam').
 */
function startSession(mode) {
  state.mode = mode;
  state.questions = prepareSessionQuestions();
  state.currentIndex = 0;
  state.userAnswers = new Array(state.questions.length).fill(null);
  state.correctCount = 0;
  state.wrongCount = 0;

  dom.examReviewContainer.classList.add('hidden');
  dom.examReviewList.innerHTML = '';

  showScreen(dom.screenQuiz);
  renderCurrentQuestion();
}

/**
 * Renderiza la pregunta actual y actualiza la barra de progreso y botones.
 */
function renderCurrentQuestion() {
  const total = state.questions.length;
  const current = state.questions[state.currentIndex];
  const userAnswer = state.userAnswers[state.currentIndex];
  const isStudy = state.mode === 'study';

  // Etiqueta de modo y progreso
  dom.quizModeLabel.textContent = isStudy ? 'Modo Estudio' : 'Modo Examen';
  dom.quizModeLabel.classList.toggle('exam', !isStudy);
  dom.quizProgressText.textContent = `Pregunta ${state.currentIndex + 1} de ${total}`;

  // Barra de progreso
  const progressPct = ((state.currentIndex + 1) / total) * 100;
  dom.progressFill.style.width = `${progressPct}%`;
  dom.progressBarContainer.setAttribute('aria-valuemax', String(total));
  dom.progressBarContainer.setAttribute('aria-valuenow', String(state.currentIndex + 1));

  // Marcador en vivo (solo estudio)
  dom.studyCounters.classList.toggle('hidden', !isStudy);
  if (isStudy) {
    dom.countCorrect.textContent = String(state.correctCount);
    dom.countWrong.textContent = String(state.wrongCount);
  }

  // Enunciado
  dom.questionText.textContent = current.question;

  // Opciones
  dom.optionsList.innerHTML = '';
  const hasAnsweredInStudy = isStudy && userAnswer !== null;

  current.options.forEach((optionText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.dataset.index = String(idx);

    if (isStudy) {
      if (hasAnsweredInStudy) {
        btn.disabled = true;
        if (idx === current.correctIndex) {
          btn.classList.add('is-correct');
        } else if (idx === userAnswer) {
          btn.classList.add('is-wrong');
        }
      }
    } else if (idx === userAnswer) {
      btn.classList.add('selected-neutral');
    }

    const letterSpan = document.createElement('span');
    letterSpan.className = 'option-letter';
    letterSpan.textContent = `${OPTION_LETTERS[idx]})`;

    const textSpan = document.createElement('span');
    textSpan.className = 'option-text';
    textSpan.textContent = optionText;

    btn.appendChild(letterSpan);
    btn.appendChild(textSpan);

    btn.addEventListener('click', () => handleOptionSelect(idx));
    dom.optionsList.appendChild(btn);
  });

  // Feedback en Modo Estudio
  if (hasAnsweredInStudy) {
    const isCorrect = userAnswer === current.correctIndex;
    dom.studyFeedback.textContent = isCorrect ? '¡Correcto!' : 'Incorrecto';
    dom.studyFeedback.className = `feedback-banner ${isCorrect ? 'correct' : 'wrong'}`;
  } else {
    dom.studyFeedback.className = 'feedback-banner hidden';
    dom.studyFeedback.textContent = '';
  }

  // Botones de navegación
  if (isStudy) {
    dom.btnPrev.classList.add('hidden');
    dom.btnFinishExam.classList.add('hidden');

    if (hasAnsweredInStudy) {
      dom.btnNext.classList.remove('hidden');
      dom.btnNext.textContent = state.currentIndex === total - 1 ? 'Ver resumen' : 'Siguiente';
    } else {
      dom.btnNext.classList.add('hidden');
    }
  } else {
    // Modo Examen
    dom.btnPrev.classList.toggle('hidden', state.currentIndex === 0);
    const isLast = state.currentIndex === total - 1;
    dom.btnNext.classList.toggle('hidden', isLast);
    dom.btnNext.textContent = 'Siguiente';
    dom.btnFinishExam.classList.toggle('hidden', !isLast);
  }
}

/**
 * Maneja la selección de una opción de respuesta.
 */
function handleOptionSelect(selectedIndex) {
  const current = state.questions[state.currentIndex];

  if (state.mode === 'study') {
    // Si ya se respondió en modo estudio, no permitir cambios
    if (state.userAnswers[state.currentIndex] !== null) {
      return;
    }

    state.userAnswers[state.currentIndex] = selectedIndex;
    if (selectedIndex === current.correctIndex) {
      state.correctCount += 1;
    } else {
      state.wrongCount += 1;
    }
    renderCurrentQuestion();
  } else {
    // Modo Examen: permite seleccionar y cambiar respuesta libremente
    state.userAnswers[state.currentIndex] = selectedIndex;
    renderCurrentQuestion();
  }
}

/**
 * Avanza a la siguiente pregunta o finaliza el modo estudio.
 */
function handleNext() {
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderCurrentQuestion();
  } else if (state.mode === 'study') {
    showStudyResults();
  }
}

/**
 * Retrocede a la pregunta anterior (Modo Examen).
 */
function handlePrev() {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderCurrentQuestion();
  }
}

/**
 * Muestra la pantalla de resumen del Modo Estudio.
 */
function showStudyResults() {
  const total = state.questions.length;
  const percent = Math.round((state.correctCount / total) * 100);

  dom.studyFinalCorrect.textContent = String(state.correctCount);
  dom.studyFinalWrong.textContent = String(state.wrongCount);
  dom.studyFinalPercent.textContent = `${percent}%`;

  showScreen(dom.screenStudyResults);
}

/**
 * Solicita finalizar el examen; si hay preguntas sin responder, pide confirmación.
 */
function requestFinishExam() {
  const unansweredCount = state.userAnswers.filter((ans) => ans === null).length;

  if (unansweredCount > 0) {
    const noun = unansweredCount === 1 ? 'pregunta sin responder' : 'preguntas sin responder';
    openConfirmModal(
      'Finalizar examen',
      `Te faltan ${unansweredCount} ${noun}. ¿Seguro que quieres finalizar el examen ahora?`,
      showExamResults
    );
  } else {
    showExamResults();
  }
}

/**
 * Calcula y muestra los resultados del Modo Examen.
 */
function showExamResults() {
  const total = state.questions.length;
  let hits = 0;

  state.questions.forEach((q, idx) => {
    if (state.userAnswers[idx] === q.correctIndex) {
      hits += 1;
    }
  });

  const percent = Math.round((hits / total) * 100);
  const scoreOverTen = ((hits / total) * 10).toFixed(2);

  dom.examScoreFraction.textContent = `${hits} / ${total}`;
  dom.examScorePercent.textContent = `${percent}%`;
  dom.examScoreTen.textContent = scoreOverTen;

  dom.btnReviewExam.textContent = 'Revisar respuestas';
  dom.examReviewContainer.classList.add('hidden');
  dom.examReviewList.innerHTML = '';

  showScreen(dom.screenExamResults);
}

/**
 * Muestra u oculta la lista detallada de revisión del examen.
 */
function toggleExamReview() {
  const isHidden = dom.examReviewContainer.classList.contains('hidden');

  if (!isHidden) {
    dom.examReviewContainer.classList.add('hidden');
    dom.btnReviewExam.textContent = 'Revisar respuestas';
    return;
  }

  if (dom.examReviewList.childElementCount === 0) {
    state.questions.forEach((q, idx) => {
      const userAns = state.userAnswers[idx];
      const isCorrect = userAns === q.correctIndex;

      const item = document.createElement('article');
      item.className = `review-item ${isCorrect ? 'review-correct' : 'review-wrong'}`;

      const header = document.createElement('div');
      header.className = 'review-item-header';

      const numSpan = document.createElement('span');
      numSpan.textContent = `Pregunta ${idx + 1} de ${state.questions.length}`;

      const badge = document.createElement('span');
      badge.className = `review-badge ${isCorrect ? 'correct' : 'wrong'}`;
      badge.textContent = isCorrect ? 'Acierto' : 'Fallo';

      header.appendChild(numSpan);
      header.appendChild(badge);

      const qTitle = document.createElement('p');
      qTitle.className = 'review-question';
      qTitle.textContent = q.question;

      const userLine = document.createElement('p');
      userLine.className = 'review-answer-line';
      const userText = userAns !== null
        ? `${OPTION_LETTERS[userAns]}) ${q.options[userAns]}`
        : 'Sin responder';
      userLine.innerHTML = `<strong>Tu respuesta:</strong> `;
      userLine.appendChild(document.createTextNode(userText));

      const correctLine = document.createElement('p');
      correctLine.className = 'review-answer-line';
      const correctText = `${OPTION_LETTERS[q.correctIndex]}) ${q.options[q.correctIndex]}`;
      correctLine.innerHTML = `<strong>Respuesta correcta:</strong> `;
      correctLine.appendChild(document.createTextNode(correctText));

      item.appendChild(header);
      item.appendChild(qTitle);
      item.appendChild(userLine);
      item.appendChild(correctLine);
      dom.examReviewList.appendChild(item);
    });
  }

  dom.examReviewContainer.classList.remove('hidden');
  dom.btnReviewExam.textContent = 'Ocultar revisión';
}

/**
 * Abre el modal accesible de confirmación.
 */
function openConfirmModal(title, message, onConfirm) {
  dom.modalTitle.textContent = title;
  dom.modalMessage.textContent = message;
  state.modalConfirmCallback = onConfirm;
  dom.confirmModal.classList.remove('hidden');
  dom.btnModalConfirm.focus();
}

/**
 * Cierra el modal de confirmación.
 */
function closeConfirmModal() {
  dom.confirmModal.classList.add('hidden');
  state.modalConfirmCallback = null;
}

/**
 * Vuelve a la pantalla de inicio.
 */
function goHome() {
  state.mode = null;
  showScreen(dom.screenHome);
}

/**
 * Inicialización y registro de eventos.
 */
function init() {
  dom.totalQuestionsBadge.textContent = String(QUESTIONS_BANK.length);

  dom.btnStartStudy.addEventListener('click', () => startSession('study'));
  dom.btnStartExam.addEventListener('click', () => startSession('exam'));

  dom.btnNext.addEventListener('click', handleNext);
  dom.btnPrev.addEventListener('click', handlePrev);
  dom.btnFinishExam.addEventListener('click', requestFinishExam);

  dom.btnExitTest.addEventListener('click', () => {
    openConfirmModal(
      'Salir del test',
      'Si sales ahora perderás el progreso de la sesión actual. ¿Quieres volver al inicio?',
      goHome
    );
  });

  dom.btnRepeatStudy.addEventListener('click', () => startSession('study'));
  dom.btnStudyHome.addEventListener('click', goHome);

  dom.btnReviewExam.addEventListener('click', toggleExamReview);
  dom.btnRepeatExam.addEventListener('click', () => startSession('exam'));
  dom.btnExamHome.addEventListener('click', goHome);

  dom.btnModalCancel.addEventListener('click', closeConfirmModal);
  dom.btnModalConfirm.addEventListener('click', () => {
    const callback = state.modalConfirmCallback;
    closeConfirmModal();
    if (typeof callback === 'function') {
      callback();
    }
  });

  // Cerrar modal con Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !dom.confirmModal.classList.contains('hidden')) {
      closeConfirmModal();
    }
  });
}

document.addEventListener('DOMContentLoaded', init);

