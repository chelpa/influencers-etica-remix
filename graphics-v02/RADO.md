# RADO · INFLUENCER Graphics Overhaul V0.2

Corrida `INFLUENCER-GFX-20261128`, 28 de noviembre de 2026, America/Santiago.

| Fase | Alcance | Estado |
| --- | --- | --- |
| AUDIT | Identificar el prototipo, el checkpoint y el límite gráfico | Hecho |
| PLAN | Respaldo, separación mecánica, rediseño, regresión y evidencia | Definido |
| ORGANIZE | Preparar la propuesta temporal y la verificación | Hecho |
| DIRECT | Ejecutar el rediseño local bajo el mandato «RADO(APODE) GO» | Autorizado |
| EXECUTE | Implementar y verificar la candidata V0.2 | Hecho |
| RADO | Registrar fuentes, pruebas y huellas | Cerrado |

**Estado de la candidata:** lista para revisión humana. La aceptación de V0.2 queda pendiente. La corrida termina antes de la etapa 1b.

Abre [index.html](index.html) en un navegador moderno. La [copia V0.1](baseline/v0.1.html) conserva el HTML monolítico íntegro. La candidata funciona localmente con los archivos juntos.

## AUDIT

Fuente operativa del repositorio: `index.html`. Git limpio, commit `1e39a7cfc0117049c2b30d17db4cff813f798184`, remoto `chelpa/influencers-etica-remix`. Su duplicado `influencer-costo-de-la-fama_3.html` y la copia archivada tienen SHA-256 `0701a262114cb105a77e6727a81d5694c82f277ffdb9942634d2c7eeb317199f`. El directorio anterior del Hub ya no existe en su ruta registrada. Se seleccionó esta implementación monolítica como V0.1 operativa por título, archivo independiente e igualdad con su duplicado versionado.

Se consultó el registro anterior del proyecto para recuperar el checkpoint pre-1b. La versión jugable contiene su propio conjunto de reglas y cartas. Se toma como referencia técnica para la regresión visual, con el cierre de cláusulas y el balance fuera de alcance.

- **BLOCKER resuelto para el rediseño:** ruta histórica del Hub ausente. Se recuperó un candidato local versionado del juego.
- **MAJOR:** datos, motor, render y dado visual comparten un script. Se extraen por los límites existentes y se conserva el flujo aleatorio original.
- **MAJOR:** en pantallas estrechas, tres paneles pueden preceder al jugador humano. Se reubican la mano y los controles cerca del comienzo del tablero móvil.
- **MINOR:** el dado original muestra glifos planos y la interfaz carece de preferencias visuales y de audio. Se añade una capa de presentación.

## PLAN · ORGANIZE · DIRECT

1. Respaldar el HTML sin cambios y verificarlo contra el commit local. Objetivo: retorno al original. Escrituras: copia archivada. Riesgo: fuente equivocada. Cierre: igualdad de bytes.
2. Extraer el motor y añadir interfaz, efectos y audio optativo. Objetivo: candidata gráfica. Escrituras: HTML, CSS, JS y arte local. Riesgo: alterar el orden de efectos, las tiradas o los controles. Cierre: motor idéntico, mismos handlers y tablero operativo.
3. Comparar ambas versiones con RNG y tiempos controlados. Capturar escritorio, tablet, móvil y resultado. Objetivo: evidencia reproducible. Riesgo: cobertura parcial. Cierre: pruebas ejecutadas, resultados y límites registrados.

Se aplicó la definición propuesta de ORGANIZE de la skill chelpa-do. Codex ejecuta estos pasos localmente. El gate humano queda pendiente para aceptar V0.2.

## Cambios de V0.2

- Portada de gala nocturna, tratamiento tipográfico editorial y paleta de negro, violeta y oro. El tablero distingue los tres rivales de IA y la mano del jugador. En móvil, la mano y los controles aparecen antes que los rivales.
- Cartas con marcos por categoría, profundidad, vista previa y revelado de eventos. Se conservaron ilustraciones, textos y definiciones de V0.1. Las barras de Seguidores y Ética responden a los cambios y mantienen visibles los valores reales.
- D6 de seis caras en CSS 3D, orientado al resultado que entrega el motor. Los resultados visibles del dado están en español. La animación original permanece en el render sobre un elemento oculto para conservar sus llamadas de RNG, incluso al cerrar el resultado rápidamente.
- Sonidos sintéticos mediante Web Audio, apagados por defecto, y volumen persistente. El movimiento reducido responde al sistema operativo y a un ajuste propio. Los controles de cartas y modos admiten teclado, y los diálogos gestionan el foco.
- `game.js` extrae los datos y el motor sin cambios de bytes. `view.js` conserva el render existente y expone el estado a `presentation.js`, que lo lee para aplicar los efectos. CSS 3D, fuentes del sistema y un fondo WebP de 96.182 bytes reducen las dependencias e incluyen todos los recursos locales.

## Verificación

| Comprobación | Resultado |
| --- | --- |
| Copia original y extracción | SHA-256 de V0.1 igual al archivo de origen. Los bloques del motor y del dado visual original coinciden byte a byte. |
| Comparación determinista | 66 escenarios equivalentes y 2.133 estados observados. Se compararon el estado serializado y el número acumulado de extracciones RNG tras cada paso. |
| Cobertura | 36 partidas completas en tres modalidades, 20 eventos, 6 combinaciones de aceptar o rechazar defensas y 4 motivos de finalización. |
| Chromium 153.0.8010.12 | Escritorio 1440 × 980, tablet 834 × 1112, móvil 390 × 844 y comprobación sin desbordamiento horizontal a 320 px. |
| Integración gráfica | Seis caras verificadas por orientación y número de puntos con animación normal y movimiento reducido. Se comprobó navegación con teclado, foco de diálogos, apagado inicial, generación de señales de audio, volumen y persistencia. |

Repetición local con Node 24 y Playwright instalado en el entorno: `node tests/regression.cjs`. Si Playwright se instaló en otra ubicación, usa `PLAYWRIGHT_MODULE` para señalar su ruta. Las capturas se escriben en `evidence/`.

Evidencia: [inicio](evidence/inicio-escritorio.png) · [tablero de escritorio](evidence/tablero-escritorio.png) · [tablet](evidence/tablero-tablet.png) · [móvil](evidence/tablero-movil.png) · [carta](evidence/carta.png) · [evento](evidence/evento.png) · [D6](evidence/dado.png).

## Límites

- La verificación de dispositivos usó Chromium con tamaños de pantalla emulados. Quedan pendientes Safari, Firefox, pruebas táctiles en hardware y una medición de rendimiento en móviles de gama baja. Se verificó la generación de señales de audio, con escucha y calibración pendientes.
- El motor sigue invocando un render completo del tablero. Se mantuvieron particularidades de V0.1, incluida la posible reaparición de la vista previa al cerrar el resultado de una carta de Beneficio. El checkpoint recuperado confirma que esta corrida precede a 1b.

## Arte

`assets/gala.webp` usa el generador integrado de imágenes y una conversión local a WebP. Prompt final:

> Use case: stylized-concept. Asset type: widescreen cinematic environment for the setup screen of INFLUENCER: EL COSTO DE LA FAMA. Photorealistic night exterior of an exclusive modern gala entrance, a slightly low wide-angle view down an empty violet velvet carpet, brushed brass stanchions, dark obsidian stone, sparse gold reflections in rain-polished pavement, paparazzi flashes and violet spotlights cutting through distant haze. Fashion editorial photography, noir, dark luxury with charcoal, deep violet and champagne accents. Strong architecture and moody silhouette, near-black on the left and deeper lit detail centered on the right. No recognizable people, no words, no logos, no watermark, no UI. Landscape composition.

## Entradas RADO

- **00:23 aprox. · Auditoría y respaldo.** Se recuperó el prototipo versionado y se verificó `baseline/v0.1.html` byte a byte. Referencia de recuperación `1e39a7cfc0117049c2b30d17db4cff813f798184:index.html`. El primer acceso a la ruta histórica falló por directorio ausente.
- **00:24 aprox. · Extracción.** Se derivaron `legacy.css`, `game.js` y `view.js` del respaldo. El primer inicio de Chromium se interrumpió porque el Node predeterminado era 18 y el Playwright instalado exige Node 20 o superior.
- **00:29 aprox. · Implementación gráfica.** Se añadió el puente de presentación, el sistema visual y la portada generada. El navegador inicialmente falló al registrar un puerto local bajo el aislamiento de macOS. Se usó la ejecución autorizada de Chromium sin interfaz para las pruebas locales.
- **00:31 aprox. · Primer ensayo.** La comparación de 66 escenarios y 2.133 estados coincidió. La prueba visual se interrumpió porque, al cerrar un resultado de Beneficio, V0.1 puede volver a abrir una vista previa. Se ajustó la prueba para cerrar esa vista previa mediante su control existente.
- **00:33 aprox. · Verificación final.** La comparación y las pruebas gráficas terminaron correctamente. Se guardaron nueve capturas de Chromium. [SHA256SUMS](SHA256SUMS) registra las huellas de la copia, los archivos de la candidata, el arte, el script de regresión y la evidencia. Condición de término alcanzada: candidata ejecutable, respaldo recuperable, paridad en los escenarios probados y evidencia reproducible. La aceptación corresponde al usuario.
- **Entrega local.** Bajo el pedido «conserva una copia íntegra de V0.1» y «realiza una actualización gráfica premium», se guardó la candidata en `graphics-v02/` dentro del repositorio auditado. Se verificó su manifiesto y la identidad de la copia V0.1 con el `index.html` original. El historial Git y el remoto se conservaron.
