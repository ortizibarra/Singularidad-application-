<!DOCTYPE html>
<html lang="es" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Singularidad & Superinteligencia: Edición C</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Fuentes: Fraunces y DM Sans -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..800;1,9..40,300..800&family=Fraunces:opsz,wght@9..144,500;9..144,700;9..144,800&display=swap" rel="stylesheet">
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        serif: ['Fraunces', 'serif'],
                        sans: ['DM Sans', 'sans-serif'],
                    },
                    colors: {
                        terracotta: '#e05a47',
                        tealdeep: '#0f4c5c',
                        sand: '#f7f3eb',
                        ink: '#17191c'
                    }
                }
            }
        }
    </script>

    <style>
        /* Paleta cálida tipo revista científica contemporánea (arena, tinta profunda, terracota y azul petróleo) */
        body {
            background-color: #f7f3eb;
            color: #17191c;
        }

        .paper-card {
            background: #ffffff;
            border: 1px solid rgba(23, 25, 28, 0.1);
            box-shadow: 0 10px 30px -15px rgba(15, 76, 92, 0.12);
        }

        /* Reglas optimizadas para exportar / guardar como .PDF */
        @media print {
            body {
                background: #ffffff !important;
                color: #111827 !important;
            }
            .no-print {
                display: none !important;
            }
            .paper-card {
                box-shadow: none !important;
                border: 1px solid #cbd5e1 !important;
                break-inside: avoid;
            }
            .print-header {
                display: block !important;
            }
        }
    </style>
</head>
<body class="antialiased selection:bg-terracotta selection:text-white">

    <!-- Aviso flotante (sin alert) -->
    <div id="aviso-flotante" class="fixed bottom-5 right-5 z-50 transition-all duration-300 opacity-0 translate-y-8 pointer-events-none no-print">
        <div class="bg-ink text-sand px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-sm font-medium border border-white/15">
            <i class="fa-solid fa-circle-check text-terracotta"></i>
            <span id="aviso-texto">Listo</span>
        </div>
    </div>

    <!-- Barra superior -->
    <header class="sticky top-0 z-40 bg-sand/90 backdrop-blur-md border-b border-ink/10 no-print">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <a href="#" class="flex items-center gap-2.5">
                <span class="w-9 h-9 rounded-full bg-tealdeep text-sand flex items-center justify-center text-sm font-bold">
                    <i class="fa-solid fa-compass-drafting"></i>
                </span>
                <span class="font-serif font-bold text-lg text-ink tracking-tight">Cuaderno<span class="text-terracotta">AI</span></span>
            </a>

            <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-ink/75">
                <a href="#esencia" class="hover:text-terracotta transition">Esencia</a>
                <a href="#calculadora-salto" class="hover:text-terracotta transition">Salto Cognitivo</a>
                <a href="#postura-musk" class="hover:text-terracotta transition">Elon Musk</a>
                <a href="#guion-avatar" class="hover:text-terracotta transition">Guion Video</a>
                <a href="#fuentes-pdf" class="hover:text-terracotta transition">Fuentes</a>
            </nav>

            <button onclick="imprimirPDF()" class="bg-terracotta hover:bg-[#c84a38] text-white font-semibold px-4 py-2 rounded-full text-xs sm:text-sm transition flex items-center gap-2 cursor-pointer shadow-md">
                <i class="fa-solid fa-file-pdf"></i>
                <span>Guardar en PDF</span>
            </button>
        </div>
    </header>

    <!-- Encabezado exclusivo al exportar a PDF -->
    <div class="hidden print-header max-w-4xl mx-auto pt-8 pb-4 border-b border-slate-300 mb-6 px-4">
        <p class="text-xs uppercase tracking-widest text-slate-500 font-semibold">Investigación • Singularidad y Superinteligencia</p>
        <h1 class="font-serif text-3xl font-bold mt-1">La Superinteligencia en la Era de la Singularidad</h1>
        <p class="text-sm text-slate-600 mt-1">Síntesis de automejora recursiva, contexto tecnológico y fuentes bibliográficas.</p>
    </div>

    <!-- Portada -->
    <section class="py-14 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div class="lg:col-span-7 space-y-6">
                <span class="inline-block px-3.5 py-1 rounded-full bg-tealdeep/10 text-tealdeep text-xs font-bold uppercase tracking-wider">
                    Ensayo & Síntesis Multimedia
                </span>

                <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink leading-[1.08]">
                    La Superinteligencia en la Era de la <span class="text-terracotta italic">Singularidad</span>
                </h1>

                <p class="text-base sm:text-lg text-ink/80 leading-relaxed">
                    Imagina el momento en que la Inteligencia Artificial deja de ser una simple herramienta programada por nosotros y se vuelve tan avanzada que puede <strong>mejorarse a sí misma sin ayuda humana</strong>, dando lugar a una <strong>Superinteligencia</strong> millones de veces más lista que todas las mentes de la Tierra juntas.
                </p>

                <div class="flex flex-wrap gap-3 pt-2 no-print">
                    <a href="#esencia" class="px-6 py-3 rounded-full bg-tealdeep hover:bg-[#0b3945] text-white font-semibold text-sm transition flex items-center gap-2">
                        <span>Comenzar lectura</span>
                        <i class="fa-solid fa-arrow-right text-xs"></i>
                    </a>
                    <a href="#guion-avatar" class="px-6 py-3 rounded-full paper-card hover:bg-white/80 text-ink font-semibold text-sm transition flex items-center gap-2">
                        <i class="fa-solid fa-microphone text-terracotta"></i>
                        <span>Guion Avatar (≤ 2 min)</span>
                    </a>
                </div>
            </div>

            <div class="lg:col-span-5">
                <div class="paper-card rounded-3xl p-6 sm:p-8 space-y-5">
                    <div class="flex items-center justify-between border-b border-ink/10 pb-4">
                        <span class="text-xs font-bold uppercase tracking-wider text-tealdeep">Puntos Clave</span>
                        <i class="fa-solid fa-sparkles text-terracotta"></i>
                    </div>
                    <div class="space-y-4 text-sm text-ink/80">
                        <div class="flex gap-3">
                            <span class="font-serif font-bold text-terracotta text-lg">01</span>
                            <p><strong>De herramienta a creador:</strong> la IA pasa de ejecutar órdenes humanas a rediseñar su propia arquitectura.</p>
                        </div>
                        <div class="flex gap-3">
                            <span class="font-serif font-bold text-terracotta text-lg">02</span>
                            <p><strong>Escala superhumana:</strong> una Superinteligencia multiplica por millones la capacidad de resolver problemas.</p>
                        </div>
                        <div class="flex gap-3">
                            <span class="font-serif font-bold text-terracotta text-lg">03</span>
                            <p><strong>Debate actual:</strong> líderes como Elon Musk sostienen que este avance ya ha llegado.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 1. Esencia del Tema -->
    <section id="esencia" class="py-14 sm:py-20 bg-white/60 border-y border-ink/10">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-2xl mb-10">
                <span class="text-terracotta text-xs font-bold uppercase tracking-widest">01 • Concepto</span>
                <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink mt-1">¿Qué cambia en la Singularidad?</h2>
                <p class="text-ink/75 mt-2 text-sm sm:text-base">
                    Cuando el ciclo de mejora de una inteligencia artificial ocurre a velocidad digital y sin depender de programación humana directa, las reglas del progreso cambian de raíz.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="paper-card rounded-2xl p-6">
                    <div class="w-10 h-10 rounded-xl bg-tealdeep/10 text-tealdeep flex items-center justify-center mb-4">
                        <i class="fa-solid fa-code"></i>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-ink mb-2">Programación Humana</h3>
                    <p class="text-sm text-ink/75 leading-relaxed">
                        En la etapa convencional, personas diseñan algoritmos, eligen datos y ajustan modelos. El ritmo de evolución está limitado por equipos humanos y ciclos de prueba.
                    </p>
                </div>

                <div class="paper-card rounded-2xl p-6">
                    <div class="w-10 h-10 rounded-xl bg-terracotta/15 text-terracotta flex items-center justify-center mb-4">
                        <i class="fa-solid fa-repeat"></i>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-ink mb-2">Automejora Autónoma</h3>
                    <p class="text-sm text-ink/75 leading-relaxed">
                        Si el sistema es capaz de investigar, escribir y validar mejoras sobre sí mismo sin ayuda humana, cada versión acelera aún más la creación de la siguiente.
                    </p>
                </div>

                <div class="paper-card rounded-2xl p-6">
                    <div class="w-10 h-10 rounded-xl bg-tealdeep/10 text-tealdeep flex items-center justify-center mb-4">
                        <i class="fa-solid fa-globe"></i>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-ink mb-2">Superinteligencia</h3>
                    <p class="text-sm text-ink/75 leading-relaxed">
                        Una mente artificial millones de veces más lista que todas las mentes de la Tierra juntas, con impacto transversal en ciencia, economía, ética y supervivencia.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- 2. Selector Interactivo de Escala -->
    <section id="calculadora-salto" class="py-14 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 no-print">
        <div class="mb-8">
            <span class="text-tealdeep text-xs font-bold uppercase tracking-widest">02 • Simulación</span>
            <h2 class="font-serif text-3xl font-bold text-ink mt-1">Explorador de Velocidad de Mejora</h2>
            <p class="text-sm text-ink/75 mt-1">Ajusta el nivel de autonomía para observar el cambio en el ritmo de avance.</p>
        </div>

        <div class="paper-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
                <div class="flex justify-between items-center mb-2">
                    <label for="rango-autonomia" class="text-sm font-semibold text-ink">Nivel de Automejora sin Ayuda Humana</label>
                    <span id="etiqueta-nivel" class="text-sm font-bold text-terracotta">Nivel 1: Herramienta Asistida</span>
                </div>
                <input type="range" id="rango-autonomia" min="1" max="5" value="1" class="w-full h-2.5 bg-sand rounded-lg appearance-none cursor-pointer accent-terracotta border border-ink/15">
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div class="p-4 rounded-2xl bg-sand">
                    <span class="text-xs uppercase font-bold text-ink/60 block">Rol Humano</span>
                    <span id="dato-rol" class="text-base font-bold text-ink mt-1 block">Diseñador y Operador</span>
                </div>
                <div class="p-4 rounded-2xl bg-sand">
                    <span class="text-xs uppercase font-bold text-ink/60 block">Ritmo de Cambio</span>
                    <span id="dato-ritmo" class="text-base font-bold text-tealdeep mt-1 block">Gradual</span>
                </div>
                <div class="p-4 rounded-2xl bg-sand">
                    <span class="text-xs uppercase font-bold text-ink/60 block">Escala Intelectual</span>
                    <span id="dato-escala" class="text-base font-bold text-terracotta mt-1 block">Especializada</span>
                </div>
            </div>

            <p id="texto-detalle" class="text-sm sm:text-base text-ink/80 leading-relaxed bg-sand/70 p-4 rounded-2xl border border-ink/10">
                La IA responde a instrucciones y apoya tareas específicas, pero depende de los humanos para su evolución estructural.
            </p>
        </div>
    </section>

    <!-- 3. Elon Musk y el Avance Actual -->
    <section id="postura-musk" class="py-14 sm:py-20 bg-tealdeep text-sand">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <span class="text-amber-300 text-xs font-bold uppercase tracking-widest">03 • Perspectiva Actual</span>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold text-white mt-1 mb-6">Elon Musk y la afirmación de que este avance ha llegado</h2>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <div class="space-y-4 text-sand/90 text-sm sm:text-base leading-relaxed">
                    <p>
                        Según empresarios tecnológicos como <strong>Elon Musk</strong>, el avance hacia la Singularidad y la Superinteligencia ya está en marcha. El crecimiento acelerado del cómputo, la capacidad de los modelos para razonar y generar código, y la competencia global por escalar sistemas inteligentes hacen que este fenómeno deje de ser una hipótesis lejana.
                    </p>
                    <p>
                        Al mismo tiempo, sostener que este avance ha llegado implica asumir una doble responsabilidad: acelerar soluciones científicas y tecnológicas sin descuidar la seguridad y el alineamiento con la humanidad.
                    </p>
                </div>

                <div class="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 space-y-3 text-sm">
                    <h3 class="font-serif text-lg font-bold text-white">Claves del debate contemporáneo</h3>
                    <p class="text-sand/85">• <strong>Aceleración del cómputo:</strong> mayor capacidad de procesamiento y entrenamiento continuo.</p>
                    <p class="text-sand/85">• <strong>Autonomía creciente:</strong> sistemas capaces de resolver tareas complejas con menor supervisión.</p>
                    <p class="text-sand/85">• <strong>Alineamiento:</strong> garantizar que una inteligencia superior actúe en beneficio humano.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 4. Guion para Video con Voz Clonada y Avatar (Máx. 2 Minutos) -->
    <section id="guion-avatar" class="py-14 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 no-print">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
                <span class="text-terracotta text-xs font-bold uppercase tracking-widest">04 • Video con Avatar & Voz Clonada</span>
                <h2 class="font-serif text-3xl font-bold text-ink mt-1">Guion para Presentación (Máx. 2 Minutos)</h2>
                <p class="text-xs sm:text-sm text-ink/70 mt-1">
                    Duración estimada: ~1 minuto 40 segundos. Ideal para combinar con imágenes, videos y recursos multimedia.
                </p>
            </div>
            <button onclick="copiarGuionC()" class="bg-tealdeep hover:bg-[#0b3945] text-white font-semibold px-4 py-2.5 rounded-full text-xs sm:text-sm transition flex items-center gap-2 self-start sm:self-auto cursor-pointer">
                <i class="fa-regular fa-copy"></i>
                <span>Copiar Guion</span>
            </button>
        </div>

        <div id="bloque-guion-c" class="paper-card rounded-3xl p-6 sm:p-8 space-y-4 text-sm sm:text-base text-ink/85 leading-relaxed">
            <p><strong class="text-terracotta">[0:00 - 0:25]</strong> Imagina el momento en que la Inteligencia Artificial deja de ser una simple herramienta programada por nosotros y empieza a mejorarse a sí misma sin ayuda humana. Ese instante es la Singularidad.</p>
            <p><strong class="text-terracotta">[0:25 - 0:55]</strong> Con cada ciclo de automejora, la IA puede volverse más rápida y capaz, dando paso a una Superinteligencia millones de veces más lista que todas las mentes de la Tierra juntas.</p>
            <p><strong class="text-terracotta">[0:55 - 1:25]</strong> Empresarios tecnológicos como Elon Musk afirman que este avance ya ha llegado. Esto abre puertas enormes en ciencia y tecnología, pero también nos obliga a cuidar que siga alineada con las personas.</p>
            <p><strong class="text-terracotta">[1:25 - 1:40]</strong> Comprender este cambio hoy nos ayuda a prepararnos y aprovecharlo con criterio.</p>
        </div>
    </section>

    <!-- 5. Fuentes de Información (Incluido en PDF) -->
    <section id="fuentes-pdf" class="py-14 sm:py-20 bg-white/60 border-t border-ink/10">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="mb-8">
                <span class="text-tealdeep text-xs font-bold uppercase tracking-widest">05 • Referencias</span>
                <h2 class="font-serif text-3xl font-bold text-ink mt-1">Fuentes de Información</h2>
                <p class="text-xs sm:text-sm text-ink/70 mt-1">Incluidas al guardar este documento en formato .PDF.</p>
            </div>

            <ul class="space-y-3 text-sm text-ink/85">
                <li class="paper-card p-4 rounded-2xl">
                    <strong>1.</strong> Bostrom, N. (2014). <em>Superintelligence: Paths, Dangers, Strategies</em>. Oxford University Press.
                </li>
                <li class="paper-card p-4 rounded-2xl">
                    <strong>2.</strong> Vinge, V. (1993). <em>The Coming Technological Singularity</em>. NASA / Vision-21 Symposium.
                </li>
                <li class="paper-card p-4 rounded-2xl">
                    <strong>3.</strong> Kurzweil, R. (2005 / 2024). <em>The Singularity Is Near</em> y <em>The Singularity Is Nearer</em>. Viking.
                </li>
                <li class="paper-card p-4 rounded-2xl">
                    <strong>4.</strong> Good, I. J. (1965). <em>Speculations Concerning the First Ultraintelligent Machine</em>. Advances in Computers.
                </li>
                <li class="paper-card p-4 rounded-2xl">
                    <strong>5.</strong> Musk, E. & reportes sobre evolución de la IA, cómputo y Superinteligencia (2024–2026).
                </li>
            </ul>
        </div>
    </section>

    <footer class="py-8 text-center text-xs text-ink/60 no-print">
        La Superinteligencia en la Era de la Singularidad • Edición C
    </footer>

    <script>
        function mostrarAviso(msg) {
            const box = document.getElementById('aviso-flotante');
            const txt = document.getElementById('aviso-texto');
            txt.textContent = msg;
            box.classList.remove('opacity-0', 'translate-y-8');
            setTimeout(() => {
                box.classList.add('opacity-0', 'translate-y-8');
            }, 3000);
        }

        function imprimirPDF() {
            mostrarAviso('Preparando vista para guardar en .PDF...');
            setTimeout(() => {
                window.print();
            }, 350);
        }

        function copiarGuionC() {
            const texto = document.getElementById('bloque-guion-c').innerText;
            const area = document.createElement('textarea');
            area.value = texto;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            try {
                document.execCommand('copy');
                mostrarAviso('Guion copiado correctamente.');
            } catch (err) {
                mostrarAviso('No se pudo copiar el guion.');
            }
            document.body.removeChild(area);
        }

        const niveles = [
            {
                etiqueta: "Nivel 1: Herramienta Asistida",
                rol: "Diseñador y Operador",
                ritmo: "Gradual",
                escala: "Especializada",
                detalle: "La IA responde a instrucciones y apoya tareas específicas, pero depende de los humanos para su evolución estructural."
            },
            {
                etiqueta: "Nivel 2: Co-diseño Acelerado",
                rol: "Supervisor Principal",
                ritmo: "Acelerado",
                escala: "Multitarea",
                detalle: "La IA propone mejoras de código y experimentos, reduciendo el tiempo necesario para cada iteración."
            },
            {
                etiqueta: "Nivel 3: Automejora Parcial",
                rol: "Director de Objetivos",
                ritmo: "Muy Rápido",
                escala: "General (AGI)",
                detalle: "El sistema optimiza partes clave de su propio funcionamiento sin requerir programación manual constante."
            },
            {
                etiqueta: "Nivel 4: Bucle Recursivo",
                rol: "Observador Crítico",
                ritmo: "Exponencial",
                escala: "Pre-Superinteligencia",
                detalle: "La IA mejora su propia arquitectura de forma repetida, multiplicando su capacidad a velocidad digital."
            },
            {
                etiqueta: "Nivel 5: Singularidad / ASI",
                rol: "Coexistencia y Gobernanza",
                ritmo: "Disruptivo",
                escala: "Millones de veces mayor",
                detalle: "Surge una Superinteligencia capaz de superar millones de veces la capacidad combinada de las mentes humanas."
            }
        ];

        document.getElementById('rango-autonomia').addEventListener('input', (e) => {
            const n = niveles[parseInt(e.target.value) - 1];
            document.getElementById('etiqueta-nivel').textContent = n.etiqueta;
            document.getElementById('dato-rol').textContent = n.rol;
            document.getElementById('dato-ritmo').textContent = n.ritmo;
            document.getElementById('dato-escala').textContent = n.escala;
            document.getElementById('texto-detalle').textContent = n.detalle;
        });
    </script>
</body>
</html>