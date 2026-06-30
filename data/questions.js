window.GameContent = (() => {
  const table = (headers, rows) => ({ headers, rows });

  const levels = [
    {
      id: "intro",
      title: "Introducción a las tablas de verdad",
      theme: "Valores de verdad",
      summary: "Reconoce proposiciones, valores V/F y combinaciones posibles.",
      explanation: `
        <p>Una proposición es una oración que puede ser verdadera o falsa. Las tablas de verdad organizan todos los casos posibles para estudiar una expresión lógica.</p>
        <p>Si hay una proposición, hay 2 filas. Si hay dos proposiciones, hay 4 filas. Si hay tres proposiciones, hay 8 filas.</p>
      `,
      tables: [
        table(["P", "Q"], [["V", "V"], ["V", "F"], ["F", "V"], ["F", "F"]])
      ]
    },
    {
      id: "and",
      title: "Conjunción (∧)",
      theme: "Y lógico",
      summary: "Aprende cuándo una expresión P ∧ Q es verdadera.",
      explanation: `
        <p>La conjunción P ∧ Q se lee “P y Q”. Solo es verdadera cuando ambas proposiciones son verdaderas.</p>
        <p>Si una de las dos falla, el castillo detecta una brecha lógica: el resultado es falso.</p>
      `,
      tables: [
        table(["P", "Q", "P ∧ Q"], [["V", "V", "V"], ["V", "F", "F"], ["F", "V", "F"], ["F", "F", "F"]])
      ]
    },
    {
      id: "or",
      title: "Disyunción (∨)",
      theme: "O lógico inclusivo",
      summary: "Determina cuándo P ∨ Q es verdadera.",
      explanation: `
        <p>La disyunción P ∨ Q se lee “P o Q”. En lógica proposicional suele ser inclusiva: es verdadera si al menos una proposición es verdadera.</p>
        <p>Solo es falsa cuando P y Q son falsas al mismo tiempo.</p>
      `,
      tables: [
        table(["P", "Q", "P ∨ Q"], [["V", "V", "V"], ["V", "F", "V"], ["F", "V", "V"], ["F", "F", "F"]])
      ]
    },
    {
      id: "not",
      title: "Negación (¬)",
      theme: "Invertir valores",
      summary: "Usa ¬ para cambiar verdadero por falso y falso por verdadero.",
      explanation: `
        <p>La negación ¬P se lee “no P”. Invierte el valor de verdad de una proposición.</p>
        <p>Si P es verdadera, ¬P es falsa. Si P es falsa, ¬P es verdadera.</p>
      `,
      tables: [
        table(["P", "¬P"], [["V", "F"], ["F", "V"]])
      ]
    },
    {
      id: "conditional",
      title: "Condicional (→)",
      theme: "Si... entonces",
      summary: "Domina el caso especial donde P → Q es falsa.",
      explanation: `
        <p>El condicional P → Q se lee “si P, entonces Q”. Solo es falso cuando P es verdadera y Q es falsa.</p>
        <p>En todos los demás casos, el condicional se considera verdadero.</p>
      `,
      tables: [
        table(["P", "Q", "P → Q"], [["V", "V", "V"], ["V", "F", "F"], ["F", "V", "V"], ["F", "F", "V"]])
      ]
    },
    {
      id: "biconditional",
      title: "Bicondicional (↔)",
      theme: "Si y solo si",
      summary: "Evalúa cuándo dos proposiciones tienen el mismo valor.",
      explanation: `
        <p>El bicondicional P ↔ Q se lee “P si y solo si Q”. Es verdadero cuando P y Q tienen el mismo valor.</p>
        <p>Es falso cuando una proposición es verdadera y la otra falsa.</p>
      `,
      tables: [
        table(["P", "Q", "P ↔ Q"], [["V", "V", "V"], ["V", "F", "F"], ["F", "V", "F"], ["F", "F", "V"]])
      ]
    },
    {
      id: "combined",
      title: "Expresiones combinadas",
      theme: "Prioridad y paréntesis",
      summary: "Resuelve expresiones con varios conectivos.",
      explanation: `
        <p>En expresiones combinadas conviene resolver primero paréntesis y negaciones. Luego evalúa conjunciones, disyunciones, condicionales y bicondicionales.</p>
        <p>Una tabla puede incluir columnas intermedias para no perder el hilo del razonamiento.</p>
      `,
      tables: [
        table(["P", "Q", "¬P", "¬P ∨ Q"], [["V", "V", "F", "V"], ["V", "F", "F", "F"], ["F", "V", "V", "V"], ["F", "F", "V", "V"]])
      ]
    },
    {
      id: "final",
      title: "Desafío final",
      theme: "Defensa completa",
      summary: "Mezcla todos los conectivos y tipos de ejercicios.",
      explanation: `
        <p>El desafío final combina todos los temas. Usa tablas, columnas intermedias y lectura cuidadosa de conectivos.</p>
        <p>Recuerda: ∧ exige dos verdades, ∨ exige al menos una, → solo falla con V → F, y ↔ pide valores iguales.</p>
      `,
      tables: [
        table(["P", "Q", "P ∧ Q", "P → Q", "P ↔ Q"], [["V", "V", "V", "V", "V"], ["V", "F", "F", "F", "F"], ["F", "V", "F", "V", "F"], ["F", "F", "F", "V", "V"]])
      ]
    }
  ];

  const bank = {
    intro: [
      q("Completar tablas", "¿Cuántas filas tiene una tabla de verdad con 2 proposiciones?", ["2", "4", "6", "8"], "4", "Cada proposición duplica los casos: 2² = 4."),
      tq("Completar valores faltantes", "Completa la fila que falta en la tabla clásica de P y Q.", ["P=F,Q=V", "P=V,Q=V", "P=F,Q=F", "P=V,Q=F"], "P=F,Q=V", "El orden clásico enumera VV, VF, FV, FF.", ["P", "Q"], [["V", "V"], ["V", "F"], ["?", "?"], ["F", "F"]]),
      q("Resolver expresiones", "Si P es verdadera, ¿cuál es el valor de P?", ["V", "F"], "V", "Una proposición conserva el valor asignado."),
      q("Encontrar errores", "¿Cuál fila está repetida en una tabla completa de P y Q: VV, VF, FV, VF?", ["VF", "VV", "FV", "FF"], "VF", "VF aparece dos veces y falta FF."),
      q("Completar tablas", "¿Cuántas filas tiene una tabla de verdad con 3 proposiciones?", ["4", "6", "8", "9"], "8", "Con tres proposiciones hay 2³ = 8 combinaciones."),
      q("Elegir el conectivo correcto", "¿Qué símbolo representa una proposición simple en los ejemplos?", ["P", "∧", "→", "↔"], "P", "P, Q y R suelen representar proposiciones."),
      q("Completar valores faltantes", "Si una proposición solo puede ser verdadera o falsa, ¿cuántos valores posibles tiene?", ["1", "2", "3", "4"], "2", "En lógica clásica usamos V y F."),
      q("Encontrar errores", "¿Cuál NO es un valor de verdad clásico?", ["V", "F", "Tal vez", "Verdadero"], "Tal vez", "Las tablas de verdad clásicas usan solo verdadero y falso."),
      q("Resolver expresiones", "La oración “La puerta está abierta” puede ser V o F. Entonces es:", ["Una proposición", "Un conectivo", "Una tabla", "Un porcentaje"], "Una proposición", "Puede evaluarse como verdadera o falsa."),
      q("Completar tablas", "Una tabla con una sola proposición P tiene las filas:", ["V y F", "V, V, F, F", "V solamente", "F solamente"], "V y F", "Una proposición produce dos casos."),
      q("Construir expresiones", "Escribe una proposición simple usando la letra P.", [], "P", "P es una proposición simple válida.", ["P"]),
      q("Elegir el conectivo correcto", "¿Qué par de letras se usa normalmente para dos proposiciones?", ["P y Q", "V y F", "∧ y ∨", "1 y 2"], "P y Q", "P y Q representan proposiciones; V y F son valores.")
    ],
    and: [
      q("Resolver expresiones", "Si P=V y Q=V, ¿cuánto vale P ∧ Q?", ["V", "F"], "V", "La conjunción solo es verdadera cuando ambas partes son verdaderas."),
      q("Resolver expresiones", "Si P=V y Q=F, ¿cuánto vale P ∧ Q?", ["V", "F"], "F", "Una sola parte falsa hace falsa la conjunción."),
      q("Resolver expresiones", "Si P=F y Q=V, ¿cuánto vale P ∧ Q?", ["V", "F"], "F", "P es falsa, por eso P ∧ Q es falsa."),
      tq("Completar tablas", "Completa la casilla faltante de la tabla de P ∧ Q.", ["V", "F"], "F", "Dos falsedades no producen una conjunción verdadera.", ["P", "Q", "P ∧ Q"], [["V", "V", "V"], ["V", "F", "F"], ["F", "V", "F"], ["F", "F", "?"]]),
      q("Elegir el conectivo correcto", "¿Qué conectivo expresa “P y Q”?", ["∧", "∨", "¬", "→"], "∧", "La palabra “y” corresponde a la conjunción."),
      q("Encontrar errores", "En P ∧ Q, ¿qué fila está mal si dice P=V,Q=F, resultado=V?", ["El resultado", "P", "Q", "Nada"], "El resultado", "V ∧ F debe dar F."),
      q("Completar valores faltantes", "Para que P ∧ Q sea V y P=V, Q debe ser:", ["V", "F"], "V", "Ambas proposiciones deben ser verdaderas."),
      q("Completar valores faltantes", "Para que P ∧ Q sea V, P y Q deben ser:", ["Ambas V", "Ambas F", "Una V", "Diferentes"], "Ambas V", "La conjunción es exigente: pide dos verdades."),
      q("Construir expresiones", "Construye “P y Q” con símbolos.", [], "P∧Q", "La forma simbólica es P ∧ Q.", ["P∧Q", "P ∧ Q"]),
      q("Resolver expresiones", "Si “Hay llave” es V y “La puerta abre” es V, la conjunción es:", ["V", "F"], "V", "Ambas condiciones se cumplen."),
      q("Encontrar errores", "¿Cuál afirmación es correcta sobre ∧?", ["Solo da V con V y V", "Da V si una parte es V", "Siempre da F", "Invierte P"], "Solo da V con V y V", "La conjunción requiere que todo sea verdadero."),
      q("Completar tablas", "La columna de P ∧ Q en orden VV, VF, FV, FF es:", ["V, F, F, F", "V, V, V, F", "F, V, V, V", "F, F, F, V"], "V, F, F, F", "Solo la primera fila resulta verdadera.")
    ],
    or: [
      q("Resolver expresiones", "Si P=V y Q=F, ¿cuánto vale P ∨ Q?", ["V", "F"], "V", "Con una parte verdadera basta."),
      q("Resolver expresiones", "Si P=F y Q=F, ¿cuánto vale P ∨ Q?", ["V", "F"], "F", "La disyunción solo falla cuando ambas partes son falsas."),
      q("Resolver expresiones", "Si P=V y Q=V, ¿cuánto vale P ∨ Q?", ["V", "F"], "V", "Al menos una parte es verdadera; de hecho ambas lo son."),
      tq("Completar tablas", "Completa la casilla faltante de la tabla de P ∨ Q.", ["V", "F"], "V", "Con P=F y Q=V, al menos una proposición es verdadera.", ["P", "Q", "P ∨ Q"], [["V", "V", "V"], ["V", "F", "V"], ["F", "V", "?"], ["F", "F", "F"]]),
      q("Elegir el conectivo correcto", "¿Qué conectivo expresa “P o Q” en lógica inclusiva?", ["∨", "∧", "¬", "↔"], "∨", "La disyunción se representa con ∨."),
      q("Completar valores faltantes", "Para que P ∨ Q sea F, P y Q deben ser:", ["Ambas F", "Ambas V", "Diferentes", "P siempre V"], "Ambas F", "Si aparece una verdad, la disyunción ya es verdadera."),
      q("Encontrar errores", "¿Qué fila está mal si dice P=F,Q=V, P∨Q=F?", ["El resultado", "P", "Q", "Nada"], "El resultado", "F ∨ V debe ser V."),
      q("Construir expresiones", "Construye “P o Q” con símbolos.", [], "P∨Q", "La forma simbólica es P ∨ Q.", ["P∨Q", "P ∨ Q"]),
      q("Resolver expresiones", "“Tengo escudo”=F, “Tengo casco”=V. ¿Escudo ∨ casco?", ["V", "F"], "V", "Una defensa disponible basta para que el enunciado con ∨ sea verdadero."),
      q("Encontrar errores", "¿Cuál afirmación sobre ∨ es correcta?", ["Solo es F con F y F", "Solo es V con V y V", "Siempre invierte", "Nunca usa Q"], "Solo es F con F y F", "La disyunción inclusiva acepta una o dos verdades."),
      q("Completar valores faltantes", "Si P ∨ Q es F y P=F, Q debe ser:", ["F", "V"], "F", "Con Q=V el resultado sería V."),
      q("Elegir el conectivo correcto", "¿Qué expresión significa “al menos una de las dos proposiciones”?", ["P ∨ Q", "P ∧ Q", "¬P", "P ↔ Q"], "P ∨ Q", "Esa es la lectura de la disyunción inclusiva.")
    ],
    not: [
      q("Resolver expresiones", "Si P=V, ¿cuánto vale ¬P?", ["V", "F"], "F", "La negación invierte el valor."),
      q("Resolver expresiones", "Si P=F, ¿cuánto vale ¬P?", ["V", "F"], "V", "Negar falso produce verdadero."),
      tq("Completar tablas", "Completa la casilla faltante de la tabla de ¬P.", ["V", "F"], "V", "Si P es falsa, ¬P es verdadera.", ["P", "¬P"], [["V", "F"], ["F", "?"]]),
      q("Elegir el conectivo correcto", "¿Qué símbolo representa “no P”?", ["¬P", "P∧Q", "P∨Q", "P→Q"], "¬P", "¬ es el símbolo de negación."),
      q("Encontrar errores", "¿Qué está mal en la fila P=F, ¬P=F?", ["¬P", "P", "Nada", "La letra"], "¬P", "Si P es falsa, su negación es verdadera."),
      q("Resolver expresiones", "Si “La antorcha está encendida” es F, entonces “no está encendida” es:", ["V", "F"], "V", "La negación afirma lo contrario."),
      q("Completar valores faltantes", "Si ¬P=F, entonces P es:", ["V", "F"], "V", "Solo al negar una verdad se obtiene falso."),
      q("Construir expresiones", "Construye “no P” con símbolos.", [], "¬P", "La forma simbólica es ¬P.", ["¬P", "!P", "no P"]),
      q("Resolver expresiones", "¿Cuánto vale ¬¬P cuando P=V?", ["V", "F"], "V", "Dos negaciones devuelven el valor original."),
      q("Resolver expresiones", "¿Cuánto vale ¬¬P cuando P=F?", ["V", "F"], "F", "Negar dos veces conserva el valor inicial."),
      q("Encontrar errores", "¿Cuál afirmación es correcta?", ["¬ cambia V por F", "¬ exige dos proposiciones", "¬ significa y", "¬ siempre da V"], "¬ cambia V por F", "La negación invierte valores."),
      q("Completar valores faltantes", "Si ¬P=V, entonces P es:", ["F", "V"], "F", "La negación de falso es verdadero.")
    ],
    conditional: [
      q("Resolver expresiones", "Si P=V y Q=F, ¿cuánto vale P → Q?", ["V", "F"], "F", "Es el único caso falso del condicional."),
      q("Resolver expresiones", "Si P=V y Q=V, ¿cuánto vale P → Q?", ["V", "F"], "V", "La promesa se cumple: si P, entonces Q."),
      q("Resolver expresiones", "Si P=F y Q=V, ¿cuánto vale P → Q?", ["V", "F"], "V", "Con antecedente falso, el condicional es verdadero en lógica clásica."),
      q("Resolver expresiones", "Si P=F y Q=F, ¿cuánto vale P → Q?", ["V", "F"], "V", "Solo V → F es falso."),
      tq("Completar tablas", "Completa la casilla faltante de la tabla de P → Q.", ["V", "F"], "F", "El condicional solo es falso cuando P=V y Q=F.", ["P", "Q", "P → Q"], [["V", "V", "V"], ["V", "F", "?"], ["F", "V", "V"], ["F", "F", "V"]]),
      q("Elegir el conectivo correcto", "¿Qué símbolo expresa “si P, entonces Q”?", ["→", "↔", "∧", "¬"], "→", "El condicional usa la flecha."),
      q("Encontrar errores", "¿Qué está mal en P=V,Q=F, P→Q=V?", ["El resultado", "P", "Q", "Nada"], "El resultado", "V → F debe ser F."),
      q("Completar valores faltantes", "Para que P → Q sea F, P debe ser V y Q debe ser:", ["F", "V"], "F", "El condicional falla cuando se promete Q y Q no ocurre."),
      q("Construir expresiones", "Construye “si P, entonces Q” con símbolos.", [], "P→Q", "La forma simbólica es P → Q.", ["P→Q", "P → Q"]),
      q("Resolver expresiones", "Si “Hay alarma”=V y “Se cierra la puerta”=F, ¿alarma → puerta?", ["V", "F"], "F", "El antecedente ocurrió y el consecuente no."),
      q("Encontrar errores", "¿Cuál afirmación es correcta sobre →?", ["Solo falla con V → F", "Solo vale V con V → V", "Es igual a ∧", "Invierte Q"], "Solo falla con V → F", "Ese es el punto clave del condicional."),
      q("Completar valores faltantes", "Si P=F, entonces P → Q vale:", ["Siempre V", "Siempre F", "Depende solo de P∧Q", "No se puede evaluar"], "Siempre V", "Con antecedente falso, el condicional clásico es verdadero.")
    ],
    biconditional: [
      q("Resolver expresiones", "Si P=V y Q=V, ¿cuánto vale P ↔ Q?", ["V", "F"], "V", "Tienen el mismo valor."),
      q("Resolver expresiones", "Si P=V y Q=F, ¿cuánto vale P ↔ Q?", ["V", "F"], "F", "Los valores son diferentes."),
      q("Resolver expresiones", "Si P=F y Q=F, ¿cuánto vale P ↔ Q?", ["V", "F"], "V", "Ambas proposiciones comparten valor falso."),
      tq("Completar tablas", "Completa la casilla faltante de la tabla de P ↔ Q.", ["V", "F"], "V", "El bicondicional es verdadero cuando los valores coinciden.", ["P", "Q", "P ↔ Q"], [["V", "V", "V"], ["V", "F", "F"], ["F", "V", "F"], ["F", "F", "?"]]),
      q("Elegir el conectivo correcto", "¿Qué símbolo expresa “si y solo si”?", ["↔", "→", "∨", "∧"], "↔", "El bicondicional usa doble flecha."),
      q("Completar valores faltantes", "Para que P ↔ Q sea V, P y Q deben ser:", ["Iguales", "Diferentes", "Ambas necesariamente V", "P siempre F"], "Iguales", "Pueden ser ambas V o ambas F."),
      q("Encontrar errores", "¿Qué está mal en P=F,Q=F, P↔Q=F?", ["El resultado", "P", "Q", "Nada"], "El resultado", "F ↔ F es V porque coinciden."),
      q("Construir expresiones", "Construye “P si y solo si Q” con símbolos.", [], "P↔Q", "La forma simbólica es P ↔ Q.", ["P↔Q", "P ↔ Q"]),
      q("Resolver expresiones", "“Puente sube”=F y “Cadena baja”=V. ¿P ↔ Q?", ["V", "F"], "F", "Los valores no coinciden."),
      q("Encontrar errores", "¿Cuál afirmación sobre ↔ es correcta?", ["Es V cuando los valores coinciden", "Es F cuando ambos son F", "Solo usa P", "Equivale a ¬P"], "Es V cuando los valores coinciden", "Ese es el criterio del bicondicional."),
      q("Completar valores faltantes", "Si P ↔ Q es F y P=V, Q debe ser:", ["F", "V"], "F", "Para que sea falso, los valores deben diferir."),
      q("Completar valores faltantes", "Si P ↔ Q es V y P=F, Q debe ser:", ["F", "V"], "F", "Deben tener el mismo valor.")
    ],
    combined: [
      q("Resolver expresiones", "Si P=V y Q=F, ¿cuánto vale ¬P ∨ Q?", ["V", "F"], "F", "¬P es F y Q es F; F ∨ F da F."),
      q("Resolver expresiones", "Si P=F y Q=V, ¿cuánto vale ¬P ∧ Q?", ["V", "F"], "V", "¬P es V y Q es V; V ∧ V da V."),
      q("Resolver expresiones", "Si P=V y Q=F, ¿cuánto vale P ∧ ¬Q?", ["V", "F"], "V", "¬Q es V, entonces V ∧ V da V."),
      q("Resolver expresiones", "Si P=F y Q=F, ¿cuánto vale P ∨ ¬Q?", ["V", "F"], "V", "¬Q es V, así que la disyunción es verdadera."),
      q("Completar valores faltantes", "Si P=V,Q=V, la columna ¬P en (¬P ∨ Q) vale:", ["F", "V"], "F", "La negación de P invierte V a F."),
      q("Encontrar errores", "En P=V,Q=F, alguien calcula ¬Q=F. ¿Qué está mal?", ["¬Q", "P", "Q", "Nada"], "¬Q", "Si Q es F, entonces ¬Q es V."),
      q("Elegir el conectivo correcto", "Para representar “no P y Q” se usa:", ["¬P ∧ Q", "P ∨ Q", "P → Q", "P ↔ ¬Q"], "¬P ∧ Q", "Primero negamos P y luego unimos con Q mediante ∧."),
      q("Construir expresiones", "Construye “no P o Q” con símbolos.", [], "¬P∨Q", "La forma simbólica es ¬P ∨ Q.", ["¬P∨Q", "¬P ∨ Q", "!P∨Q", "!P ∨ Q"]),
      q("Resolver expresiones", "Si P=V,Q=F, ¿cuánto vale (P ∨ Q) ∧ ¬Q?", ["V", "F"], "V", "P∨Q es V y ¬Q es V; la conjunción da V."),
      q("Resolver expresiones", "Si P=F,Q=V, ¿cuánto vale (P ∧ Q) ∨ ¬P?", ["V", "F"], "V", "P∧Q es F, pero ¬P es V; la disyunción da V."),
      q("Encontrar errores", "¿Qué paso conviene resolver primero en ¬(P ∧ Q)?", ["P ∧ Q", "P → Q", "P ↔ Q", "Ninguno"], "P ∧ Q", "El paréntesis va antes de la negación externa."),
      tq("Completar tablas", "Completa la casilla final de la tabla para ¬(P ∨ Q).", ["V", "F"], "V", "P∨Q es F; al negarlo queda V.", ["P", "Q", "P ∨ Q", "¬(P ∨ Q)"], [["V", "V", "V", "F"], ["V", "F", "V", "F"], ["F", "V", "V", "F"], ["F", "F", "F", "?"]])
    ],
    final: [
      q("Resolver expresiones", "Si P=V,Q=F, ¿cuánto vale (P → Q) ↔ ¬P?", ["V", "F"], "V", "P→Q es F y ¬P es F; F↔F da V."),
      q("Resolver expresiones", "Si P=F,Q=V, ¿cuánto vale (P ∨ Q) → Q?", ["V", "F"], "V", "P∨Q es V y Q es V; V→V da V."),
      q("Resolver expresiones", "Si P=V,Q=V, ¿cuánto vale ¬(P ↔ Q)?", ["V", "F"], "F", "P↔Q es V; al negarlo queda F."),
      q("Resolver expresiones", "Si P=F,Q=F, ¿cuánto vale (¬P ∧ ¬Q) → P?", ["V", "F"], "F", "¬P∧¬Q es V y P es F; V→F da F."),
      q("Completar valores faltantes", "Para que (P ∧ Q) sea V, ¿qué debe ocurrir?", ["P=V y Q=V", "P=F y Q=F", "Solo P=V", "Solo Q=V"], "P=V y Q=V", "La conjunción exige ambas verdades."),
      q("Elegir el conectivo correcto", "¿Qué conectivo hace verdadera la expresión cuando P y Q coinciden?", ["↔", "∨", "∧", "¬"], "↔", "El bicondicional comprueba equivalencia de valores."),
      q("Encontrar errores", "En P=F,Q=V, alguien dice P→Q=F. ¿Qué está mal?", ["El resultado", "P", "Q", "Nada"], "El resultado", "F→V es V en lógica clásica."),
      q("Construir expresiones", "Construye “si no P, entonces Q” con símbolos.", [], "¬P→Q", "La forma simbólica es ¬P → Q.", ["¬P→Q", "¬P → Q", "!P→Q", "!P → Q"]),
      q("Resolver expresiones", "Si P=V,Q=F, ¿cuánto vale (P ∧ ¬Q) ↔ P?", ["V", "F"], "V", "P∧¬Q es V y P es V; coinciden."),
      q("Resolver expresiones", "Si P=F,Q=V, ¿cuánto vale ¬P ∧ (P ∨ Q)?", ["V", "F"], "V", "¬P es V y P∨Q también es V."),
      tq("Completar tablas", "Completa la casilla faltante en esta tabla del desafío.", ["V", "F"], "F", "P↔Q es verdadero con valores iguales; V y F no coinciden.", ["P", "Q", "P ↔ Q", "¬(P ↔ Q)"], [["V", "V", "V", "F"], ["V", "F", "F", "?"], ["F", "V", "F", "V"], ["F", "F", "V", "F"]]),
      q("Encontrar errores", "¿Cuál expresión es falsa con P=V,Q=F?", ["P → Q", "P ∨ Q", "P ∧ ¬Q", "¬Q"], "P → Q", "V→F es el único caso falso del condicional."),
      q("Resolver expresiones", "Si P=F,Q=F, ¿cuánto vale (P ↔ Q) ∧ ¬P?", ["V", "F"], "V", "P↔Q es V y ¬P es V."),
      q("Elegir el conectivo correcto", "¿Qué conectivo corresponde a “y” dentro de una expresión combinada?", ["∧", "∨", "→", "↔"], "∧", "La conjunción representa “y”.")
    ]
  };

  function q(type, prompt, options, answer, feedback, accepted, visualTable, inputMode) {
    return {
      id: `${type}-${prompt}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 54),
      type,
      prompt,
      options,
      answer,
      accepted: accepted || [answer],
      feedback,
      visualTable,
      inputMode
    };
  }

  function tq(type, prompt, options, answer, feedback, headers, rows) {
    const canWriteInTable = ["V", "F"].includes(answer);
    return q(type, prompt, canWriteInTable ? [] : options, answer, feedback, undefined, { headers, rows }, canWriteInTable ? "table" : undefined);
  }

  const formulaSets = {
    not: [
      "¬p", "¬q", "¬r", "¬s", "¬t", "¬(¬p)", "¬(¬q)", "¬(¬r)",
      "¬(p ∧ q)", "¬(p ∨ q)", "¬(p → q)", "¬(p ↔ q)",
      "¬(q ∧ r)", "¬(q ∨ r)", "¬(q → r)", "¬(q ↔ r)",
      "¬(p ∧ r)", "¬(p ∨ r)", "¬(p → r)", "¬(p ↔ r)",
      "¬((p ∧ q) ∨ r)", "¬((p ∨ q) ∧ r)", "¬((p → q) ∧ r)",
      "¬((p ↔ q) ∨ r)", "¬(p ∧ q ∧ r)", "¬(p ∨ q ∨ r)",
      "¬((p ∧ r) → q)", "¬((p ∨ r) ↔ q)", "¬((p → r) ∨ q)",
      "¬((p ↔ r) ∧ q)"
    ],
    and: [
      "p ∧ q", "p ∧ r", "q ∧ r", "p ∧ s", "q ∧ s", "r ∧ s",
      "p ∧ ¬q", "¬p ∧ q", "¬p ∧ ¬q", "(p ∧ q) ∧ r",
      "p ∧ (q ∧ r)", "(p ∨ q) ∧ r", "p ∧ (q ∨ r)",
      "(p → q) ∧ r", "p ∧ (q → r)", "(p ↔ q) ∧ r",
      "p ∧ (q ↔ r)", "(¬p ∨ q) ∧ r", "(p ∨ r) ∧ q",
      "(p ∧ r) ∧ q", "(p ∧ q) ∧ (r ∧ s)", "p ∧ q ∧ r",
      "p ∧ q ∧ r ∧ s", "(p → q) ∧ (q → r)",
      "(p ↔ q) ∧ (q ↔ r)", "(¬p ∧ q) ∧ r",
      "(p ∧ ¬q) ∧ ¬r", "(p ∧ r) ∧ ¬s",
      "(p ∨ q) ∧ (r ∨ s)", "(p ∧ q) ∧ (¬r ∨ s)"
    ],
    or: [
      "p ∨ q", "p ∨ r", "q ∨ r", "p ∨ s", "q ∨ s", "r ∨ s",
      "p ∨ ¬q", "¬p ∨ q", "¬p ∨ ¬q", "(p ∨ q) ∨ r",
      "p ∨ (q ∨ r)", "(p ∧ q) ∨ r", "p ∨ (q ∧ r)",
      "(p → q) ∨ r", "p ∨ (q → r)", "(p ↔ q) ∨ r",
      "p ∨ (q ↔ r)", "(¬p ∧ q) ∨ r", "(p ∧ r) ∨ q",
      "(p ∨ r) ∨ q", "p ∨ q ∨ r", "p ∨ q ∨ r ∨ s",
      "(p → q) ∨ (q → r)", "(p ↔ q) ∨ (q ↔ r)",
      "(¬p ∨ q) ∨ r", "(p ∨ ¬q) ∨ ¬r",
      "(p ∧ q) ∨ (r ∧ s)", "(p ∨ q) ∨ (r ∨ s)",
      "(p ∨ r) ∨ ¬s", "(¬p ∨ ¬q) ∨ r"
    ],
    conditional: [
      "p → q", "q → p", "p → r", "r → p", "q → r", "r → q",
      "p → s", "s → p", "q → s", "s → q", "(p ∧ q) → r",
      "(p ∨ q) → r", "p → (q ∧ r)", "p → (q ∨ r)",
      "(p → q) → r", "p → (q → r)", "(p ↔ q) → r",
      "p → (q ↔ r)", "(¬p ∨ q) → r", "(¬p ∧ q) → r",
      "(p ∧ r) → q", "(q ∧ r) → p", "(p ∨ r) → q",
      "(q ∨ r) → p", "(p → q) → (q → r)",
      "(p → r) → (r → q)", "(p ∧ q ∧ r) → s",
      "(p ∨ q ∨ r) → s", "¬p → q", "p → ¬q"
    ],
    biconditional: [
      "p ↔ q", "p ↔ r", "q ↔ r", "p ↔ s", "q ↔ s", "r ↔ s",
      "p ↔ ¬q", "¬p ↔ q", "¬p ↔ ¬q", "(p ∧ q) ↔ r",
      "(p ∨ q) ↔ r", "p ↔ (q ∧ r)", "p ↔ (q ∨ r)",
      "(p → q) ↔ r", "p ↔ (q → r)", "(p ↔ q) ↔ r",
      "p ↔ (q ↔ r)", "(¬p ∨ q) ↔ r", "(¬p ∧ q) ↔ r",
      "(p ∧ r) ↔ q", "(q ∧ r) ↔ p", "(p ∨ r) ↔ q",
      "(q ∨ r) ↔ p", "(p ↔ q) ↔ (q ↔ r)",
      "(p → q) ↔ (q → r)", "(p ∧ q ∧ r) ↔ s",
      "(p ∨ q ∨ r) ↔ s", "p ↔ ¬r", "¬p ↔ r", "¬p ↔ ¬r"
    ],
    medium: [
      "(p ∧ q) ∨ r", "(p ∨ q) ∧ r", "(p ∧ r) ∨ q",
      "(q ∧ r) ∨ p", "(p → q) ∧ r", "(p → r) ∨ q",
      "(p ↔ q) ∧ r", "(p ↔ r) ∨ q", "(p ∨ q) → r",
      "(p ∧ q) → r", "p → (q ∧ r)", "p → (q ∨ r)",
      "¬(p ∨ q) ∧ r", "¬(p ∧ q) ∨ r", "(¬p ∧ q) → r",
      "(¬p ∨ q) ↔ r", "(p ∧ q) ↔ r", "(p ∨ r) → q",
      "(q ∨ r) → p", "(p ∧ r) ↔ q", "(q ∧ r) ↔ p",
      "(p ∨ q) ↔ r", "(p → q) ∨ r", "(p ↔ q) → r",
      "(p → q) ↔ r", "(p ∧ ¬q) ∨ r", "(¬p ∨ q) ∧ r",
      "(p ∧ q) ∨ ¬r", "(¬p ∧ ¬q) ∨ r", "(p ∨ ¬q) → r"
    ],
    hard: [
      "((p ∧ q) → r)", "((p ∨ q) ↔ r)", "(p → (q → r))",
      "((p → q) ∧ (q → r))", "((p ↔ q) → r)",
      "¬((p ∧ q) ∨ r)", "¬((p ∨ q) ∧ r)", "((¬p ∨ q) ∧ r)",
      "((p ∧ ¬q) → r)", "((p ∨ r) ↔ (q ∧ r))",
      "((p → q) ∨ (q → r))", "((p ↔ q) ∧ (q ↔ r))",
      "((p ∧ q) ↔ (q ∨ r))", "((p ∨ q) → (q ∧ r))",
      "((p ∧ r) ↔ (¬q ∨ p))", "((¬p ∧ q) → (r ∨ p))",
      "((p ∨ ¬q) ↔ (r ∧ p))", "((p ∧ q) ∨ (¬r → p))",
      "((p → r) ∧ (q ↔ r))", "((p ↔ q) → (r ∨ p))",
      "((p ∧ q) → (r ↔ p))", "((p ∨ r) ∧ (q → p))",
      "((¬p ∨ q) ↔ (r → p))", "((p ∧ r) → (q ↔ p))",
      "((p ↔ r) ∨ (¬q ∧ p))", "((p → q) ↔ (¬r ∨ p))",
      "((¬p → q) ∧ (r ↔ q))", "((p ∨ q) ↔ (¬r → p))",
      "((p ∧ ¬r) → (q ∨ p))",
      "(((p → q) ∧ (q → r)) → (p → r))"
    ]
  };

  addFormulaQuestions();

  function addFormulaQuestions() {
    addSet("not", formulaSets.not, "Negación");
    addSet("and", formulaSets.and, "Conjunción");
    addSet("or", formulaSets.or, "Disyunción");
    addSet("conditional", formulaSets.conditional, "Implicación");
    addSet("biconditional", formulaSets.biconditional, "Doble implicación");
    addSet("combined", formulaSets.medium, "Combinado medio");
    addSet("final", formulaSets.hard, "Combinado difícil");
  }

  function addSet(levelId, formulas, label) {
    formulas.forEach((formula, index) => {
      const values = makeValuation(formula, index);
      const answer = evalFormula(formula, values) ? "V" : "F";
      const assignments = Object.entries(values)
        .map(([name, value]) => `${name.toUpperCase()}=${value ? "V" : "F"}`)
        .join(", ");

      bank[levelId].push(q(
        "Resolver expresiones",
        `${label}: si ${assignments}, ¿cuál es el valor de ${formula}?`,
        ["V", "F"],
        answer,
        `Sustituye los valores en ${formula}. El resultado final es ${answer}.`
      ));
    });
  }

  function makeValuation(formula, seed) {
    const names = [...new Set(formula.match(/[pqrst]/g) || [])].sort();
    return Object.fromEntries(names.map((name, index) => [name, ((seed + index * 2) % 3) !== 1]));
  }

  function evalFormula(formula, values) {
    const tokens = formula.replace(/\s+/g, "").split("");
    let position = 0;

    function peek() {
      return tokens[position];
    }

    function take(expected) {
      if (peek() === expected) {
        position += 1;
        return true;
      }
      return false;
    }

    function parseBiconditional() {
      let left = parseConditional();
      while (take("↔")) {
        const right = parseConditional();
        left = left === right;
      }
      return left;
    }

    function parseConditional() {
      const left = parseOr();
      if (take("→")) {
        const right = parseConditional();
        return !left || right;
      }
      return left;
    }

    function parseOr() {
      let left = parseAnd();
      while (take("∨")) {
        left = left || parseAnd();
      }
      return left;
    }

    function parseAnd() {
      let left = parseNot();
      while (take("∧")) {
        left = left && parseNot();
      }
      return left;
    }

    function parseNot() {
      if (take("¬")) return !parseNot();
      return parsePrimary();
    }

    function parsePrimary() {
      if (take("(")) {
        const value = parseBiconditional();
        take(")");
        return value;
      }

      const variable = peek();
      position += 1;
      return Boolean(values[variable]);
    }

    return parseBiconditional();
  }

  return { levels, bank };
})();
