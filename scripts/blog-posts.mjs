// Blog articles, in English and Spanish. Edit here, then run `node scripts/build-site.mjs`.
//
// Fields:
//   slug     file name, the same in both languages (blog/<slug>.html and es/blog/<slug>.html)
//   date     publication date shown on the article, YYYY-MM-DD
//   service  slug of the related service page (scripts/site-data.mjs)
//   image    portfolio photo reference used as the cover (scripts/photos.json)
//   en / es  title, description (meta description and card summary), body
//
// Body format, one block per paragraph, separated by blank lines:
//   ## Heading                   section heading (also listed in "In this article")
//   - item                       bulleted list (every line of the block starts with "- ")
//   1. item                      numbered list
//   {{photo P10}}                a portfolio photo with its caption
//   **bold**                     bold text
//   [text](estimate)             link to the estimator on the home page
//   [text](service:pool-decks)   link to a service page
//   [text](portfolio:pool-decks) link to a portfolio category
//   [text](blog:some-slug)       link to another post

export const blogPosts = [
  {
    slug: "paver-patio-cost-horry-county",
    date: "2026-12-03",
    service: "paver-patios",
    image: "P05",
    en: {
      title: "How Much Does a Paver Patio Cost in Horry County? A Planning Guide for 2027",
      description: "Planning a paver patio in Myrtle Beach, Conway, or elsewhere in Horry County? See a per-square-foot planning range and the site details that move the price.",
      body: `
If you are pricing a paver patio in Horry County for 2027, the first number most people want is a price per square foot. It is a useful starting point, but the final cost of a patio depends on much more than its size. This guide walks through a realistic planning range and the details that push a project up or down, so you can set a budget before the first site visit.

## A planning range to start from

The [estimator on our home page](estimate) uses a planning range of about **$15 to $30 per square foot** for paver patios, based on 2026 installed prices published for the Myrtle Beach area and the South Carolina coast. It is a market reference for early budgeting, not a Pavers' Crete LLC price or a quote.

Here is how that range works out for a few common sizes:

- A 12 × 12 ft sitting area (144 sq ft): roughly $2,200 to $4,300
- A 20 × 15 ft patio for dining and a grill (300 sq ft): roughly $4,500 to $9,000
- A 30 × 20 ft entertaining patio (600 sq ft): roughly $9,000 to $18,000

The spread is wide on purpose. Two patios with the same footprint can land at opposite ends of it.

## What moves the price

**What is there now.** Removing an old concrete slab, a wood deck, or a failed paver area adds demolition and hauling, typically about $2 to $6 per square foot for a concrete slab. Grass and topsoil also have to come out before the base goes in.

**Access.** A crew that can reach the backyard with equipment works faster than one that has to move base material by wheelbarrow through a narrow side gate or around a pool enclosure.

**Grade and water.** A flat, well-drained yard is the simplest case. If the patio needs to be built up, step down a slope, or carry rainwater away from the house, expect more base material, more labor, and sometimes a short retaining wall or steps.

**Shape and pattern.** Straight edges and a simple pattern need fewer cuts. Curves, circles, herringbone, borders, and inlays take more cutting and more time, and they produce more waste.

**The paver itself.** Standard concrete pavers sit at one end of the range. Larger formats, premium finishes, [porcelain](service:porcelain-pavers), and [natural stone](service:natural-stone) usually cost more to buy and to install: the estimator uses about $22 to $35 per square foot for porcelain and $18 to $30 for travertine.

**Add-ons.** Seat walls, columns, steps, a [fire pit or grill island](service:fire-pits-outdoor-kitchens), and [built-in lighting](service:outdoor-lighting) are priced on top of the paved area. A wood-burning fire pit typically adds $1,500 to $4,000, and low-voltage lights about $150 to $300 each.

{{photo P10}}

## Costs people forget to plan for

A few items are easy to miss on a first budget:

- Permits or HOA approval, if your city or community requires them
- Moving irrigation lines and sprinkler heads that sit inside the patio footprint
- Gutter downspouts that drain where the patio will go
- Sod or planting repairs around the new edges
- Minimum charges on small projects

Ask which of these are included when you compare estimates. A lower number sometimes leaves one of them out.

## Why the base matters for the price

Most of the work in a paver patio is below the surface. The area is excavated, a compacted aggregate base is built up in layers, a bedding layer goes on top, and edge restraints hold the pavers in place. Much of Horry County sits on sandy coastal soil, and many neighborhoods also have a high water table or low spots that hold water after a storm. A thin base is one of the easiest places to cut cost, and one of the most common reasons patios settle later.

## How to get a number you can rely on

1. Measure the rough length and width you have in mind and run them through the [estimator](estimate) to see a planning range.
2. Take a few photos of the area, including the side gate or the route into the backyard.
3. Note anything that has to come out first, such as old concrete or a deck.
4. Call, text, or WhatsApp the team with your city or ZIP code. They can confirm availability in your area and review the site before giving you a price.

Want to see finished work first? Browse the [paver patio and walkway photos](portfolio:paver-patios) in the portfolio.
`,
    },
    es: {
      title: "¿Cuánto cuesta un patio de adoquines en el condado de Horry? Guía para planear su presupuesto en 2027",
      description: "¿Planea un patio de adoquines en Myrtle Beach, Conway u otra parte del condado de Horry? Vea un rango por pie cuadrado y los detalles del terreno que cambian el precio.",
      body: `
Cuando alguien cotiza un patio de adoquines en el condado de Horry para 2027, lo primero que quiere saber es el precio por pie cuadrado. Es un buen punto de partida, pero el costo final de un patio depende de mucho más que su tamaño. Esta guía explica un rango realista para planear y los detalles que suben o bajan el precio, para que pueda fijar un presupuesto antes de la primera visita.

## Un rango para empezar a planear

La [calculadora de nuestra página principal](estimate) usa un rango de aproximadamente **$15 a $30 por pie cuadrado** para patios de adoquín, basado en precios instalados de 2026 publicados para el área de Myrtle Beach y la costa de Carolina del Sur. Es una referencia del mercado para un presupuesto inicial, no un precio de Pavers' Crete LLC ni una cotización.

Así se ve ese rango en algunos tamaños comunes:

- Un área para sentarse de 12 × 12 pies (144 pies cuadrados): entre $2,200 y $4,300 aproximadamente
- Un patio de 20 × 15 pies para comedor y asador (300 pies cuadrados): entre $4,500 y $9,000 aproximadamente
- Un patio de 30 × 20 pies para recibir visitas (600 pies cuadrados): entre $9,000 y $18,000 aproximadamente

El rango es amplio a propósito. Dos patios del mismo tamaño pueden quedar en extremos opuestos.

## Lo que cambia el precio

**Lo que hay ahora.** Quitar una losa de concreto vieja, una terraza de madera o un área de adoquines en mal estado suma demolición y acarreo, normalmente entre $2 y $6 por pie cuadrado en una losa de concreto. El pasto y la tierra vegetal también se retiran antes de poner la base.

**El acceso.** Un equipo que puede llegar al patio trasero con maquinaria trabaja más rápido que uno que tiene que mover el material de la base en carretilla por un portón angosto o alrededor de una piscina con malla.

**El nivel del terreno y el agua.** Un patio plano y con buen drenaje es el caso más sencillo. Si el patio tiene que levantarse, bajar por una pendiente o sacar el agua de lluvia lejos de la casa, se necesita más material, más trabajo y a veces un muro de contención bajo o escalones.

**La forma y el diseño.** Las orillas rectas y un diseño sencillo necesitan menos cortes. Las curvas, los círculos, el diseño en espiga, los bordes y las incrustaciones requieren más cortes y más tiempo, y dejan más desperdicio.

**El adoquín.** Los adoquines de concreto estándar quedan en un extremo del rango. Los formatos grandes, los acabados especiales, el [porcelanato](service:porcelain-pavers) y la [piedra natural](service:natural-stone) suelen costar más, tanto el material como la instalación: la calculadora usa aproximadamente $22 a $35 por pie cuadrado para el porcelanato y $18 a $30 para el travertino.

**Los extras.** Los muros para sentarse, las columnas, los escalones, un [fogatero o una isla para asador](service:fire-pits-outdoor-kitchens) y la [iluminación integrada](service:outdoor-lighting) se cotizan aparte del área pavimentada. Un fogatero de leña suele sumar entre $1,500 y $4,000, y cada luz de bajo voltaje entre $150 y $300.

{{photo P10}}

## Costos que se olvidan al planear

Algunas cosas se pasan por alto en el primer presupuesto:

- Permisos o la aprobación de la asociación de propietarios (HOA), si su ciudad o comunidad los pide
- Mover tuberías de riego y aspersores que quedan dentro del área del patio
- Bajantes de canaletas que desaguan donde irá el patio
- Reparar el pasto o las plantas alrededor de las orillas nuevas
- Cargos mínimos en proyectos pequeños

Pregunte cuáles de estos puntos están incluidos cuando compare presupuestos. A veces un número más bajo deja alguno fuera.

## Por qué la base pesa en el precio

La mayor parte del trabajo de un patio de adoquines está debajo de la superficie. Se excava el área, se construye una base de grava compactada por capas, encima va una capa de asiento y unos bordes de contención mantienen los adoquines en su lugar. Gran parte del condado de Horry está sobre suelo arenoso costero, y en muchos vecindarios el nivel del agua subterránea es alto o hay zonas bajas que se encharcan después de una tormenta. Una base delgada es una de las formas más fáciles de bajar el costo, y una de las razones más comunes por las que un patio se hunde después.

## Cómo obtener un número confiable

1. Mida el largo y el ancho aproximados que tiene en mente y páselos por la [calculadora](estimate) para ver un rango.
2. Tome algunas fotos del área, incluido el portón lateral o el camino hacia el patio trasero.
3. Anote todo lo que haya que quitar primero, como concreto viejo o una terraza.
4. Llame, envíe un mensaje de texto o escriba por WhatsApp al equipo con su ciudad o código postal. Le confirmarán si trabajan en su zona y revisarán el terreno antes de darle un precio.

¿Quiere ver trabajos terminados primero? Vea las [fotos de patios y caminos de adoquín](portfolio:paver-patios) en el portafolio.
`,
    },
  },

  {
    slug: "pavers-vs-concrete-patio-myrtle-beach",
    date: "2026-12-03",
    service: "concrete-installation",
    image: "F42",
    en: {
      title: "Pavers or Concrete for a Patio Near Myrtle Beach? How to Choose in 2027",
      description: "Comparing pavers and poured concrete for a patio in Horry County: upfront cost, cracks and repairs, heat, drainage, and how each one looks over time.",
      body: `
If a new patio is on your list for 2027, pavers and poured concrete are the two most common choices along the Grand Strand. Pavers' Crete LLC installs both, so this is not a pitch for one over the other. Each makes sense in different situations, and the right answer depends on your budget, how you use the space, and what your yard is like.

## Upfront cost

Concrete usually costs less to install. The [estimator on our home page](estimate) uses broad planning ranges of about **$6 to $12 per square foot** for a broom-finish concrete patio and **$15 to $30 per square foot** for pavers, based on 2026 installed prices for the Myrtle Beach area. For a 300 sq ft patio, that is roughly $1,800 to $3,600 for concrete versus $4,500 to $9,000 for pavers. These are market references for early budgeting, not quotes.

Stamped concrete, at about $12 to $18 per square foot, narrows the gap. Simple pavers in a basic pattern sit at the lower end of the paver range.

## Cracks and repairs

Concrete is one continuous slab, and almost every slab cracks at some point. Control joints are cut into it to guide where those cracks happen, but a crack can still form elsewhere if the ground settles. Repairs show: a patch rarely matches the original color.

Pavers are individual pieces with joints between them, so the surface can flex slightly as the ground moves instead of cracking. If an area settles, or a section has to come up for a plumbing or irrigation repair, the pavers can be lifted, the base corrected, and the same pavers set back in place.

## Heat, water, and the coastal climate

Summers here are long and hot, so surface temperature matters near a pool or anywhere people walk barefoot. In general, lighter colors stay cooler than dark ones, whichever material you choose.

Heavy summer storms are the other factor. Both surfaces need to slope away from the house. A concrete slab sheds water across its surface to the edges, while paver joints let a small amount of water through to the base. Neither replaces proper grading and drainage, which should be planned whichever material you pick.

## Looks and options

Concrete can have a broom finish, a stamped pattern, or color, and it suits a clean, simple look. Pavers come in many shapes, sizes, and colors, and they can be laid in patterns with borders and accents. They also make it easy to match a patio to a walkway, steps, or a [pool deck](service:pool-decks).

{{photo P21}}

## Side by side

- **Lower upfront cost:** concrete
- **Repairs that do not show:** pavers
- **More patterns, colors, and borders:** pavers
- **Fewer joints to look after:** concrete
- **Ready to use sooner:** pavers can usually be walked on as soon as they are finished, while concrete needs time to cure

## So which one fits?

Concrete is a strong choice when the budget is tight, the area is simple, and a uniform surface is what you want, such as a slab for a grill area or a shed. Pavers make more sense when the patio is a centerpiece, when you want patterns or borders, or when easy repairs matter to you.

Many properties use both, with concrete in one area and pavers in another. If you are not sure which way to go, call or text the team with your city or ZIP code and a few photos of the area. See [concrete installation](service:concrete-installation) and [paver patios and walkways](service:paver-patios) for more on each service.
`,
    },
    es: {
      title: "¿Adoquines o concreto para un patio cerca de Myrtle Beach? Cómo elegir en 2027",
      description: "Comparamos adoquines y concreto colado para un patio en el condado de Horry: costo inicial, grietas y reparaciones, calor, drenaje y cómo se ve cada uno con el tiempo.",
      body: `
Si un patio nuevo está en sus planes para 2027, los adoquines y el concreto colado son las dos opciones más comunes en el Grand Strand. Pavers' Crete LLC instala ambos, así que esto no es para convencerle de uno sobre el otro. Cada uno conviene en situaciones distintas, y la respuesta correcta depende de su presupuesto, de cómo usa el espacio y de cómo es su terreno.

## Costo inicial

El concreto normalmente cuesta menos de instalar. La [calculadora de nuestra página principal](estimate) usa rangos generales de aproximadamente **$6 a $12 por pie cuadrado** para un patio de concreto con acabado de escoba y **$15 a $30 por pie cuadrado** para adoquines, basados en precios instalados de 2026 para el área de Myrtle Beach. En un patio de 300 pies cuadrados, eso es entre $1,800 y $3,600 en concreto frente a entre $4,500 y $9,000 en adoquines, aproximadamente. Son referencias del mercado para un presupuesto inicial, no cotizaciones.

El concreto estampado, de unos $12 a $18 por pie cuadrado, acorta la diferencia. Los adoquines sencillos con un diseño básico quedan en la parte baja del rango.

## Grietas y reparaciones

El concreto es una sola losa continua, y casi todas las losas se agrietan en algún momento. Se le cortan juntas de control para guiar dónde aparecen esas grietas, pero si el suelo se asienta puede abrirse una grieta en otro lugar. Las reparaciones se notan: un parche casi nunca queda del mismo color que el original.

Los adoquines son piezas individuales con juntas entre ellas, así que la superficie puede moverse un poco con el suelo en lugar de agrietarse. Si un área se hunde, o hay que levantar una sección para reparar una tubería o el riego, los adoquines se levantan, se corrige la base y se vuelven a colocar los mismos.

## Calor, agua y el clima de la costa

Aquí los veranos son largos y calurosos, así que la temperatura de la superficie importa cerca de una piscina o donde la gente camina descalza. En general, los colores claros se mantienen más frescos que los oscuros, sin importar el material.

Las tormentas fuertes del verano son el otro factor. Las dos superficies necesitan inclinación para alejar el agua de la casa. Una losa de concreto escurre el agua por encima hacia las orillas, mientras que las juntas de los adoquines dejan pasar un poco de agua hacia la base. Ninguno reemplaza una buena nivelación y un buen drenaje, que hay que planear con cualquiera de los dos materiales.

## Apariencia y opciones

El concreto puede llevar acabado de escoba, un diseño estampado o color, y va bien con un estilo limpio y sencillo. Los adoquines vienen en muchas formas, tamaños y colores, y se pueden colocar en diseños con bordes y detalles. También facilitan que el patio combine con un camino, unos escalones o el [área de la piscina](service:pool-decks).

{{photo P21}}

## Uno al lado del otro

- **Menor costo inicial:** concreto
- **Reparaciones que no se notan:** adoquines
- **Más diseños, colores y bordes:** adoquines
- **Menos juntas que cuidar:** concreto
- **Listo para usarse antes:** los adoquines normalmente se pueden pisar en cuanto se terminan, mientras que el concreto necesita tiempo para curar

## Entonces, ¿cuál le conviene?

El concreto es una buena opción cuando el presupuesto es ajustado, el área es sencilla y busca una superficie uniforme, como una losa para el asador o para un cobertizo. Los adoquines tienen más sentido cuando el patio es el centro de atención, cuando quiere diseños o bordes, o cuando le importa poder reparar fácilmente.

Muchas propiedades usan los dos, con concreto en un área y adoquines en otra. Si no sabe cuál elegir, llame o envíe un mensaje al equipo con su ciudad o código postal y algunas fotos del área. Vea [instalación de concreto](service:concrete-installation) y [patios y caminos de adoquín](service:paver-patios) para conocer más de cada servicio.
`,
    },
  },

  {
    slug: "pool-deck-materials-south-carolina",
    date: "2026-12-03",
    service: "pool-decks",
    image: "D61",
    en: {
      title: "Best Pool Deck Materials for South Carolina Summers: 2027 Guide",
      description: "Pavers, travertine, porcelain, or concrete? How each pool deck material handles heat, wet feet, salt water, and upkeep for pools in Horry County.",
      body: `
A pool deck in Horry County works hard. It sits in strong sun from late spring into fall, it stays wet, and it takes splashing from chlorine or salt-water pools. The material you choose affects how comfortable the deck is barefoot, how slippery it gets, and how much care it needs. If you are building or redoing a pool deck in 2027, here is how the four most common options compare.

## Concrete pavers

Concrete pavers are the most common choice for pool decks and the most flexible on budget. They come in many colors, sizes, and textures, and they can be laid in patterns with borders that frame the pool. Because each paver is separate, a section can be lifted and reset if the ground settles or a pool line needs repair.

Typical installed price: about $15 to $30 per square foot, with coping priced separately.

Things to consider: choose a lighter color if the deck gets full sun, and ask about a textured finish for grip when wet.

## Travertine and natural stone

[Travertine](service:natural-stone) is a natural stone with a soft, light look that suits coastal homes, and it has a reputation for staying comfortable underfoot. Tumbled travertine has a textured surface and rounded edges that help with grip. Typical installed price on the South Carolina coast: about $18 to $30 per square foot.

Things to consider: natural stone varies from piece to piece, which is part of its appeal. It is porous, so ask what sealing and cleaning it will need, especially around a salt-water pool.

## Porcelain pavers

[Porcelain pavers](service:porcelain-pavers) give a clean, consistent finish, often in large formats that look like stone or wood. Porcelain absorbs very little water, so it resists stains and is easy to clean. Typical installed price: about $22 to $35 per square foot.

Things to consider: choose a porcelain made for outdoor use with a textured, slip-resistant finish. Large formats need a carefully prepared base and precise cuts around the pool edge, skimmers, and drains.

## Concrete

A [concrete pool deck](service:concrete-installation) usually has the lowest upfront cost. The [estimator on our home page](estimate) uses a planning range of about $8 to $14 per square foot for a broom-finish concrete pool deck, compared with about $15 to $30 for a paver deck. Broom and stamped finishes are common.

Things to consider: concrete will develop some cracks over time, and repairs are hard to hide.

{{photo D59}}

## Questions that narrow the choice

- **How hot does the area get?** A deck in full afternoon sun benefits most from a light color.
- **Who uses the pool?** With young children or older adults, grip when wet should come first.
- **Is it a salt-water pool?** Ask how the material, and any sealer, will hold up to salt.
- **What will the coping be?** The edge around the water can match the deck or contrast with it, and it shapes how the deck meets the pool. Coping is priced by the linear foot, often around $40 to $75 on the South Carolina coast.
- **Is the deck covered or screened?** A screened enclosure keeps the deck shaded and cleaner, which can change which finish makes sense.

## Plan the edges with the material

Whatever you choose, plan how the deck meets the coping, steps, house, lawn, and any drains. Water should flow away from the pool and the house, and the transitions are where a deck looks finished or patched together.

Browse the [pool deck photos](portfolio:pool-decks) to compare materials on real projects, then call or text the team with your city or ZIP code to talk about your pool.
`,
    },
    es: {
      title: "Los mejores materiales para el área de la piscina en los veranos de Carolina del Sur: guía 2027",
      description: "¿Adoquines, travertino, porcelanato o concreto? Cómo responde cada material del área de la piscina al calor, los pies mojados, el agua salada y el mantenimiento en el condado de Horry.",
      body: `
El área de una piscina en el condado de Horry trabaja duro. Recibe sol fuerte desde finales de la primavera hasta el otoño, se mantiene mojada y aguanta salpicaduras de piscinas con cloro o con agua salada. El material que elija cambia qué tan cómodo es caminar descalzo, qué tan resbaloso se pone y cuánto cuidado necesita. Si va a construir o renovar el área de su piscina en 2027, así se comparan las cuatro opciones más comunes.

## Adoquines de concreto

Los adoquines de concreto son la opción más común para el área de la piscina y la más flexible en presupuesto. Vienen en muchos colores, tamaños y texturas, y se pueden colocar en diseños con bordes que enmarcan la piscina. Como cada adoquín es una pieza aparte, una sección se puede levantar y volver a colocar si el suelo se asienta o hay que reparar una tubería de la piscina.

Precio instalado típico: aproximadamente $15 a $30 por pie cuadrado, con el remate de la piscina aparte.

A tener en cuenta: elija un color claro si el área recibe sol directo, y pregunte por un acabado con textura para que no resbale mojado.

## Travertino y piedra natural

El [travertino](service:natural-stone) es una piedra natural de aspecto suave y claro que va bien con las casas de la costa, y tiene fama de mantenerse cómodo al pisarlo. El travertino envejecido (tumbled) tiene una superficie con textura y orillas redondeadas que ayudan a no resbalar. Precio instalado típico en la costa de Carolina del Sur: aproximadamente $18 a $30 por pie cuadrado.

A tener en cuenta: la piedra natural cambia de una pieza a otra, y eso es parte de su encanto. Es porosa, así que pregunte qué sellado y limpieza necesitará, sobre todo junto a una piscina de agua salada.

## Adoquines de porcelanato

Los [adoquines de porcelanato](service:porcelain-pavers) dan un acabado limpio y uniforme, muchas veces en formatos grandes que imitan piedra o madera. El porcelanato absorbe muy poca agua, así que resiste las manchas y es fácil de limpiar. Precio instalado típico: aproximadamente $22 a $35 por pie cuadrado.

A tener en cuenta: elija un porcelanato hecho para exteriores, con acabado antiderrapante. Los formatos grandes necesitan una base bien preparada y cortes precisos alrededor de la orilla de la piscina, los desnatadores y los drenajes.

## Concreto

Un [área de piscina de concreto](service:concrete-installation) normalmente tiene el costo inicial más bajo. La [calculadora de nuestra página principal](estimate) usa un rango de aproximadamente $8 a $14 por pie cuadrado para un área de piscina de concreto con acabado de escoba, frente a unos $15 a $30 para una de adoquín. Los acabados de escoba y estampado son comunes.

A tener en cuenta: con el tiempo el concreto se agrieta, y las reparaciones son difíciles de esconder.

{{photo D59}}

## Preguntas que ayudan a decidir

- **¿Qué tanto se calienta el área?** Un piso con sol directo por la tarde es el que más gana con un color claro.
- **¿Quién usa la piscina?** Si hay niños pequeños o personas mayores, lo primero es que no resbale mojado.
- **¿Es una piscina de agua salada?** Pregunte cómo resistirán la sal el material y el sellador, si lleva.
- **¿Cómo será el remate de la orilla?** El borde alrededor del agua puede combinar con el piso o contrastar, y define cómo se une el piso con la piscina. El remate se cobra por pie lineal, muchas veces entre $40 y $75 en la costa de Carolina del Sur.
- **¿El área está techada o con malla?** Una malla mantiene el piso con sombra y más limpio, y eso puede cambiar qué acabado conviene.

## Planee las orillas junto con el material

Elija lo que elija, planee cómo se une el piso con el remate de la orilla, los escalones, la casa, el pasto y los drenajes. El agua debe correr lejos de la piscina y de la casa, y las uniones son las que hacen que un piso se vea terminado o parchado.

Vea las [fotos de áreas de piscina](portfolio:pool-decks) para comparar materiales en proyectos reales, y luego llame o envíe un mensaje al equipo con su ciudad o código postal para hablar de su piscina.
`,
    },
  },

  {
    slug: "paver-installation-base-drainage",
    date: "2026-12-03",
    service: "paver-patios",
    image: "P02",
    en: {
      title: "Paver Installation in 2027: Base, Drainage, and Sandy Soil Explained",
      description: "The steps under a paver patio that decide how long it lasts: utility marking, excavation, slope, compacted base, and edge restraint, explained for Horry County yards.",
      body: `
When a paver patio fails, the problem is almost always underneath it. Sunken spots, rocking pavers, and puddles that never drain usually trace back to the base, not the pavers. Here is what happens below the surface, so you know what to ask about before your 2027 project starts.

## 1. Marking utilities and the layout

Before anyone digs, underground utilities have to be marked. In South Carolina that starts with a call to 811, the free service that notifies utility companies so they can mark their lines, and it has to be made a few working days before digging. The layout is then marked on the ground. This is a good time to point out irrigation lines, sprinkler heads, and downspouts inside the patio area.

## 2. Excavation

Grass, roots, and topsoil come out, because organic soil compresses and breaks down over time. The digging goes deep enough for the base, the bedding layer, and the pavers, so the finished surface ends up at the right height next to the house, doors, and lawn.

## 3. Slope for drainage

Water has to leave the patio. The surface is graded to fall away from the house, often about 1/4 inch per foot, toward a place where the water can drain. That slope is built into the ground and the base, not just the top layer. In Horry County, where summer storms can drop a lot of rain in a short time, few steps matter more.

## 4. A compacted aggregate base

Crushed stone is spread in layers and compacted with a plate compactor, one layer at a time. Compacting thin layers is what makes the base solid all the way through. The right depth depends on the soil and the use: a walkway needs less than a patio, and areas that carry vehicles need more.

Much of Horry County sits on sandy soil. Sand drains well, but it shifts if it is not confined and compacted, and many neighborhoods also have a high water table or low spots that stay wet after a storm. That is why the base is not the place to cut corners.

## 5. Bedding layer

A thin, even layer of bedding sand, or a similar material, is screeded smooth on top of the base, and the pavers are set into it. This layer is for fine leveling only. It is not meant to make up for an uneven base.

## 6. Laying and cutting

The pavers go down in the chosen pattern, starting from a straight reference line. Borders are set, and pieces are cut to fit curves, the house, and other edges.

## 7. Edge restraint

Without a restraint along the open edges, pavers slowly creep outward and the joints open up. Edge restraints, such as edging spiked into the base or a concrete curb, hold the whole surface in place.

## 8. Compaction and joint sand

The pavers are compacted to seat them in the bedding layer, then the joints are filled with sand. Polymeric sand, which hardens after it is wetted, is a common choice because it resists washing out and helps discourage weeds and ants.

{{photo P06}}

## What you can do as the homeowner

- Point out irrigation lines, sprinkler heads, and downspouts before work starts.
- Ask about HOA approval or permits early, so the schedule does not slip.
- Think about how equipment and material will reach the work area, and mention gates, fences, or septic areas to avoid.
- Keep heavy vehicles off a patio that was not designed for them.

See finished work in the [paver patio and walkway gallery](portfolio:paver-patios), or read our [paver patio cost guide](blog:paver-patio-cost-horry-county) to plan your budget. When you are ready, call or text the team with your city or ZIP code.
`,
    },
    es: {
      title: "Instalación de adoquines en 2027: base, drenaje y suelo arenoso",
      description: "Los pasos debajo de un patio de adoquines que deciden cuánto dura: marcar servicios, excavar, dar pendiente, compactar la base y contener las orillas, explicados para terrenos del condado de Horry.",
      body: `
Cuando un patio de adoquines falla, el problema casi siempre está debajo. Las zonas hundidas, los adoquines flojos y los charcos que nunca se secan casi siempre vienen de la base, no de los adoquines. Esto es lo que pasa bajo la superficie, para que sepa qué preguntar antes de empezar su proyecto en 2027.

## 1. Marcar los servicios y el trazo

Antes de excavar hay que marcar las líneas de servicios subterráneas. En Carolina del Sur eso empieza con una llamada al 811, el servicio gratuito que avisa a las compañías para que marquen sus líneas, y hay que hacerla unos días hábiles antes de excavar. Después se marca el trazo en el suelo. Es un buen momento para señalar tuberías de riego, aspersores y bajantes que queden dentro del área del patio.

## 2. Excavación

Se retiran el pasto, las raíces y la tierra vegetal, porque la tierra orgánica se comprime y se descompone con el tiempo. Se excava lo suficiente para la base, la capa de asiento y los adoquines, para que la superficie terminada quede a la altura correcta junto a la casa, las puertas y el pasto.

## 3. Pendiente para el drenaje

El agua tiene que salir del patio. La superficie se nivela para que baje alejándose de la casa, muchas veces alrededor de 1/4 de pulgada por pie, hacia un lugar donde el agua pueda escurrir. Esa pendiente se construye en el suelo y en la base, no solo en la capa de arriba. En el condado de Horry, donde las tormentas de verano pueden dejar mucha lluvia en poco tiempo, pocos pasos importan más.

## 4. Una base de grava compactada

Se extiende piedra triturada por capas y se compacta con una placa compactadora, una capa a la vez. Compactar capas delgadas es lo que hace que la base quede firme de arriba a abajo. El grosor correcto depende del suelo y del uso: un camino necesita menos que un patio, y las áreas por donde pasan vehículos necesitan más.

Gran parte del condado de Horry está sobre suelo arenoso. La arena drena bien, pero se mueve si no está contenida y compactada, y en muchos vecindarios el nivel del agua subterránea es alto o hay zonas bajas que se quedan mojadas después de una tormenta. Por eso la base no es el lugar para ahorrar.

## 5. Capa de asiento

Sobre la base se extiende y se empareja una capa delgada y uniforme de arena de asiento, o de un material parecido, y sobre ella se colocan los adoquines. Esta capa solo sirve para el nivelado fino. No está hecha para corregir una base dispareja.

## 6. Colocación y cortes

Los adoquines se colocan con el diseño elegido, a partir de una línea recta de referencia. Se ponen los bordes y se cortan piezas para ajustarse a las curvas, a la casa y a las demás orillas.

## 7. Contención de las orillas

Sin una contención en las orillas abiertas, los adoquines se van recorriendo hacia afuera y las juntas se abren. Los bordes de contención, como una orilla anclada a la base o un bordillo de concreto, mantienen toda la superficie en su lugar.

## 8. Compactación y arena de juntas

Los adoquines se compactan para asentarlos en la capa de asiento y luego las juntas se llenan con arena. La arena polimérica, que se endurece al mojarse, es una opción común porque resiste el lavado y ayuda a evitar la hierba y las hormigas.

{{photo P06}}

## Lo que usted puede hacer como propietario

- Señale tuberías de riego, aspersores y bajantes antes de que empiece el trabajo.
- Pregunte pronto por la aprobación de la HOA o los permisos, para que no se retrase el calendario.
- Piense cómo llegarán la maquinaria y el material al área de trabajo, y mencione portones, cercas o zonas de fosa séptica que haya que evitar.
- No meta vehículos pesados a un patio que no fue diseñado para ellos.

Vea trabajos terminados en la [galería de patios y caminos de adoquín](portfolio:paver-patios), o lea nuestra [guía de costos de un patio de adoquines](blog:paver-patio-cost-horry-county) para planear su presupuesto. Cuando esté listo, llame o envíe un mensaje al equipo con su ciudad o código postal.
`,
    },
  },

  {
    slug: "porcelain-pavers-coastal-homes",
    date: "2026-12-03",
    service: "porcelain-pavers",
    image: "C39",
    en: {
      title: "Porcelain Pavers for Coastal Homes in 2027: Pros, Limits, and Best Uses",
      description: "Thinking about porcelain pavers for a pool deck or lanai near Myrtle Beach? What porcelain does well, where it needs extra care, and what to ask before you choose it.",
      body: `
Porcelain pavers have become a popular choice for pool decks, lanais, and patios along the coast. They give a clean, modern look that is hard to get with other materials. If you are choosing materials for a 2027 project, it also helps to understand their limits before you decide.

## What porcelain pavers are

Outdoor porcelain pavers are dense ceramic slabs fired at high temperatures. Pavers made for outdoor use are usually about 2 cm (3/4 inch) thick, much thicker than indoor tile. They come in large formats and in finishes that look like natural stone, concrete, or wood.

## Where porcelain does well

- **Very low water absorption.** Spills, pool water, and leaves have a hard time staining it.
- **Easy cleaning.** Most dirt rinses off, and the surface does not normally need sealing.
- **A consistent look.** Pieces match closely, which suits clean lines and modern homes.
- **Color that holds up.** Porcelain keeps its color well in strong sun.

## Where porcelain needs care

- **Slip resistance.** Choose a product made for outdoor wet areas, with a textured finish. A smooth indoor finish does not belong around a pool.
- **Installation.** Porcelain is rigid and thinner than concrete pavers, so the base and setting method have to be right. Depending on the site, it may be set on a compacted base with a bedding layer or over a concrete slab. Ask which method fits your project and why.
- **Cuts and edges.** Large formats make every cut visible. The layout around the pool coping, skimmers, drains, and steps should be planned before the first piece is set.
- **Cost.** Porcelain usually costs more than standard concrete pavers, both for the material and for the more careful installation: about $22 to $35 per square foot installed, compared with $15 to $30 for concrete pavers.

## Porcelain and heat

Like any material, dark porcelain gets hot in direct sun, and light colors stay noticeably cooler. If your pool deck gets full afternoon sun, look at light gray, beige, or white tones, and set a sample in the sun before you decide.

## Best uses around coastal homes

- **Screened lanais and covered patios**, where porcelain connects the indoor floors to the outdoors.
- **Pool decks with clean, modern lines**, especially with matching porcelain coping.
- **Outdoor kitchens**, where spills from cooking are easier to wipe up.
- **Entries and patios** where you want a consistent, low-maintenance surface.

{{photo C49}}

## Questions to ask before choosing porcelain

1. Is this product made and rated for outdoor use around water?
2. Which installation method will be used on my site, and why?
3. How will the layout line up with the pool, the doors, and the house?
4. What will the coping, steps, and edges look like?
5. What should I clean it with?

Want to see porcelain on real projects? Browse the [porcelain paver gallery](portfolio:porcelain-pavers), or compare it with other options in our guide to [pool deck materials](blog:pool-deck-materials-south-carolina).
`,
    },
    es: {
      title: "Adoquines de porcelanato para casas en la costa en 2027: ventajas, límites y mejores usos",
      description: "¿Piensa en porcelanato para el área de la piscina o una terraza techada cerca de Myrtle Beach? Lo que el porcelanato hace bien, dónde necesita más cuidado y qué preguntar antes de elegirlo.",
      body: `
Los adoquines de porcelanato se han vuelto una opción popular para áreas de piscina, terrazas techadas y patios en la costa. Dan un aspecto limpio y moderno que es difícil lograr con otros materiales. Si está eligiendo materiales para un proyecto en 2027, también conviene entender sus límites antes de decidir.

## Qué son los adoquines de porcelanato

Los adoquines de porcelanato para exteriores son placas de cerámica densa cocidas a altas temperaturas. Los que se hacen para exteriores suelen medir unos 2 cm (3/4 de pulgada) de grosor, mucho más que un azulejo de interiores. Vienen en formatos grandes y en acabados que imitan piedra natural, concreto o madera.

## Lo que el porcelanato hace bien

- **Absorbe muy poca agua.** A los derrames, al agua de la piscina y a las hojas les cuesta mancharlo.
- **Se limpia fácil.** Casi toda la suciedad sale con agua, y normalmente la superficie no necesita sellado.
- **Aspecto uniforme.** Las piezas se parecen mucho entre sí, y eso va bien con líneas limpias y casas modernas.
- **Color que dura.** El porcelanato mantiene bien su color bajo el sol fuerte.

## Dónde necesita más cuidado

- **Que no resbale.** Elija un producto hecho para exteriores y zonas mojadas, con acabado texturizado. Un acabado liso de interiores no debe ir junto a una piscina.
- **La instalación.** El porcelanato es rígido y más delgado que los adoquines de concreto, así que la base y el método de colocación tienen que ser los correctos. Según el terreno, puede colocarse sobre una base compactada con capa de asiento o sobre una losa de concreto. Pregunte qué método le conviene a su proyecto y por qué.
- **Cortes y orillas.** En los formatos grandes se nota cada corte. El trazo alrededor del remate de la piscina, los desnatadores, los drenajes y los escalones se planea antes de colocar la primera pieza.
- **El costo.** El porcelanato normalmente cuesta más que los adoquines de concreto estándar, tanto por el material como por una instalación más cuidadosa: aproximadamente $22 a $35 por pie cuadrado instalado, frente a $15 a $30 de los adoquines de concreto.

## El porcelanato y el calor

Como cualquier material, el porcelanato oscuro se calienta con el sol directo, y los colores claros se mantienen bastante más frescos. Si el área de su piscina recibe sol toda la tarde, considere tonos gris claro, beige o blanco, y ponga una muestra al sol antes de decidir.

## Los mejores usos en casas de la costa

- **Terrazas con malla y patios techados**, donde el porcelanato une los pisos de adentro con el exterior.
- **Áreas de piscina de líneas limpias y modernas**, sobre todo con remate de porcelanato a juego.
- **Cocinas exteriores**, donde los derrames de la cocina se limpian más fácil.
- **Entradas y patios** donde busca una superficie uniforme y de poco mantenimiento.

{{photo C49}}

## Preguntas antes de elegir porcelanato

1. ¿Este producto está hecho y clasificado para exteriores junto al agua?
2. ¿Qué método de instalación se usará en mi terreno y por qué?
3. ¿Cómo se alineará el trazo con la piscina, las puertas y la casa?
4. ¿Cómo se verán el remate, los escalones y las orillas?
5. ¿Con qué debo limpiarlo?

¿Quiere ver porcelanato en proyectos reales? Vea la [galería de adoquines de porcelanato](portfolio:porcelain-pavers), o compárelo con otras opciones en nuestra guía de [materiales para el área de la piscina](blog:pool-deck-materials-south-carolina).
`,
    },
  },

  {
    slug: "fire-pit-outdoor-kitchen-planning",
    date: "2026-12-03",
    service: "fire-pits-outdoor-kitchens",
    image: "F30",
    en: {
      title: "Fire Pits and Outdoor Kitchens for Year-Round Use on the Grand Strand: 2027 Planning Guide",
      description: "Mild winters make fire pits and outdoor kitchens useful most of the year in Horry County. How to plan the placement, fuel, seating, and space before you build.",
      body: `
Winters along the Grand Strand are mild enough that a fire pit gets real use from fall through early spring, and an outdoor kitchen can be used most of the year. If you want one ready for 2027, here is how to plan it so it works for the way you live.

## Start with how you want to use it

- **A fire pit** is for gathering: conversation, s'mores, and cool evenings outside.
- **A fire table** is a gas fire feature with a wide ledge around the flame, at coffee-table or dining height, that also holds drinks and plates.
- **An outdoor fireplace** gives the patio a focal point and some shelter from the wind.
- **A grill island or outdoor kitchen** is for cooking and serving, with counter space and storage.

Many projects combine two of these, such as a fire pit circle near a grill island, with the patio tying them together.

## Wood or gas?

Wood fire pits have a classic feel and a real crackle, but they make smoke and sparks and leave ash to clean up. Gas fire pits and fire tables light with a switch or a key, make little smoke, and turn off right away. They need a gas supply, either a hidden propane tank or a natural gas line.

Gas lines and electrical connections must be installed by licensed professionals and may require permits. Decide early, because a gas line or electrical conduit usually has to be run before the patio is finished.

## Placement and clearance

- Keep fire features a safe distance from the house, overhangs, fences, trees, and screen enclosures. Follow the manufacturer's clearances and your local fire rules, which vary by city and county.
- Notice which way the wind blows on evenings you spend outside, so smoke drifts away from seating and doors.
- Put the kitchen close enough to the house that carrying food back and forth is easy.

## Leave room to sit and move

A fire pit circle needs space for chairs plus a path behind them, so people can get in and out without stepping over legs. For a kitchen, leave counter space on both sides of the grill for prep and serving, and keep the route to the house clear of the cooking area.

{{photo F63}}

## What it costs

Typical 2026 installed ranges, the same ones the [estimator on our home page](estimate) uses:

- **Wood-burning fire pit** in block or pavers: about $1,500 to $4,000
- **Gas fire pit or fire table:** about $3,500 to $8,000, plus running the gas line
- **Outdoor fireplace** in block or stone: about $6,000 to $20,000
- **Built-in grill island:** about $3,000 to $10,000
- **Outdoor kitchen** with a grill, sink, and refrigerator: about $10,000 to $20,000

Appliances, gas, water, and electrical work move a project within those ranges or above them.

## Materials that match the patio

Fire pits, seat walls, and kitchen islands can be built from the same wall block or stone as nearby walls, with caps that match or contrast. Matching materials makes the feature look built in rather than added later. Lights in seat walls and steps let the space work after dark; see our [outdoor lighting](service:outdoor-lighting) service.

## Covered spaces need a closer look

An outdoor kitchen under a covered patio or in a screened lanai needs its ventilation, clearances, and appliance requirements reviewed for that space before work is planned. Fireplaces under a roof have their own requirements too.

Browse [fire pits and outdoor kitchens](portfolio:fire-pits-outdoor-kitchens) for ideas, or read about [paver patio costs](blog:paver-patio-cost-horry-county) if the feature is part of a new patio. Call or text the team with your city or ZIP code to talk through placement.
`,
    },
    es: {
      title: "Fogateros y cocinas exteriores para usar todo el año en el Grand Strand: guía 2027",
      description: "Los inviernos templados permiten usar fogateros y cocinas exteriores casi todo el año en el condado de Horry. Cómo planear la ubicación, el combustible, los asientos y el espacio antes de construir.",
      body: `
Los inviernos en el Grand Strand son lo bastante templados para que un fogatero se use de verdad desde el otoño hasta el inicio de la primavera, y una cocina exterior se puede usar casi todo el año. Si quiere tener uno listo en 2027, así puede planearlo para que funcione con su forma de vivir.

## Empiece por cómo lo quiere usar

- **Un fogatero** es para reunirse: platicar, asar bombones y pasar noches frescas afuera.
- **Una mesa de fuego** es un fogatero de gas con una orilla ancha alrededor de la llama, a la altura de una mesa de centro o de comedor, donde también caben bebidas y platos.
- **Una chimenea exterior** le da al patio un punto central y algo de protección del viento.
- **Una isla para asador o una cocina exterior** es para cocinar y servir, con espacio de barra y para guardar cosas.

Muchos proyectos combinan dos de estas opciones, como un círculo con fogatero cerca de una isla para asador, con el patio uniéndolos.

## ¿Leña o gas?

Los fogateros de leña tienen un ambiente clásico y el crujido del fuego, pero hacen humo y chispas y dejan ceniza que limpiar. Los fogateros y las mesas de fuego de gas se encienden con un interruptor o una llave, hacen poco humo y se apagan al instante. Necesitan gas, ya sea de un tanque de propano escondido o de una línea de gas natural.

Las líneas de gas y las conexiones eléctricas las deben instalar profesionales con licencia, y pueden requerir permisos. Decídalo pronto, porque la línea de gas o el tubo para el cableado normalmente se instala antes de terminar el patio.

## Ubicación y distancias

- Mantenga el fuego a una distancia segura de la casa, los aleros, las cercas, los árboles y las mallas. Siga las distancias del fabricante y las reglas locales de fuego, que cambian según la ciudad y el condado.
- Fíjese hacia dónde sopla el viento en las noches que pasa afuera, para que el humo se aleje de los asientos y las puertas.
- Ponga la cocina lo bastante cerca de la casa para que sea fácil llevar y traer la comida.

## Deje espacio para sentarse y moverse

Un círculo con fogatero necesita espacio para las sillas y un paso detrás de ellas, para que la gente pueda entrar y salir sin pasar por encima de las piernas de nadie. En una cocina, deje barra a los dos lados del asador para preparar y servir, y mantenga el camino hacia la casa libre del área donde se cocina.

{{photo F63}}

## Cuánto cuesta

Rangos instalados típicos de 2026, los mismos que usa la [calculadora de nuestra página principal](estimate):

- **Fogatero de leña** de bloque o adoquín: aproximadamente $1,500 a $4,000
- **Fogatero o mesa de fuego de gas:** aproximadamente $3,500 a $8,000, más la instalación de la línea de gas
- **Chimenea exterior** de bloque o piedra: aproximadamente $6,000 a $20,000
- **Isla con asador integrado:** aproximadamente $3,000 a $10,000
- **Cocina exterior** con asador, tarja y refrigerador: aproximadamente $10,000 a $20,000

Los aparatos, el gas, el agua y la electricidad mueven el precio dentro de esos rangos o por encima de ellos.

## Materiales que combinen con el patio

Los fogateros, los muros para sentarse y las islas de cocina se pueden construir con el mismo bloque o la misma piedra de los muros cercanos, con remates que combinen o contrasten. Usar los mismos materiales hace que todo se vea construido como una sola pieza, no agregado después. Las luces en los muros y los escalones permiten usar el espacio de noche; vea nuestro servicio de [iluminación exterior](service:outdoor-lighting).

## Los espacios techados necesitan una revisión más detallada

Una cocina exterior bajo un patio techado o en una terraza con malla necesita que se revisen la ventilación, las distancias y los requisitos de los aparatos para ese espacio antes de planear el trabajo. Las chimeneas bajo techo también tienen sus propios requisitos.

Vea [fogateros y cocinas exteriores](portfolio:fire-pits-outdoor-kitchens) para tomar ideas, o lea sobre el [costo de un patio de adoquines](blog:paver-patio-cost-horry-county) si el fogatero o la cocina serán parte de un patio nuevo. Llame o envíe un mensaje al equipo con su ciudad o código postal para hablar de la ubicación.
`,
    },
  },

  {
    slug: "retaining-walls-drainage-horry-county",
    date: "2026-12-03",
    service: "retaining-walls",
    image: "R17",
    en: {
      title: "Retaining Walls and Drainage in Horry County: What to Know Before You Build in 2027",
      description: "Heavy rain, sandy soil, and lakefront lots shape retaining wall projects in Horry County. How drainage, height, cost, and planning affect a wall that lasts.",
      body: `
A retaining wall holds back soil where the ground changes height. Along the Grand Strand, walls are often built to level a backyard, frame a patio, add steps down a slope, or edge a lake or pond. If a wall is part of your plans for 2027, keep in mind that the part of the job that decides whether it stands for decades is mostly hidden: how it handles water.

## Water is the main force on a wall

The soil behind a wall pushes on it, and wet soil pushes harder than dry soil. When heavy rain soaks the ground and the water cannot get out, pressure builds behind the wall. That is how walls lean, bulge, or crack. Horry County gets frequent summer thunderstorms, and the Atlantic hurricane season runs from June 1 to November 30, so a wall here has to be built expecting a lot of water.

## How a well-built block wall handles water

Most residential retaining walls are built with segmental wall block, stacked without mortar. A typical build includes:

- **A compacted base** of crushed stone, with the first course of block partly buried below grade.
- **Drainage stone** behind the block, so water can move down instead of building up.
- **A perforated drain pipe** at the bottom of the wall, carrying water out to daylight or to a drain.
- **Filter fabric** where needed, to keep soil from clogging the drainage stone.
- **Geogrid reinforcement** for taller walls, tying the wall into the soil behind it.

## Height, loads, and permits

Short garden walls are fairly simple. Taller walls, terraced walls, and walls that hold up a driveway, a pool, or a building carry much more load. Those walls may need an engineered design, and many cities and counties require a permit above a certain height. Rules vary across Horry County, so check with your city or county, and with your HOA if you have one, before work begins.

## What a wall costs to plan for

The [estimator on our home page](estimate) uses a planning range of about **$25 to $45 per square foot of exposed wall face**, based on 2026 installed prices for segmental block walls with drainage stone. A wall 40 ft long with an average exposed height of 2 ft (80 sq ft of face) works out to roughly $2,000 to $3,600. Drainage needs, steps, caps, columns, access, and any engineering move a wall within that range or beyond it. It is a market reference for early budgeting, not a quote.

## Walls along lakes and ponds

Many neighborhoods here are built around lakes and stormwater ponds. A wall at the water's edge deals with changing water levels and wet soil on both sides. Ask how the base, drainage, and fabric will be handled for these walls, and check whether your HOA or the owner of the pond has rules about building at the shoreline.

{{photo R24}}

## Plan the steps and edges with the wall

Steps, landings, caps, columns, and lights are easier to build into a wall than to add later. Think about where people will walk between levels, and where a seat wall or column could make the space more useful. Paver or block steps typically run about $400 to $900 per step installed. See [retaining walls and steps](service:retaining-walls) for the kinds of walls the team builds.

## Signs an existing wall needs attention

- Sections that lean or bulge
- Cracked or shifted blocks
- Soil washing out at the base or through the joints
- Water pooling behind or on top of the wall after storms

If you notice any of these, have the wall looked at before the next storm season.

Browse [retaining walls and steps](portfolio:retaining-walls) in the portfolio, then call or text the team with your city or ZIP code.
`,
    },
    es: {
      title: "Muros de contención y drenaje en el condado de Horry: lo que debe saber antes de construir en 2027",
      description: "La lluvia fuerte, el suelo arenoso y los terrenos junto a lagos definen los muros de contención en el condado de Horry. Cómo influyen el drenaje, la altura, el costo y la planeación en un muro que dure.",
      body: `
Un muro de contención sostiene la tierra donde el terreno cambia de altura. En el Grand Strand, los muros se construyen muchas veces para nivelar un patio trasero, enmarcar un patio, agregar escalones en una pendiente u orillar un lago o estanque. Si un muro está en sus planes para 2027, tenga en cuenta que la parte del trabajo que decide si dura décadas casi no se ve: cómo maneja el agua.

## El agua es la fuerza principal sobre un muro

La tierra detrás de un muro empuja contra él, y la tierra mojada empuja más que la seca. Cuando una lluvia fuerte empapa el suelo y el agua no tiene por dónde salir, la presión se acumula detrás del muro. Así es como los muros se inclinan, se abomban o se agrietan. En el condado de Horry hay tormentas frecuentes en verano, y la temporada de huracanes del Atlántico va del 1 de junio al 30 de noviembre, así que aquí un muro tiene que construirse pensando en mucha agua.

## Cómo maneja el agua un muro de bloque bien construido

La mayoría de los muros de contención residenciales se hacen con bloques segmentados, apilados sin mezcla. Una construcción típica incluye:

- **Una base compactada** de piedra triturada, con la primera hilada de bloque parcialmente enterrada.
- **Piedra de drenaje** detrás del bloque, para que el agua baje en lugar de acumularse.
- **Un tubo de drenaje perforado** en la parte baja del muro, que saca el agua al exterior o hacia un drenaje.
- **Tela filtrante** donde haga falta, para que la tierra no tape la piedra de drenaje.
- **Refuerzo con geomalla** en muros altos, que une el muro con la tierra que tiene detrás.

## Altura, cargas y permisos

Los muros bajos de jardín son bastante sencillos. Los muros altos, los muros en terrazas y los que sostienen una entrada de autos, una piscina o una construcción cargan mucho más peso. Esos muros pueden necesitar un diseño de ingeniería, y muchas ciudades y condados piden permiso a partir de cierta altura. Las reglas cambian dentro del condado de Horry, así que consulte con su ciudad o condado, y con su HOA si tiene una, antes de empezar.

## Cuánto presupuestar para un muro

La [calculadora de nuestra página principal](estimate) usa un rango de aproximadamente **$25 a $45 por pie cuadrado de cara visible del muro**, basado en precios instalados de 2026 para muros de bloque segmentado con piedra de drenaje. Un muro de 40 pies de largo con una altura visible promedio de 2 pies (80 pies cuadrados de cara) da entre $2,000 y $3,600 aproximadamente. Las necesidades de drenaje, los escalones, los remates, las columnas, el acceso y la ingeniería, si hace falta, mueven el precio dentro de ese rango o fuera de él. Es una referencia del mercado para un presupuesto inicial, no una cotización.

## Muros junto a lagos y estanques

Muchos vecindarios de aquí están construidos alrededor de lagos y estanques de agua de lluvia. Un muro a la orilla del agua enfrenta niveles de agua que cambian y tierra mojada por los dos lados. Pregunte cómo se resolverán la base, el drenaje y la tela en estos muros, y averigüe si su HOA o el dueño del estanque tienen reglas para construir en la orilla.

{{photo R24}}

## Planee los escalones y las orillas junto con el muro

Los escalones, los descansos, los remates, las columnas y las luces son más fáciles de integrar al construir el muro que de agregar después. Piense por dónde caminará la gente entre niveles y dónde un muro para sentarse o una columna harían más útil el espacio. Los escalones de adoquín o bloque suelen costar entre $400 y $900 por escalón instalado. Vea [muros de contención y escalones](service:retaining-walls) para conocer los muros que construye el equipo.

## Señales de que un muro existente necesita atención

- Partes que se inclinan o se abomban
- Bloques agrietados o movidos
- Tierra que se sale por la base o por las juntas
- Agua que se encharca detrás o encima del muro después de las tormentas

Si nota alguna de estas señales, haga revisar el muro antes de la próxima temporada de tormentas.

Vea [muros de contención y escalones](portfolio:retaining-walls) en el portafolio, y luego llame o envíe un mensaje al equipo con su ciudad o código postal.
`,
    },
  },

  {
    slug: "paver-care-coastal-climate",
    date: "2026-12-03",
    service: "paver-patios",
    image: "P07",
    en: {
      title: "Caring for Pavers in a Humid Coastal Climate: A 2027 Guide to Cleaning, Joint Sand, and Sealing",
      description: "Pollen, mildew, storms, and summer heat all leave a mark on pavers in Horry County. A simple routine for cleaning, joint sand, sealing, stains, and storm checks.",
      body: `
Pavers are low maintenance, not no maintenance. In Horry County, spring pollen, humid summers, shady corners, and heavy storms each leave their mark. A little attention each season of 2027 keeps a patio or pool deck looking good and catches small problems early.

## Every few weeks

- **Sweep or blow off** leaves, pine needles, and pollen. Debris that sits on pavers holds moisture and can stain.
- **Rinse** pool decks and grilling areas with a hose.
- **Wipe up spills** of grease, wine, and similar liquids soon, before they soak in.

## Spring: pollen and a deeper clean

Yellow pine pollen coats everything in spring. Rinse it off instead of letting it sit through the rain. Spring is also a good time for a deeper clean with a cleaner made for pavers and a stiff brush.

If you use a pressure washer, keep the pressure moderate and the nozzle at an angle, and do not spray straight into the joints. Blasting the joint sand out is one of the most common ways pavers come loose.

## Summer: mildew, algae, and weeds

Shady, damp areas grow a green or black film in the humid months, especially on the north side of the house and under trees. A cleaner labeled for algae and mildew on pavers usually takes care of it. More sun and airflow help keep it from coming back.

Weeds in the joints usually mean the joint sand is low or seeds are landing in debris. Pull them, then top up the joints.

## Joint sand

Joint sand locks the pavers together. Check it once or twice a year, and refill the joints if the sand sits well below the top of the pavers. Polymeric sand is a common choice because it hardens after it is wetted and resists washing out. Follow the product directions closely, because haze left on the surface is hard to remove.

## Sealing: optional, with trade-offs

Sealing is a choice, not a requirement. A sealer can deepen the color, make stains easier to clean, and help keep joint sand in place. It also has to be reapplied every few years, and a poorly applied sealer can look cloudy or become slippery. Ask the team what makes sense for your pavers before you seal. Natural stone and porcelain have different needs from concrete pavers.

{{photo D57}}

## Rust and fertilizer stains

Orange stains often come from fertilizer left on the pavers or from irrigation water with a lot of iron, which is common with well water. Sweep fertilizer off hard surfaces right after spreading it, and aim sprinklers away from the paving. Rust removers made for pavers work on many of these stains.

## After a storm

After heavy rain or a tropical storm, walk the patio and the pool deck:

- Look for low spots that hold water, or pavers that have settled.
- Check the edges for pavers that shifted outward.
- Clear away sand and debris that washed onto the surface.
- Make sure downspouts and drains are still carrying water away.

One advantage of pavers is that a settled area can be lifted, the base corrected, and the same pavers set back. If you see a problem, call or text the team with your city or ZIP code. To understand what is under the surface, read [what happens before the pavers go down](blog:paver-installation-base-drainage).
`,
    },
    es: {
      title: "Cómo cuidar los adoquines en un clima costero húmedo: guía 2027 de limpieza, arena de juntas y sellado",
      description: "El polen, el moho, las tormentas y el calor del verano dejan huella en los adoquines del condado de Horry. Una rutina sencilla de limpieza, arena de juntas, sellado, manchas y revisión después de tormentas.",
      body: `
Los adoquines necesitan poco mantenimiento, pero no ninguno. En el condado de Horry, el polen de la primavera, los veranos húmedos, los rincones con sombra y las tormentas fuertes dejan su huella. Un poco de atención en cada temporada de 2027 mantiene bonito un patio o el área de la piscina y ayuda a detectar a tiempo los problemas pequeños.

## Cada pocas semanas

- **Barra o sople** las hojas, las agujas de pino y el polen. La basura que se queda sobre los adoquines guarda humedad y puede manchar.
- **Enjuague** con manguera el área de la piscina y la del asador.
- **Limpie pronto los derrames** de grasa, vino y líquidos parecidos, antes de que se absorban.

## Primavera: polen y una limpieza más a fondo

En primavera el polen amarillo de los pinos cubre todo. Enjuáguelo en lugar de dejar que se quede con la lluvia. La primavera también es buen momento para una limpieza más a fondo con un limpiador para adoquines y un cepillo duro.

Si usa una hidrolavadora, mantenga una presión moderada y la boquilla inclinada, y no dispare directo a las juntas. Sacar la arena de las juntas a presión es una de las causas más comunes de que los adoquines se aflojen.

## Verano: moho, algas y hierba

En los meses húmedos, las zonas con sombra y humedad forman una película verde o negra, sobre todo del lado norte de la casa y debajo de los árboles. Un limpiador para algas y moho en adoquines normalmente lo resuelve. Más sol y más ventilación ayudan a que no regrese.

La hierba en las juntas casi siempre significa que falta arena o que hay semillas cayendo en la basura acumulada. Arránquela y luego rellene las juntas.

## Arena de juntas

La arena de las juntas traba los adoquines entre sí. Revísela una o dos veces al año y rellene las juntas si la arena está muy por debajo de la orilla de los adoquines. La arena polimérica es una opción común porque se endurece al mojarse y resiste el lavado. Siga al pie de la letra las instrucciones del producto, porque la película que queda en la superficie es difícil de quitar.

## Sellado: opcional, con pros y contras

Sellar es una opción, no una obligación. Un sellador puede avivar el color, hacer más fácil limpiar las manchas y ayudar a mantener la arena de las juntas. También hay que volver a aplicarlo cada pocos años, y un sellador mal aplicado puede verse opaco o ponerse resbaloso. Pregunte al equipo qué le conviene a sus adoquines antes de sellar. La piedra natural y el porcelanato tienen necesidades distintas a las de los adoquines de concreto.

{{photo D57}}

## Manchas de óxido y de fertilizante

Las manchas anaranjadas muchas veces vienen del fertilizante que se queda sobre los adoquines o del agua de riego con mucho hierro, algo común con agua de pozo. Barra el fertilizante de las superficies duras justo después de esparcirlo y apunte los aspersores lejos del piso. Los removedores de óxido para adoquines quitan muchas de estas manchas.

## Después de una tormenta

Después de una lluvia fuerte o una tormenta tropical, recorra el patio y el área de la piscina:

- Busque zonas bajas que acumulen agua o adoquines que se hayan hundido.
- Revise las orillas por si algún adoquín se recorrió hacia afuera.
- Quite la arena y la basura que el agua haya dejado sobre la superficie.
- Asegúrese de que las bajantes y los drenajes sigan sacando el agua.

Una ventaja de los adoquines es que un área hundida se puede levantar, corregir la base y volver a colocar los mismos adoquines. Si ve algún problema, llame o envíe un mensaje al equipo con su ciudad o código postal. Para entender lo que hay debajo de la superficie, lea [lo que pasa antes de colocar los adoquines](blog:paver-installation-base-drainage).
`,
    },
  },

  {
    slug: "outdoor-lighting-patios-steps-pools",
    date: "2026-12-03",
    service: "outdoor-lighting",
    image: "L20",
    en: {
      title: "Outdoor Lighting for Patios, Steps, and Pool Decks: A 2027 Guide",
      description: "Plan outdoor lighting that makes steps safer and patios usable after dark, with tips on placement, warm light, controls, salt air, and sea turtle rules near the beach.",
      body: `
In a Grand Strand summer, much of the time spent on a patio or pool deck is in the evening, after the heat breaks. Good lighting makes that time safer and more comfortable, and it shows off the hardscape. If you are planning a new patio or pool deck for 2027, the best results come from planning the lighting along with the patio, walls, and steps, not afterward.

## Light what keeps people safe first

Start with the places where someone could trip:

- **Steps and stairs.** Lights in the risers or under the step caps show each edge clearly.
- **Changes in level**, such as where a patio steps down to the lawn or a pool deck.
- **Paths** from the house to the patio, the pool, the driveway, or a dock.

Once those are covered, add light that sets the mood: seat walls, columns, fire features, plants, and trees.

## Build fixtures into the hardscape

Lights in wall caps, step risers, columns, and pavers are easiest to install while those are being built, because the wiring can run through the wall or under the base before everything is closed up. Adding them later is sometimes possible, but it depends on how the wall or steps were built.

## Choose warm, soft light

- **Warm white**, around 2700K to 3000K, is the most common choice for outdoor living spaces. It feels inviting and looks good on stone and pavers.
- **Avoid glare.** Aim light down and away from eyes, and choose fixtures that hide the bulb.
- **Use less than you think.** A few well-placed lights look better than a bright, flat wash.
- **Color-changing lights** are an option for seat walls if you want them for parties or holidays.

## Power, controls, and coastal conditions

Most landscape and hardscape lighting runs on low voltage through a transformer that plugs into an outdoor outlet. Timers, photocells that turn the lights on at dusk, and app or smart-home controls are all options. Any new outlet or circuit should be installed by a licensed electrician. Installed low-voltage lights typically run about $150 to $300 each, including a share of the transformer and wiring.

Near the coast, salt air is hard on metal. Ask about fixtures rated for wet locations and made from materials that resist corrosion, such as brass, copper, or high-quality composites.

{{photo L08}}

## Oceanfront homes: sea turtle lighting rules

If your home faces the beach, check the local sea turtle lighting rules before adding exterior lights. Several beachfront communities along the Grand Strand limit lights that can be seen from the beach during nesting season, because artificial light confuses nesting turtles and hatchlings. The rules vary by town, so check with your city or county.

## Lighting around the pool

Around a pool, light the steps, the path from the house, and the edges of the deck where people walk. Lights in seat walls, columns, and fire features add warmth without glaring off the water. Lights inside the pool are part of the pool equipment, so coordinate them with your pool contractor.

See examples in the [outdoor lighting gallery](portfolio:outdoor-lighting), or learn more about the team's [outdoor lighting](service:outdoor-lighting) work. If you are planning a [fire pit or outdoor kitchen](blog:fire-pit-outdoor-kitchen-planning), plan the lighting at the same time.
`,
    },
    es: {
      title: "Iluminación exterior para patios, escalones y áreas de piscina: guía 2027",
      description: "Planee una iluminación exterior que haga más seguros los escalones y permita usar el patio de noche, con consejos de ubicación, luz cálida, controles, aire salino y reglas por las tortugas marinas cerca de la playa.",
      body: `
En un verano del Grand Strand, buena parte del tiempo en el patio o junto a la piscina se pasa por la tarde y la noche, cuando baja el calor. Una buena iluminación hace ese tiempo más seguro y más cómodo, y luce el trabajo de piedra y adoquín. Si planea un patio o un área de piscina nueva para 2027, los mejores resultados se logran cuando la iluminación se planea junto con el patio, los muros y los escalones, no después.

## Primero ilumine lo que mantiene segura a la gente

Empiece por los lugares donde alguien podría tropezar:

- **Escalones y escaleras.** Las luces en el frente de cada escalón o debajo de los remates muestran bien cada orilla.
- **Cambios de nivel**, como donde el patio baja al pasto o al área de la piscina.
- **Caminos** de la casa al patio, a la piscina, a la entrada de autos o a un muelle.

Cuando eso esté cubierto, agregue luz que dé ambiente: muros para sentarse, columnas, fogateros, plantas y árboles.

## Integre las lámparas al construir

Las luces en los remates de los muros, en los escalones, en las columnas y en los adoquines son más fáciles de instalar mientras se construyen, porque el cableado puede pasar por dentro del muro o debajo de la base antes de cerrarlo todo. Agregarlas después a veces se puede, pero depende de cómo se construyeron el muro o los escalones.

## Elija una luz cálida y suave

- **Blanco cálido**, alrededor de 2700K a 3000K, es la opción más común para espacios exteriores. Se siente acogedor y se ve bien sobre la piedra y los adoquines.
- **Evite el deslumbramiento.** Dirija la luz hacia abajo y lejos de los ojos, y elija lámparas que escondan el foco.
- **Use menos de lo que cree.** Unas cuantas luces bien colocadas se ven mejor que mucha luz plana.
- **Las luces que cambian de color** son una opción para los muros si las quiere para fiestas o días festivos.

## Electricidad, controles y el clima de la costa

La mayor parte de la iluminación de jardín y de patio funciona con bajo voltaje, mediante un transformador que se conecta a un enchufe exterior. Los temporizadores, las fotoceldas que encienden las luces al atardecer y los controles por aplicación o de casa inteligente son opciones. Cualquier enchufe o circuito nuevo lo debe instalar un electricista con licencia. Cada luz de bajo voltaje instalada suele costar entre $150 y $300, incluida una parte del transformador y el cableado.

Cerca de la costa, el aire salino daña el metal. Pregunte por lámparas aptas para lugares mojados y hechas de materiales que resisten la corrosión, como latón, cobre o materiales compuestos de buena calidad.

{{photo L08}}

## Casas frente al mar: reglas de iluminación por las tortugas marinas

Si su casa da a la playa, revise las reglas locales de iluminación por las tortugas marinas antes de agregar luces exteriores. Varias comunidades frente al mar en el Grand Strand limitan las luces que se ven desde la playa durante la temporada de anidación, porque la luz artificial desorienta a las tortugas que anidan y a las crías. Las reglas cambian según el pueblo, así que consulte con su ciudad o condado.

## Iluminación alrededor de la piscina

Alrededor de una piscina, ilumine los escalones, el camino desde la casa y las orillas del piso por donde camina la gente. Las luces en los muros para sentarse, las columnas y los fogateros dan calidez sin reflejarse de forma molesta en el agua. Las luces dentro de la piscina son parte del equipo de la piscina, así que coordínelas con su contratista de piscinas.

Vea ejemplos en la [galería de iluminación exterior](portfolio:outdoor-lighting), o conozca más del trabajo del equipo en [iluminación exterior](service:outdoor-lighting). Si está planeando un [fogatero o una cocina exterior](blog:fire-pit-outdoor-kitchen-planning), planee la iluminación al mismo tiempo.
`,
    },
  },

  {
    slug: "travertine-natural-stone-pool-walkway",
    date: "2026-12-03",
    service: "natural-stone",
    image: "N41",
    en: {
      title: "Travertine and Natural Stone in 2027: What Homeowners Ask About Pool Decks and Walkways",
      description: "Is travertine a good choice for a pool deck in South Carolina? Answers about heat, finishes, sealing, salt water, patterns, and natural stone walkways.",
      body: `
Travertine and other natural stones are a favorite around pools and entries at coastal homes. Every piece is a little different, and the light colors suit the setting. Here are answers to the questions homeowners ask most often before choosing natural stone for a 2027 project.

## Does travertine stay cool around a pool?

Travertine has a reputation for staying more comfortable underfoot than many other paving materials, and light-colored stone in general reflects more sun than dark surfaces. It still warms up in direct afternoon sun, so if your deck gets full sun, choose a light color and walk on a sample in the sun before you decide.

## Is travertine slippery when wet?

It depends on the finish. **Tumbled** travertine has a textured surface and softened edges, and it is the usual choice for pool decks. **Brushed** finishes also have some texture. **Honed** stone is smoother, and **polished** stone is meant for indoor floors and does not belong around a pool.

## Filled or unfilled?

Travertine naturally has small holes and pits. In **filled** travertine those holes are filled at the factory for a smoother surface. In **unfilled** travertine they are left open for a more natural, rustic texture. Ask which type you are being offered and how each will look and wear around your pool.

## Does natural stone need sealing?

Natural stone is porous, so sealing is often recommended to help it resist stains and to make cleaning easier. How often depends on the stone, the sealer, and the exposure. Ask about care when you choose the stone, and if you have a salt-water pool, ask specifically how to protect the stone from salt.

## What patterns are common?

- **French pattern**, also called Versailles: several sizes in a repeating layout, a classic look for pool decks.
- **A single size** laid in straight or offset rows, for a cleaner, more modern look.
- **Borders and coping** in a matching or contrasting stone, to frame the pool or the walkway.

{{photo N33}}

## Can travertine go over an existing concrete deck?

Sometimes. It depends on the condition and height of the existing slab, how the new surface will meet the doors and the pool coping, and the drainage. The team can look at the area and talk through the options.

## What about walkways and entries?

Natural stone works well for front walks, garden paths, and steps, and it can tie the entry to a stone pool deck in the back. Plan the borders, step edges, and lighting with the stone so the transitions look finished.

## Travertine or porcelain?

From a distance the two can look alike. Travertine offers natural variation and a softer, traditional look. Porcelain offers a consistent look, very low water absorption, and little need for sealing. Installed, travertine runs about $18 to $30 per square foot on the South Carolina coast, and porcelain about $22 to $35. Read our guide to [porcelain pavers for coastal homes](blog:porcelain-pavers-coastal-homes) to compare.

Browse the [natural stone gallery](portfolio:natural-stone) for travertine and stone projects, see the [natural stone](service:natural-stone) service, and call or text the team with your city or ZIP code.
`,
    },
    es: {
      title: "Travertino y piedra natural en 2027: lo que más preguntan los propietarios sobre piscinas y caminos",
      description: "¿El travertino es buena opción para el área de la piscina en Carolina del Sur? Respuestas sobre calor, acabados, sellado, agua salada, diseños y caminos de piedra natural.",
      body: `
El travertino y otras piedras naturales son de los favoritos alrededor de las piscinas y en las entradas de las casas de la costa. Cada pieza es un poco distinta, y los colores claros van bien con el entorno. Estas son las respuestas a lo que más preguntan los propietarios antes de elegir piedra natural para un proyecto en 2027.

## ¿El travertino se mantiene fresco junto a la piscina?

El travertino tiene fama de sentirse más cómodo al pisarlo que muchos otros materiales, y en general la piedra clara refleja más el sol que las superficies oscuras. Aun así se calienta con el sol directo de la tarde, así que si el área de su piscina recibe sol todo el día, elija un color claro y camine sobre una muestra al sol antes de decidir.

## ¿El travertino resbala mojado?

Depende del acabado. El travertino **envejecido** (tumbled) tiene una superficie con textura y orillas suavizadas, y es la opción habitual para piscinas. El acabado **cepillado** también tiene algo de textura. La piedra **apomazada** (honed) es más lisa, y la piedra **pulida** está hecha para pisos interiores y no debe ir junto a una piscina.

## ¿Rellenado o sin rellenar?

El travertino tiene de forma natural pequeños agujeros y poros. En el travertino **rellenado**, esos agujeros se rellenan en la fábrica para dejar una superficie más lisa. En el travertino **sin rellenar** se dejan abiertos para una textura más natural y rústica. Pregunte cuál le están ofreciendo y cómo se verá y se desgastará cada uno junto a su piscina.

## ¿La piedra natural necesita sellado?

La piedra natural es porosa, así que muchas veces se recomienda sellarla para que resista las manchas y sea más fácil de limpiar. Cada cuánto depende de la piedra, del sellador y de qué tan expuesta esté. Pregunte por el cuidado al elegir la piedra, y si tiene una piscina de agua salada, pregunte específicamente cómo protegerla de la sal.

## ¿Qué diseños son comunes?

- **Patrón francés**, también llamado Versalles: varios tamaños en un acomodo que se repite, un estilo clásico para piscinas.
- **Un solo tamaño** colocado en hileras rectas o desfasadas, para un aspecto más limpio y moderno.
- **Bordes y remates** en una piedra igual o de otro color, para enmarcar la piscina o el camino.

{{photo N33}}

## ¿Se puede poner travertino sobre un piso de concreto existente?

A veces. Depende del estado y la altura de la losa actual, de cómo se unirá la nueva superficie con las puertas y con el remate de la piscina, y del drenaje. El equipo puede revisar el área y explicarle las opciones.

## ¿Y para caminos y entradas?

La piedra natural funciona bien en caminos de entrada, senderos de jardín y escalones, y puede unir la entrada con un área de piscina de piedra en la parte de atrás. Planee los bordes, las orillas de los escalones y la iluminación junto con la piedra para que las uniones se vean terminadas.

## ¿Travertino o porcelanato?

De lejos pueden parecerse. El travertino ofrece variación natural y un aspecto más suave y tradicional. El porcelanato ofrece un aspecto uniforme, absorbe muy poca agua y casi no necesita sellado. Instalado, el travertino cuesta aproximadamente $18 a $30 por pie cuadrado en la costa de Carolina del Sur, y el porcelanato $22 a $35. Lea nuestra guía de [adoquines de porcelanato para casas en la costa](blog:porcelain-pavers-coastal-homes) para compararlos.

Vea la [galería de piedra natural](portfolio:natural-stone) con proyectos de travertino y piedra, conozca el servicio de [piedra natural](service:natural-stone), y llame o envíe un mensaje al equipo con su ciudad o código postal.
`,
    },
  },
];
