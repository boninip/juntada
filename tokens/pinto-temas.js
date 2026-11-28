/* pinto-temas.js v3.1 «editorial sobrio» + temáticas (ochentas, noventas, rock, futbol, perrito; ver propuesta de migración) · PROPUESTA (28/11/2026), pendiente de aprobación de Pau para todo el ecosistema.
 * Cambios vs v1: sin sticker ni confeti (confeti queda como función vacía por compatibilidad), escenas de línea fina, frases más sobrias, render sin frase inicial vacía.
 * Uso: PintoTemas.render(contenedor, {tema, titulo, kicker, respuesta, asistentes, conteo, onResponder})
 * respuesta: 'voy' | 'aun_no_se' | 'no_voy' | null. El servidor sigue siendo la autoridad: esto solo pinta.
 */
(function (global) {
  'use strict';
  var TEMAS = {
 "cumple": {
  "nombre": "Cumple",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-5 14Q150 56 305 14\" opacity=\"0.8\"/><path d=\"M17 22L33 22L25 38Z\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><path d=\"M62 36L78 36L70 52Z\" fill=\"currentColor\" fill-opacity=\"0.55\" stroke=\"none\"/><path d=\"M107 34L123 34L115 50Z\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><path d=\"M137 35L153 35L145 51Z\" fill=\"currentColor\" fill-opacity=\"0.55\" stroke=\"none\"/><path d=\"M167 34L183 34L175 50Z\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><path d=\"M212 36L228 36L220 52Z\" fill=\"currentColor\" fill-opacity=\"0.55\" stroke=\"none\"/><path d=\"M257 22L273 22L265 38Z\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><path d=\"M52 88v8M48 92h8\" opacity=\"0.7\" stroke-width=\"1.1\"/><path d=\"M250 79v10M245 84h10\" opacity=\"0.7\" stroke-width=\"1.1\"/><circle cx=\"86\" cy=\"60\" r=\"2\" opacity=\"0.6\"/><circle cx=\"226\" cy=\"64\" r=\"2\" opacity=\"0.6\"/><path d=\"M96 126V98H204V126Z\" fill=\"currentColor\" fill-opacity=\"0.32\" stroke=\"none\"/><path d=\"M116 98V76H184V98Z\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke=\"none\"/><path d=\"M96 98q10 9 20 0t17 0t17 0t17 0t17 0t17 0\" opacity=\"0.9\"/><path d=\"M116 76q10 8 17 0t17 0t17 0t17 0\" opacity=\"0.9\"/><path d=\"M136 76V62\"/><path d=\"M136 52c-4 5-4 8 0 10 4-2 4-5 0-10z\" fill=\"currentColor\" fill-opacity=\"0.85\" stroke=\"none\"/><path d=\"M150 76V62\"/><path d=\"M150 52c-4 5-4 8 0 10 4-2 4-5 0-10z\" fill=\"currentColor\" fill-opacity=\"0.85\" stroke=\"none\"/><path d=\"M164 76V62\"/><path d=\"M164 52c-4 5-4 8 0 10 4-2 4-5 0-10z\" fill=\"currentColor\" fill-opacity=\"0.85\" stroke=\"none\"/><path d=\"M76 126H224\" opacity=\"0.8\"/></svg>",
  "frase": {
   "inicio": "Una tarde para festejar.",
   "voy": "Anotado. Nos vemos para brindar.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Lástima. Te mandamos un abrazo."
  }
 },
 "asado": {
  "nombre": "Asado",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M150 24C178 54 190 80 172 110 162 100 156 94 150 90 144 100 138 106 128 110 110 80 122 54 150 24Z\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"none\"/><path d=\"M150 52C166 74 169 92 158 110 153 104 150 102 150 102 147 104 145 106 142 110 132 94 136 74 150 52Z\" fill=\"currentColor\" fill-opacity=\"0.55\" stroke=\"none\"/><path d=\"M150 80C157 90 158 98 153 108 150 105 150 105 147 108 142 98 144 90 150 80Z\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><path d=\"M60 112H240V118H60Z\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke=\"none\"/><path d=\"M60 124H240V130H60Z\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke=\"none\"/><path d=\"M72 112V132H78V112ZM222 112V132H228V112Z\" fill=\"currentColor\" fill-opacity=\"0.6\" stroke=\"none\"/><path d=\"M96 44q-9-9 0-18t0-16\" opacity=\"0.6\"/><path d=\"M206 50q9-9 0-18t0-16\" opacity=\"0.6\"/><circle cx=\"104\" cy=\"70\" r=\"2\" fill=\"currentColor\" fill-opacity=\"0.8\" stroke=\"none\"/><circle cx=\"92\" cy=\"92\" r=\"1.6\" fill=\"currentColor\" fill-opacity=\"0.8\" stroke=\"none\"/><circle cx=\"196\" cy=\"80\" r=\"2\" fill=\"currentColor\" fill-opacity=\"0.8\" stroke=\"none\"/><circle cx=\"210\" cy=\"100\" r=\"1.6\" fill=\"currentColor\" fill-opacity=\"0.8\" stroke=\"none\"/><circle cx=\"118\" cy=\"52\" r=\"1.4\" fill=\"currentColor\" fill-opacity=\"0.8\" stroke=\"none\"/></svg>",
  "frase": {
   "inicio": "El fuego se prende temprano.",
   "voy": "Anotado. Te guardamos un lugar en la mesa.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Te lo perdés. Brindamos por vos."
  }
 },
 "previa": {
  "nombre": "Previa",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M150 0L100 112H200Z\" fill=\"currentColor\" fill-opacity=\"0.07\" stroke=\"none\"/><path d=\"M60 0L20 112H100Z\" fill=\"currentColor\" fill-opacity=\"0.05\" stroke=\"none\"/><path d=\"M240 0L200 112H280Z\" fill=\"currentColor\" fill-opacity=\"0.05\" stroke=\"none\"/><path d=\"M62 24a22 22 0 1 0 18 34a18 18 0 1 1-18-34z\" fill=\"currentColor\" fill-opacity=\"0.65\" stroke=\"none\"/><path d=\"M150 22v8M146 26h8\" opacity=\"0.7\" stroke-width=\"1.1\"/><path d=\"M222 35v10M217 40h10\" opacity=\"0.7\" stroke-width=\"1.1\"/><path d=\"M110 15v6M107 18h6\" opacity=\"0.7\" stroke-width=\"1.1\"/><path d=\"M270 19v6M267 22h6\" opacity=\"0.7\" stroke-width=\"1.1\"/><path d=\"M0 140V100H22V82H44V104H62V72H88V104H108V90H132V106H150V66H182V104H204V86H228V102H250V76H278V104H300V140Z\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><path d=\"M0 140V118H30V106H56V120H92V110H126V122H160V112H196V120H232V108H262V120H300V140Z\" fill=\"currentColor\" fill-opacity=\"0.2\" stroke=\"none\"/><circle cx=\"160\" cy=\"78\" r=\"1.2\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><circle cx=\"170\" cy=\"78\" r=\"1.2\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><circle cx=\"160\" cy=\"88\" r=\"1.2\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><circle cx=\"170\" cy=\"92\" r=\"1.2\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><circle cx=\"66\" cy=\"84\" r=\"1.2\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><circle cx=\"76\" cy=\"92\" r=\"1.2\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><circle cx=\"236\" cy=\"90\" r=\"1.2\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><circle cx=\"242\" cy=\"98\" r=\"1.2\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/></svg>",
  "frase": {
   "inicio": "Un rato antes de salir.",
   "voy": "Anotado. Arrancamos con vos.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Te esperamos en la próxima."
  }
 },
 "playa": {
  "nombre": "Playa",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"214\" cy=\"46\" r=\"22\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke=\"none\"/><circle cx=\"214\" cy=\"46\" r=\"32\" opacity=\"0.35\"/><circle cx=\"214\" cy=\"46\" r=\"42\" opacity=\"0.2\"/><path d=\"M140 44q6-6 12 0q6-6 12 0\" opacity=\"0.8\"/><path d=\"M0 84Q38 72 75 84T150 84T225 84T300 84V140H0Z\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"none\"/><path d=\"M0 100Q38 88 75 100T150 100T225 100T300 100V140H0Z\" fill=\"currentColor\" fill-opacity=\"0.32\" stroke=\"none\"/><path d=\"M0 118Q50 106 100 118T200 118T300 116V140H0Z\" fill=\"currentColor\" fill-opacity=\"0.6\" stroke=\"none\"/><path d=\"M70 122L84 64\" stroke-width=\"1.6\"/><path d=\"M50 72Q82 34 118 68Z\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"none\"/><path d=\"M84 64V52\" stroke-width=\"1.2\"/></svg>",
  "frase": {
   "inicio": "Protector, reposera y buena compañía.",
   "voy": "Anotado. Nos vemos en la arena.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Te mandamos una foto del mar."
  }
 },
 "ruta": {
  "nombre": "Ruta",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"208\" cy=\"40\" r=\"18\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke=\"none\"/><path d=\"M0 88L50 54 96 88 140 62 190 88 240 58 300 88V140H0Z\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"none\"/><path d=\"M0 88H300V140H0Z\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><path d=\"M140 88H160L282 140H18Z\" fill=\"currentColor\" fill-opacity=\"0.6\" stroke=\"none\"/><path d=\"M150 94v8M150 110v12M150 130v10\" opacity=\"0.9\" stroke-width=\"1.8\"/><path d=\"M18 140L140 88M282 140L160 88\" opacity=\"0.8\"/><path d=\"M236 112V84\" stroke-width=\"1.6\"/><path d=\"M224 82h26v12h-26z\" fill=\"currentColor\" fill-opacity=\"0.8\" stroke=\"none\"/></svg>",
  "frase": {
   "inicio": "Cargamos nafta y arrancamos.",
   "voy": "Anotado. Tenés un asiento.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Te traemos algo del camino."
  }
 },
 "montana": {
  "nombre": "Montaña",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"78\" cy=\"38\" r=\"14\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke=\"none\"/><path d=\"M0 124L70 58 120 104 170 42 250 120 300 92V140H0Z\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"none\"/><path d=\"M-10 140L92 68 166 140Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M112 140L204 50 304 140Z\" fill=\"currentColor\" fill-opacity=\"0.62\" stroke=\"none\"/><path d=\"M204 50l-15 17 11-4 5 8 6-8 11 4z\" fill=\"currentColor\" fill-opacity=\"0.95\" stroke=\"none\"/><path d=\"M92 68l-10 12 8-3 4 6 5-6 8 3z\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><path d=\"M30 140l7-22 7 22z\" fill=\"currentColor\" fill-opacity=\"0.85\" stroke=\"none\"/><path d=\"M30 128l7-20 7 20z\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"none\"/><path d=\"M54 140l7-22 7 22z\" fill=\"currentColor\" fill-opacity=\"0.85\" stroke=\"none\"/><path d=\"M54 128l7-20 7 20z\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"none\"/></svg>",
  "frase": {
   "inicio": "Calzado cómodo y abrigo.",
   "voy": "Anotado. Nos vemos en la cumbre.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Te mandamos la vista desde arriba."
  }
 },
 "ochentas": {
  "nombre": "Ochentas",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><defs><mask id=\"ptm\"><rect width=\"300\" height=\"140\" fill=\"#fff\"/><rect y=\"70\" width=\"300\" height=\"3\" fill=\"#000\"/><rect y=\"79\" width=\"300\" height=\"4\" fill=\"#000\"/><rect y=\"88\" width=\"300\" height=\"5\" fill=\"#000\"/></mask></defs><circle cx=\"150\" cy=\"70\" r=\"46\" fill=\"currentColor\" fill-opacity=\".85\" stroke=\"none\" mask=\"url(#ptm)\"/><rect y=\"98\" width=\"300\" height=\"42\" style=\"fill:var(--pt-bg)\" stroke=\"none\"/><path d=\"M0 98H300\" stroke-width=\"1.8\"/><path d=\"M0 106 H300\" opacity=\"0.8\"/><path d=\"M0 116 H300\" opacity=\"0.8\"/><path d=\"M0 130 H300\" opacity=\"0.8\"/><path d=\"M150 98L-60 140\" opacity=\"0.8\"/><path d=\"M150 98L0 140\" opacity=\"0.8\"/><path d=\"M150 98L60 140\" opacity=\"0.8\"/><path d=\"M150 98L110 140\" opacity=\"0.8\"/><path d=\"M150 98L150 140\" opacity=\"0.8\"/><path d=\"M150 98L190 140\" opacity=\"0.8\"/><path d=\"M150 98L240 140\" opacity=\"0.8\"/><path d=\"M150 98L300 140\" opacity=\"0.8\"/><path d=\"M150 98L360 140\" opacity=\"0.8\"/><path d=\"M46 25v10M41 30h10\" opacity=\"0.7\" stroke-width=\"1.1\"/><path d=\"M250 22v8M246 26h8\" opacity=\"0.7\" stroke-width=\"1.1\"/><path d=\"M214 51v6M211 54h6\" opacity=\"0.7\" stroke-width=\"1.1\"/><circle cx=\"90\" cy=\"20\" r=\"1.6\"/><circle cx=\"70\" cy=\"64\" r=\"1.4\"/></svg>",
  "frase": {
   "inicio": "Prendé el neón: arranca la noche.",
   "voy": "Anotado. Nos vemos en la pista.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Qué lástima. Ponemos tu canción igual."
  }
 },
 "noventas": {
  "nombre": "Noventas",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"62\" cy=\"52\" r=\"28\" fill=\"currentColor\" fill-opacity=\"0.22\" stroke=\"none\"/><path d=\"M214 24L262 104H166Z\" fill=\"currentColor\" fill-opacity=\"0.34\" stroke=\"none\"/><path d=\"M116 36h38v38h-38z\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke=\"none\" transform=\"rotate(14 135 55)\"/><path d=\"M28 112q10-14 20 0t20 0t20 0t20 0\" stroke-width=\"2\"/><path d=\"M178 118l10-12 10 12 10-12 10 12 10-12\" stroke-width=\"2\"/><circle cx=\"250\" cy=\"44\" r=\"14\"/><circle cx=\"92\" cy=\"98\" r=\"6\"/><circle cx=\"22\" cy=\"24\" r=\"1.8\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"none\"/><circle cx=\"22\" cy=\"36\" r=\"1.8\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"none\"/><circle cx=\"34\" cy=\"24\" r=\"1.8\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"none\"/><circle cx=\"34\" cy=\"36\" r=\"1.8\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"none\"/><circle cx=\"46\" cy=\"24\" r=\"1.8\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"none\"/><circle cx=\"46\" cy=\"36\" r=\"1.8\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"none\"/><path d=\"M104 96l24 24M128 96l-24 24\" opacity=\"0.8\" stroke-width=\"1.6\"/></svg>",
  "frase": {
   "inicio": "Rebobiná el casete: noche de los 90.",
   "voy": "Anotado. Llevá tu mejor remera de banda.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Te guardamos el pasillo del casete."
  }
 },
 "rock": {
  "nombre": "Rock",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 134H50\" opacity=\"0.4\"/><path d=\"M130 134H170\" opacity=\"0.4\"/><path d=\"M250 134H290\" opacity=\"0.4\"/><path d=\"M170 6L112 82H144L128 134 190 54H154Z\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><rect x=\"26\" y=\"34\" width=\"60\" height=\"80\" rx=\"6\" fill=\"currentColor\" fill-opacity=\".25\" stroke=\"none\"/><rect x=\"26\" y=\"34\" width=\"60\" height=\"80\" rx=\"6\" opacity=\".7\"/><circle cx=\"56\" cy=\"88\" r=\"19\" opacity=\".8\"/><circle cx=\"56\" cy=\"88\" r=\"8\" fill=\"currentColor\" fill-opacity=\".6\" stroke=\"none\"/><circle cx=\"56\" cy=\"50\" r=\"3.5\" fill=\"currentColor\" fill-opacity=\".7\" stroke=\"none\"/><path d=\"M222 56a32 32 0 0 1 0 44M236 44a50 50 0 0 1 0 68M250 32a68 68 0 0 1 0 92\" opacity=\"0.8\" stroke-width=\"1.4\"/><path d=\"M36 115v6M33 118h6\" opacity=\"0.7\" stroke-width=\"1.1\"/><path d=\"M268 15v6M265 18h6\" opacity=\"0.7\" stroke-width=\"1.1\"/></svg>",
  "frase": {
   "inicio": "Se enchufan los amplis.",
   "voy": "Anotado. Guardate la voz para el estribillo.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Te tocamos una por vos."
  }
 },
 "futbol": {
  "nombre": "Fútbol",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 0L64 112H0V60Z\" fill=\"currentColor\" fill-opacity=\"0.07\" stroke=\"none\"/><path d=\"M280 0L236 112H300V60Z\" fill=\"currentColor\" fill-opacity=\"0.07\" stroke=\"none\"/><path d=\"M0 112H300V140H0Z\" fill=\"currentColor\" fill-opacity=\"0.26\" stroke=\"none\"/><path d=\"M0 112H300\" opacity=\"0.8\"/><path d=\"M92 112a58 22 0 0 1 116 0\" opacity=\"0.7\"/><path d=\"M150 112v28\" opacity=\"0.7\"/><circle cx=\"150\" cy=\"64\" r=\"36\" fill=\"currentColor\" fill-opacity=\".14\"/><path d=\"M150 44l16 12-6 19h-20l-6-19z\" fill=\"currentColor\" fill-opacity=\"0.85\" stroke=\"none\"/><path d=\"M150 44V30M166 56l15-5M160 75l10 14M140 75l-10 14M134 56l-15-5\" opacity=\"0.9\"/><path d=\"M181 51a36 36 0 0 1 4 24M119 51a36 36 0 0 0-4 24\" opacity=\"0.5\"/><path d=\"M48 32v8M44 36h8\" opacity=\"0.7\" stroke-width=\"1.1\"/><path d=\"M256 27v6M253 30h6\" opacity=\"0.7\" stroke-width=\"1.1\"/></svg>",
  "frase": {
   "inicio": "Pelota al piso y a jugar.",
   "voy": "Anotado. Sos titular.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Te quedás en el banco. Te guardamos un lugar."
  }
 },
 "perrito": {
  "nombre": "Perrito",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 130H300V140H0Z\" fill=\"currentColor\" fill-opacity=\"0.16\" stroke=\"none\"/><path d=\"M0 130H300\" opacity=\".5\"/><path d=\"M113 40C92 36 82 70 90 102C108 102 122 84 124 52Z\" fill=\"currentColor\" fill-opacity=\"0.7\"/><g transform=\"translate(300 0) scale(-1 1)\"><path d=\"M113 40C92 36 82 70 90 102C108 102 122 84 124 52Z\" fill=\"currentColor\" fill-opacity=\"0.7\"/></g><path d=\"M150 28C184 28 202 52 200 80C198 106 178 120 150 120C122 120 102 106 100 80C98 52 116 28 150 28Z\" fill=\"currentColor\" fill-opacity=\"0.14\" stroke-width=\"1.8\"/><path d=\"M150 30C141 48 141 64 150 78C159 64 159 48 150 30Z\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"none\"/><ellipse cx=\"150\" cy=\"94\" rx=\"28\" ry=\"21\" fill=\"currentColor\" fill-opacity=\"0.1\" stroke-width=\"1\"/><path d=\"M137 82C137 75 163 75 163 82C163 91 155 95 150 95C145 95 137 91 137 82Z\" fill=\"currentColor\" fill-opacity=\"0.95\" stroke=\"none\"/><ellipse cx=\"145\" cy=\"79\" rx=\"4\" ry=\"1.8\" fill=\"var(--pt-bg)\" fill-opacity=\".45\" stroke=\"none\"/><path d=\"M150 95V103M150 103C144 110 135 108 133 101M150 103C156 110 165 108 167 101\"/><path d=\"M144 106C145 120 155 120 156 106Z\" fill=\"currentColor\" fill-opacity=\"0.7\" stroke=\"none\"/><path d=\"M150 108V114\" stroke=\"var(--pt-bg)\" stroke-opacity=\".5\" stroke-width=\"1\"/><circle cx=\"130\" cy=\"64\" r=\"5.2\" fill=\"currentColor\" fill-opacity=\"0.95\" stroke=\"none\"/><circle cx=\"131.6\" cy=\"62.2\" r=\"1.7\" fill=\"var(--pt-bg)\" stroke=\"none\"/><circle cx=\"130\" cy=\"51\" r=\"3.6\" fill=\"currentColor\" fill-opacity=\"0.45\" stroke=\"none\"/><circle cx=\"170\" cy=\"64\" r=\"5.2\" fill=\"currentColor\" fill-opacity=\"0.95\" stroke=\"none\"/><circle cx=\"171.6\" cy=\"62.2\" r=\"1.7\" fill=\"var(--pt-bg)\" stroke=\"none\"/><circle cx=\"170\" cy=\"51\" r=\"3.6\" fill=\"currentColor\" fill-opacity=\"0.45\" stroke=\"none\"/><path d=\"M110 111C132 126 168 126 190 111\" stroke-width=\"5\" opacity=\".9\"/><circle cx=\"150\" cy=\"128\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><circle cx=\"150\" cy=\"126.5\" r=\"1.4\" fill=\"var(--pt-bg)\" stroke=\"none\"/><g transform=\"translate(52 104) rotate(-24)\"><rect x=\"-19\" y=\"-4.5\" width=\"38\" height=\"9\" rx=\"4\" fill=\"currentColor\" fill-opacity=\"0.55\" stroke=\"none\"/><circle cx=\"-21\" cy=\"-5\" r=\"6\" fill=\"currentColor\" fill-opacity=\"0.55\" stroke=\"none\"/><circle cx=\"-21\" cy=\"5\" r=\"6\" fill=\"currentColor\" fill-opacity=\"0.55\" stroke=\"none\"/><circle cx=\"21\" cy=\"-5\" r=\"6\" fill=\"currentColor\" fill-opacity=\"0.55\" stroke=\"none\"/><circle cx=\"21\" cy=\"5\" r=\"6\" fill=\"currentColor\" fill-opacity=\"0.55\" stroke=\"none\"/></g><circle cx=\"252\" cy=\"108\" r=\"15\" fill=\"currentColor\" fill-opacity=\"0.3\"/><path d=\"M239 101C246 108 258 108 265 101M239 115C246 108 258 108 265 115\" opacity=\".7\"/><path d=\"M48 30v8M44 34h8M254 36v6M251 39h6\" opacity=\".6\" stroke-width=\"1.1\"/><circle cx=\"32\" cy=\"66\" r=\"2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><circle cx=\"268\" cy=\"70\" r=\"2.6\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><circle cx=\"84\" cy=\"22\" r=\"1.6\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/></svg>",
  "frase": {
   "inicio": "Una tarde tranqui, de las que mueven la cola.",
   "voy": "Anotado. Venís con buena onda.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Te mandamos un ladrido de cariño."
  }
 },
 "vintage": {
  "nombre": "Vintage",
  "escena": "<svg class=\"pt-escena-svg\" aria-hidden=\"true\" viewBox=\"0 0 300 140\" preserveAspectRatio=\"xMidYMid slice\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"28\" cy=\"26\" r=\"2.2\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><circle cx=\"70\" cy=\"14\" r=\"1.6\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><circle cx=\"112\" cy=\"30\" r=\"2\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><circle cx=\"196\" cy=\"18\" r=\"1.8\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><circle cx=\"238\" cy=\"30\" r=\"2.2\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><circle cx=\"274\" cy=\"14\" r=\"1.6\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><circle cx=\"160\" cy=\"12\" r=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><circle cx=\"20\" cy=\"70\" r=\"1.6\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><circle cx=\"284\" cy=\"64\" r=\"1.8\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"none\"/><g><path d=\"M38 140C34 118 54 102 46 78\" stroke-width=\"1.6\"/><path d=\"M40 122q-14 -8 -22 -2q8 10 22 2z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\"1\"/><path d=\"M46 104q14 -10 22 -2q-8 12 -22 2z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\"1\"/><circle cx=\"46.0\" cy=\"62.5\" r=\"7.0\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke-width=\".9\"/><circle cx=\"55.0\" cy=\"69.1\" r=\"7.0\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke-width=\".9\"/><circle cx=\"51.6\" cy=\"79.6\" r=\"7.0\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke-width=\".9\"/><circle cx=\"40.4\" cy=\"79.6\" r=\"7.0\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke-width=\".9\"/><circle cx=\"37.0\" cy=\"69.1\" r=\"7.0\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke-width=\".9\"/><circle cx=\"46\" cy=\"72\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.95\" stroke=\"none\"/><path d=\"M86 140C84 124 96 116 92 100\" stroke-width=\"1.4\"/><path d=\"M86 128q14 -6 22 -1q-8 7 -22 1z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\"1\"/><circle cx=\"92.0\" cy=\"87.3\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.42\" stroke-width=\".9\"/><circle cx=\"98.3\" cy=\"91.9\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.42\" stroke-width=\".9\"/><circle cx=\"95.9\" cy=\"99.4\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.42\" stroke-width=\".9\"/><circle cx=\"88.1\" cy=\"99.4\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.42\" stroke-width=\".9\"/><circle cx=\"85.7\" cy=\"91.9\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.42\" stroke-width=\".9\"/><circle cx=\"92\" cy=\"94\" r=\"3.4\" fill=\"currentColor\" fill-opacity=\"0.95\" stroke=\"none\"/><path d=\"M12 140C14 126 8 116 14 104\" stroke-width=\"1.3\"/><circle cx=\"14.0\" cy=\"92.4\" r=\"4.2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\".9\"/><circle cx=\"19.3\" cy=\"96.3\" r=\"4.2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\".9\"/><circle cx=\"17.3\" cy=\"102.5\" r=\"4.2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\".9\"/><circle cx=\"10.7\" cy=\"102.5\" r=\"4.2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\".9\"/><circle cx=\"8.7\" cy=\"96.3\" r=\"4.2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\".9\"/><circle cx=\"14\" cy=\"98\" r=\"2.9\" fill=\"currentColor\" fill-opacity=\"0.95\" stroke=\"none\"/></g><g transform=\"translate(300 0) scale(-1 1)\"><path d=\"M38 140C34 118 54 102 46 78\" stroke-width=\"1.6\"/><path d=\"M40 122q-14 -8 -22 -2q8 10 22 2z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\"1\"/><path d=\"M46 104q14 -10 22 -2q-8 12 -22 2z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\"1\"/><circle cx=\"46.0\" cy=\"62.5\" r=\"7.0\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke-width=\".9\"/><circle cx=\"55.0\" cy=\"69.1\" r=\"7.0\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke-width=\".9\"/><circle cx=\"51.6\" cy=\"79.6\" r=\"7.0\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke-width=\".9\"/><circle cx=\"40.4\" cy=\"79.6\" r=\"7.0\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke-width=\".9\"/><circle cx=\"37.0\" cy=\"69.1\" r=\"7.0\" fill=\"currentColor\" fill-opacity=\"0.5\" stroke-width=\".9\"/><circle cx=\"46\" cy=\"72\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.95\" stroke=\"none\"/><path d=\"M86 140C84 124 96 116 92 100\" stroke-width=\"1.4\"/><path d=\"M86 128q14 -6 22 -1q-8 7 -22 1z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\"1\"/><circle cx=\"92.0\" cy=\"87.3\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.42\" stroke-width=\".9\"/><circle cx=\"98.3\" cy=\"91.9\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.42\" stroke-width=\".9\"/><circle cx=\"95.9\" cy=\"99.4\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.42\" stroke-width=\".9\"/><circle cx=\"88.1\" cy=\"99.4\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.42\" stroke-width=\".9\"/><circle cx=\"85.7\" cy=\"91.9\" r=\"4.9\" fill=\"currentColor\" fill-opacity=\"0.42\" stroke-width=\".9\"/><circle cx=\"92\" cy=\"94\" r=\"3.4\" fill=\"currentColor\" fill-opacity=\"0.95\" stroke=\"none\"/><path d=\"M12 140C14 126 8 116 14 104\" stroke-width=\"1.3\"/><circle cx=\"14.0\" cy=\"92.4\" r=\"4.2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\".9\"/><circle cx=\"19.3\" cy=\"96.3\" r=\"4.2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\".9\"/><circle cx=\"17.3\" cy=\"102.5\" r=\"4.2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\".9\"/><circle cx=\"10.7\" cy=\"102.5\" r=\"4.2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\".9\"/><circle cx=\"8.7\" cy=\"96.3\" r=\"4.2\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke-width=\".9\"/><circle cx=\"14\" cy=\"98\" r=\"2.9\" fill=\"currentColor\" fill-opacity=\"0.95\" stroke=\"none\"/></g><path d=\"M116 64H184C184 94 170 108 150 108C130 108 116 94 116 64Z\" fill=\"currentColor\" fill-opacity=\"0.22\" stroke-width=\"1.8\"/><ellipse cx=\"150\" cy=\"64\" rx=\"34\" ry=\"6.5\" fill=\"currentColor\" fill-opacity=\"0.12\"/><path d=\"M184 72C206 68 208 98 178 96\" stroke-width=\"3.2\"/><path d=\"M120 78H180\" stroke-dasharray=\"1 4\" stroke-width=\"2\" opacity=\".9\"/><path d=\"M123 90H177\" stroke-dasharray=\"1 4\" stroke-width=\"2\" opacity=\".7\"/><ellipse cx=\"150\" cy=\"110\" rx=\"52\" ry=\"9\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke-width=\"1.8\"/><ellipse cx=\"150\" cy=\"108\" rx=\"34\" ry=\"4\" fill=\"currentColor\" fill-opacity=\"0.16\" stroke=\"none\"/><path d=\"M138 52C130 44 146 38 138 28M152 54C144 46 160 40 152 30M166 52C158 44 174 38 166 28\" opacity=\".55\" stroke-width=\"1.6\"/><path d=\"M0 140q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0q10 -11 20 0\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke-width=\"1.2\"/></svg>",
  "frase": {
   "inicio": "Una tarde de flores, té y buena compañía.",
   "voy": "Anotado. Te esperamos con el té listo.",
   "aun_no_se": "Sin apuro; avisá cuando sepas.",
   "no_voy": "Te guardamos un lugar para la próxima."
  }
 }
};
  var PALABRAS = { cumple: ['cumple', 'cumpleaños', 'birthday'], asado: ['asado', 'parrilla', 'choripán', 'chori'],
    previa: ['previa', 'joda', 'boliche', 'fiesta'], playa: ['playa', 'mar', 'costa', 'pileta'],
    ruta: ['ruta', 'roadtrip', 'viaje en auto'], montana: ['montaña', 'montana', 'sierra', 'cerro', 'trekking'],
    ochentas: ['80s', '80\'s', 'ochentas', 'años 80', 'retro'], noventas: ['90s', '90\'s', 'noventas', 'años 90'],
    rock: ['rock', 'recital', 'banda', 'metal'], futbol: ['fútbol', 'futbol', 'partido', 'mundial', 'cancha', 'picado'], perrito: ['perro', 'perrito', 'mascota', 'peludo'],
    vintage: ['vintage', 'años 70', '70s', 'flores', 'merienda', 'té'] };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function temaAutomatico(texto) {
    var t = String(texto || '').toLowerCase();
    for (var k in PALABRAS) { for (var i = 0; i < PALABRAS[k].length; i++) { if (t.indexOf(PALABRAS[k][i]) >= 0) return k; } }
    return null; // sin tema: se usa la base sobria
  }
  function frase(tema, respuesta) {
    var f = TEMAS[tema] && TEMAS[tema].frase; if (!f) return '';
    return f[respuesta || 'inicio'] || f.inicio;
  }
  function reduceMotion() { return global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function confeti() { /* v3: sin confeti (se mantiene por compatibilidad con quienes lo llaman) */ }
  function iniciales(n) { return String(n || '?').trim().split(/\s+/).slice(0, 2).map(function (x) { return x[0]; }).join('').toUpperCase(); }
  function render(el, o) {
    var t = TEMAS[o.tema]; if (!t) { el.removeAttribute('data-tema'); return false; }
    var r = o.respuesta || null, lista = o.asistentes || [];
    function btn(v, txt) {
      var cls = 'pt-btn' + (!r && v === 'voy' ? ' is-cta' : '');
      return '<button type="button" class="' + cls + '" data-r="' + v + '" aria-pressed="' + (r === v) + '">' + txt + '</button>';
    }
    el.className = (el.className.replace(/\bpt-tema\b/g, '') + ' pt-tema').trim();
    el.setAttribute('data-tema', o.tema);
    el.innerHTML = t.escena +
      '<div class="pt-tema__cuerpo"><div class="pt-tema__kicker">' + esc(o.kicker) + '</div>' +
      '<h2 class="pt-tema__titulo">' + esc(o.titulo) + '</h2><hr class="pt-regla">' +
      '<p class="pt-tema__frase" aria-live="polite">' + esc(r ? frase(o.tema, r) : '') + '</p>' +
      (lista.length ? '<div class="pt-avatares">' + lista.slice(0, 6).map(function (a) {
        return '<span class="pt-av" title="' + esc(a.nombre) + '">' + esc(iniciales(a.nombre)) + (a.emoji ? '<span class="pt-av__emoji">' + esc(a.emoji) + '</span>' : '') + '</span>'; }).join('') +
        '<span style="margin-left:8px;font-size:13px">' + esc(o.conteo || '') + '</span></div>' : (o.conteo ? '<div style="font-size:13px">' + esc(o.conteo) + '</div>' : '')) +
      '<div class="pt-tema__botones" role="group" aria-label="Tu respuesta">' + btn('voy', 'Voy') + btn('aun_no_se', 'Aún no sé') + btn('no_voy', 'No voy') + '</div></div>';
    Array.prototype.forEach.call(el.querySelectorAll('.pt-btn'), function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-r');
        if (typeof o.onResponder === 'function') o.onResponder(v);
      });
    });
    return true;
  }
  global.PintoTemas = { TEMAS: TEMAS, render: render, frase: frase, temaAutomatico: temaAutomatico, confeti: confeti,
    // Equivalencias de respuesta por app (UI común Voy / Aún no sé / No voy)
    desdeJuntada: { voy: 'voy', tal_vez: 'aun_no_se', no_puedo: 'no_voy' },
    aJuntada: { voy: 'voy', aun_no_se: 'tal_vez', no_voy: 'no_puedo' },
    desdeEscapada: { going: 'voy', maybe: 'aun_no_se', declined: 'no_voy', pending: null },
    aEscapada: { voy: 'going', aun_no_se: 'maybe', no_voy: 'declined' } };
})(window);
