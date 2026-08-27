/* =========================================================================
   DATOS DE LOS CINCO CURSOS
   ========================================================================= */
const CURSOS = [
    {
        id: "1ro", grade: "1ro de Secundaria", sections: "A y B", nivel: "Associate",
        app: "Word", exam: "MO-110", color: "var(--word)", colorDk: "var(--word-dk)", colorLt: "var(--word-lt)",
        seal: "W", horas: 150,
        ejemplos: "reportes profesionales, boletines a varias columnas, currículums y correspondencia de negocios",
        compFund: ["Comunicativa", "Ética y ciudadana (uso responsable de la información)", "Científica y tecnológica", "Resolución de problemas"],
        periodos: [
            {
                numero: 1, semanas: "Semanas 1–8", enfoque: "Fundamentos de gestión documental: navegar, formatear y compartir un documento profesional.",
                unidades: [
                    {
                        titulo: "Gestión de documentos", dominio: "Manage Documents",
                        apartados: ["Navegar dentro de documentos: buscar texto, vincular a ubicaciones, moverse a objetos, mostrar/ocultar símbolos de formato", "Formatear documentos: configurar páginas, aplicar conjuntos de estilos, encabezados/pies de página, fondo de página", "Guardar y compartir documentos: exportar a otros formatos, propiedades del documento, configurar impresión, compartir electrónicamente", "Inspeccionar documentos: eliminar información oculta, corregir accesibilidad y compatibilidad"],
                        compEsp: ["Configura la estructura y presentación de un documento profesional aplicando estilos y formato de página.", "Utiliza herramientas de navegación y búsqueda para editar documentos extensos con eficiencia.", "Prepara documentos para su distribución digital verificando accesibilidad, compatibilidad y privacidad."],
                        criterios: ["Aplica correctamente estilos, encabezados y configuración de página según el propósito del documento.", "Exporta y comparte un documento en al menos dos formatos distintos sin pérdida de formato.", "Identifica y corrige problemas de accesibilidad y datos ocultos en un documento dado."],
                        indicadores: ["Crea un documento con formato profesional (estilos, encabezado/pie, página configurada) en menos de 20 minutos.", "Exporta un documento a PDF y a una versión anterior de Word manteniendo el formato.", "Ejecuta el inspector de documentos y corrige al menos 2 tipos de problemas detectados."],
                        diversidad: ["Plantillas de documento pre-diseñadas para estudiantes que requieren apoyo visual adicional.", "Video-tutoriales cortos con subtítulos para repaso autónomo fuera del horario de clase.", "Reto de extensión (crear plantilla personalizada propia) para estudiantes de ritmo avanzado."],
                        jasper: ["Jasperactive · Word Associate — módulo Manage Documents (navegación, formato de página y uso compartido)"],
                        adicionales: ["Ejercicio guiado: dar formato a una carta formal institucional del liceo", "Reto cronometrado: reproducir un documento modelo en 15 minutos"],
                        proyecto: { titulo: "Manual de bienvenida del liceo", desc: "Diseñar y formatear un documento de 2 páginas (portada + contenido) con estilos, encabezado/pie, y exportarlo en PDF y DOCX." }
                    }
                ]
            },
            {
                numero: 2, semanas: "Semanas 9–17", enfoque: "Formato avanzado de texto y secciones, y organización de información en tablas y listas.",
                unidades: [
                    {
                        titulo: "Insertar y dar formato a texto, párrafos y secciones", dominio: "Insert and Format Text, Paragraphs, and Sections",
                        apartados: ["Insertar texto: buscar y reemplazar, símbolos y caracteres especiales", "Formatear texto y párrafos: efectos de texto, Copiar formato, espaciado e indentación, estilos de carácter y párrafo, limpiar formato", "Configurar secciones: texto en columnas múltiples, saltos de página/sección/columna, configuración de página por sección"],
                        compEsp: ["Aplica formato avanzado de texto y párrafo para mejorar la legibilidad y jerarquía visual de un documento.", "Organiza el contenido de un documento en secciones y columnas según su propósito editorial.", "Usa Buscar y reemplazar y caracteres especiales para editar documentos con eficiencia."],
                        criterios: ["Da formato correcto a un boletín con columnas y saltos de sección.", "Aplica y modifica estilos de carácter y párrafo de forma consistente en todo el documento.", "Usa Copiar formato y Buscar/reemplazar para estandarizar un documento en menos de 10 minutos."],
                        indicadores: ["Convierte un texto simple en un boletín de 2–3 columnas con salto de sección.", "Aplica un conjunto de estilos coherente (títulos, subtítulos, cuerpo) a un documento completo.", "Inserta símbolos y caracteres especiales requeridos en un texto técnico."],
                        diversidad: ["Guía visual paso a paso con capturas numeradas para estudiantes con dificultad de seguimiento auditivo.", "Trabajo en parejas heterogéneas (mentor–aprendiz) para el manejo de columnas y secciones.", "Plantilla de boletín parcialmente resuelta como punto de partida para quien lo necesite."],
                        jasper: ["Jasperactive · Word Associate — módulo Insert and Format Text, Paragraphs, and Sections"],
                        adicionales: ["Rediseñar un afiche de texto plano aplicando estilos y secciones", "Ejercicio de velocidad: aplicar 5 estilos distintos en 8 minutos"],
                        proyecto: { titulo: "Boletín informativo del curso", desc: "Crear un boletín de una página a 2 columnas sobre un tema de actualidad escolar, con estilos de título y salto de sección." }
                    },
                    {
                        titulo: "Gestión de tablas y listas", dominio: "Manage Tables and Lists",
                        apartados: ["Crear tablas: convertir texto a tabla y viceversa, crear tablas especificando filas y columnas", "Modificar tablas: ordenar datos, márgenes y espaciado de celdas, combinar/dividir celdas, redimensionar, dividir tablas, fila de encabezado repetida", "Crear y modificar listas: numeradas y con viñetas, viñetas y numeración personalizadas, niveles de lista, reiniciar/continuar numeración"],
                        compEsp: ["Organiza información tabular aplicando formato, orden y estructura adecuados.", "Diseña listas jerárquicas (multinivel) para presentar procedimientos o clasificaciones.", "Transforma información entre formato de texto y tabla según la necesidad del documento."],
                        criterios: ["Crea una tabla con encabezado repetido y datos ordenados correctamente.", "Aplica listas multinivel con numeración y viñetas personalizadas.", "Combina y divide celdas para representar información compleja (ej. un horario)."],
                        indicadores: ["Convierte una lista de datos en tabla y la ordena por dos criterios.", "Construye una lista multinivel de al menos 3 niveles de profundidad.", "Configura una tabla de 2+ páginas con fila de encabezado repetida."],
                        diversidad: ["Plantilla de tabla en blanco con instrucciones desglosadas para dificultades de organización espacial.", "Ejemplo resuelto disponible de forma permanente en Moodle para consulta.", "Actividad de extensión con fórmulas simples de suma para estudiantes avanzados."],
                        jasper: ["Jasperactive · Word Associate — módulo Manage Tables and Lists"],
                        adicionales: ["Crear el horario de clases del curso en formato de tabla", "Diseñar una lista multinivel: reglamento del laboratorio de informática"],
                        proyecto: { titulo: "Horario y reglamento del laboratorio", desc: "Documento con una tabla (horario semanal) y una lista multinivel (normas de uso del laboratorio), con formato profesional." }
                    }
                ]
            },
            {
                numero: 3, semanas: "Semanas 18–26", enfoque: "Referencias académicas y elementos gráficos para documentos más completos.",
                unidades: [
                    {
                        titulo: "Creación y gestión de referencias", dominio: "Create and Manage References",
                        apartados: ["Notas al pie y notas finales: insertar y modificar sus propiedades", "Tablas de contenido: insertar y personalizar tablas de contenido"],
                        compEsp: ["Aplica herramientas de referencia académica (notas al pie y finales) en documentos de investigación.", "Genera y actualiza tablas de contenido automáticas para documentos extensos."],
                        criterios: ["Inserta notas al pie/finales correctamente vinculadas al texto.", "Genera una tabla de contenido automática y la actualiza tras editar el documento."],
                        indicadores: ["Incluye al menos 3 notas al pie con formato correcto en un documento de investigación.", "Inserta y actualiza una tabla de contenido reflejando los títulos reales del documento."],
                        diversidad: ["Documento modelo con notas ya insertadas para analizar antes de la práctica autónoma.", "Rúbrica visual simplificada de autochequeo para estudiantes con dificultades de atención sostenida."],
                        jasper: ["Jasperactive · Word Associate — módulo Create and Manage References"],
                        adicionales: ["Investigación breve con 3 fuentes citadas en notas al pie", "Práctica: generar y actualizar la tabla de contenido de un documento de 4 páginas"],
                        proyecto: { titulo: "Informe de investigación escolar", desc: "Documento de investigación de 3–4 páginas con notas al pie y tabla de contenido automática." }
                    },
                    {
                        titulo: "Insertar y dar formato a elementos gráficos", dominio: "Insert and Format Graphic Elements",
                        apartados: ["Insertar ilustraciones y cuadros de texto: formas, imágenes, modelos 3D, SmartArt, capturas de pantalla, iconos", "Formatear ilustraciones: efectos artísticos, estilos de imagen, quitar fondo, formato de gráficos SmartArt y modelos 3D", "Agregar texto a elementos gráficos: en cuadros de texto, formas y SmartArt", "Modificar elementos gráficos: posición, ajuste de texto, texto alternativo"],
                        compEsp: ["Integra y da formato a elementos gráficos para enriquecer visualmente un documento.", "Aplica principios de accesibilidad (texto alternativo) al contenido visual.", "Diseña organigramas o procesos mediante gráficos SmartArt."],
                        criterios: ["Inserta y da formato a al menos 3 tipos distintos de elementos gráficos.", "Aplica ajuste de texto y posición correctamente alrededor de imágenes.", "Añade texto alternativo a todas las imágenes del documento."],
                        indicadores: ["Crea un SmartArt funcional que represente un proceso de 4–5 pasos.", "Quita el fondo de una imagen y la integra con ajuste de texto cuadrado.", "Entrega un documento final con el 100% de sus imágenes con texto alternativo."],
                        diversidad: ["Banco de imágenes libres de derecho pre-seleccionado para agilizar la búsqueda.", "Instrucciones en video de ritmo ajustable para quien necesite repetir pasos.", "Proyecto alterno (infografía completa) para estudiantes de ritmo avanzado."],
                        jasper: ["Jasperactive · Word Associate — módulo Insert and Format Graphic Elements"],
                        adicionales: ["Diseñar un organigrama del liceo con SmartArt", "Editar y aplicar estilos a 3 fotografías del centro educativo"],
                        proyecto: { titulo: "Infografía institucional", desc: "Documento de una página tipo infografía combinando imágenes, SmartArt y texto alternativo sobre el CEBUCATECI." }
                    }
                ]
            },
            {
                numero: 4, semanas: "Semanas 27–35", enfoque: "Colaboración documental y cierre de la ruta Word Associate con simulacro de certificación.",
                unidades: [
                    {
                        titulo: "Gestión de la colaboración en documentos", dominio: "Manage Document Collaboration",
                        apartados: ["Comentarios: agregar, revisar y responder, resolver, eliminar", "Control de cambios: activar, revisar cambios, aceptar/rechazar, bloquear y desbloquear el control de cambios"],
                        compEsp: ["Colabora en la edición de documentos utilizando comentarios y control de cambios.", "Gestiona un flujo de revisión documental entre varios autores."],
                        criterios: ["Usa comentarios para retroalimentar el documento de un compañero de forma constructiva.", "Activa el control de cambios, realiza ediciones y las acepta/rechaza correctamente."],
                        indicadores: ["Documento revisado con al menos 3 comentarios resueltos.", "Documento con historial de cambios aceptado o rechazado de forma coherente."],
                        diversidad: ["Actividad de coevaluación estructurada con guía de comentarios constructivos, adaptable a distintos niveles de redacción."],
                        jasper: ["Jasperactive · Word Associate — módulo Manage Document Collaboration (cierre de la ruta)"],
                        adicionales: ["Intercambio de documentos entre parejas con revisión mediante control de cambios"],
                        proyecto: { titulo: "Revisión colaborativa del Manual de bienvenida", desc: "Retomar el proyecto de la Unidad 1 y aplicarle una ronda de revisión colaborativa con comentarios y control de cambios." }
                    }
                ]
            }
        ]
    },

    {
        id: "2do", grade: "2do de Secundaria", sections: "A y B", nivel: "Associate",
        app: "PowerPoint", exam: "MO-310", color: "var(--ppt)", colorDk: "var(--ppt-dk)", colorLt: "var(--ppt-lt)",
        seal: "P", horas: 150,
        ejemplos: "presentaciones de ventas, capacitación de empleados, material instructivo y presentaciones tipo kiosco",
        compFund: ["Comunicativa (expresión oral y visual)", "Ética digital", "Pensamiento lógico, creativo y crítico", "Científica y tecnológica"],
        periodos: [
            {
                numero: 1, semanas: "Semanas 1–8", enfoque: "Arquitectura de una presentación: patrones de diapositivas, vistas y configuración de impresión.",
                unidades: [
                    {
                        titulo: "Gestión de presentaciones", dominio: "Manage Presentations",
                        apartados: ["Modificar patrones de diapositivas, documentos y notas: tema o fondo del patrón, contenido del patrón, crear/modificar diseños de diapositiva, patrón de documentos y de notas", "Cambiar opciones y vistas de la presentación: tamaño de diapositiva, distintas vistas, propiedades integradas", "Configurar ajustes de impresión: imprimir diapositivas, páginas de notas, documentos"],
                        compEsp: ["Diseña una identidad visual coherente para toda una presentación mediante el patrón de diapositivas.", "Configura la presentación (tamaño, vistas, propiedades) según el contexto de uso (proyección, impresión, kiosco).", "Prepara materiales de apoyo impresos (documentos y notas) para distintos públicos."],
                        criterios: ["Modifica el patrón de diapositivas y logra que el cambio se refleje en todas las diapositivas nuevas.", "Crea al menos un diseño de diapositiva personalizado.", "Configura correctamente la impresión de documentos con notas."],
                        indicadores: ["Presentación completa con una identidad visual única definida desde el patrón (no diapositiva por diapositiva).", "Genera un documento imprimible de 3 diapositivas por página con líneas para notas.", "Cambia el tamaño de diapositiva de 4:3 a 16:9 sin romper el diseño."],
                        diversidad: ["Plantillas de patrón ya iniciadas para estudiantes que necesiten un punto de partida visual.", "Checklist ilustrado de pasos para quienes requieran apoyo en secuenciación.", "Reto de extensión: crear 2 diseños de diapositiva adicionales para estudiantes avanzados."],
                        jasper: ["Jasperactive · PowerPoint Associate — módulo Manage Presentations"],
                        adicionales: ["Rediseñar el patrón de una plantilla genérica con los colores del liceo", "Ejercicio cronometrado: cambiar tema y tamaño de diapositiva sin perder contenido"],
                        proyecto: { titulo: "Plantilla institucional del CEBUCATECI", desc: "Diseñar un patrón de diapositivas con la identidad del centro educativo, listo para ser reutilizado por cualquier estudiante en proyectos futuros." }
                    }
                ]
            },
            {
                numero: 2, semanas: "Semanas 9–17", enfoque: "Construcción del contenido: gestión de diapositivas, texto, formas e imágenes.",
                unidades: [
                    {
                        titulo: "Gestión de diapositivas", dominio: "Manage Slides",
                        apartados: ["Insertar diapositivas: importar esquema de Word, insertar desde otra presentación, seleccionar diseños, insertar diapositivas Summary Zoom, duplicar diapositivas", "Modificar diapositivas: ocultar/mostrar, modificar fondos individuales, insertar encabezados, pies y números de página", "Ordenar y agrupar diapositivas: crear secciones, reordenar diapositivas y secciones, renombrar secciones"],
                        compEsp: ["Organiza una presentación larga en secciones lógicas y navegables.", "Reutiliza contenido entre presentaciones de forma eficiente.", "Aplica numeración y pie de página consistentes en toda la presentación."],
                        criterios: ["Organiza una presentación de 12+ diapositivas en al menos 3 secciones con nombre.", "Inserta diapositivas desde otra presentación conservando el formato correcto.", "Configura pie de página y numeración en todas las diapositivas."],
                        indicadores: ["Presentación con secciones renombradas visibles en el panel de diapositivas.", "Usa Summary Zoom para navegar entre secciones durante una demostración.", "Duplica y reordena diapositivas sin romper la numeración."],
                        diversidad: ["Guía de secuencia de secciones ya sugerida para quien necesite estructura previa.", "Ejemplo de presentación seccionada disponible para inspección libre."],
                        jasper: ["Jasperactive · PowerPoint Associate — módulo Manage Slides"],
                        adicionales: ["Reorganizar una presentación desordenada de 15 diapositivas en secciones coherentes"],
                        proyecto: { titulo: "Presentación seccionada: historia del liceo", desc: "Presentación de al menos 12 diapositivas organizada en 3 secciones, con numeración y pie de página consistentes." }
                    },
                    {
                        titulo: "Insertar y dar formato a texto, formas e imágenes", dominio: "Insert and Format Text, Shapes, and Images",
                        apartados: ["Formatear texto: aplicar formatos y estilos, texto en columnas múltiples, listas numeradas y con viñetas", "Insertar vínculos: hipervínculos, vínculos de Section Zoom y Slide Zoom", "Insertar y formatear imágenes: redimensionar y recortar, estilos y efectos integrados, capturas de pantalla y recortes"],
                        compEsp: ["Aplica jerarquía visual de texto para facilitar la lectura de una diapositiva.", "Usa hipervínculos y Zoom para crear presentaciones no lineales/interactivas.", "Da formato profesional a imágenes integradas en el diseño."],
                        criterios: ["Aplica formato de texto coherente (tamaño, jerarquía) en toda la presentación.", "Inserta al menos un hipervínculo funcional y un vínculo de Zoom.", "Recorta y aplica estilo a al menos 2 imágenes."],
                        indicadores: ["Diapositiva de menú con Slide Zoom que navega correctamente a otras secciones.", "Imágenes recortadas y con estilo aplicado sin distorsión.", "Lista con viñetas personalizadas coherente con el diseño del patrón."],
                        diversidad: ["Banco de imágenes pre-aprobado para agilizar la búsqueda.", "Plantilla de menú con Zoom ya configurada como ejemplo guía."],
                        jasper: ["Jasperactive · PowerPoint Associate — módulo Insert and Format Text, Shapes, and Images"],
                        adicionales: ["Crear una diapositiva de menú interactivo usando Slide Zoom"],
                        proyecto: { titulo: "Presentación interactiva de navegación", desc: "Presentación con una diapositiva de menú que usa Slide Zoom para saltar a distintas secciones, con imágenes formateadas." }
                    }
                ]
            },
            {
                numero: 3, semanas: "Semanas 18–26", enfoque: "Datos y objetos visuales: tablas, gráficos, SmartArt, 3D y medios.",
                unidades: [
                    {
                        titulo: "Insertar tablas, gráficos, SmartArt, modelos 3D y medios", dominio: "Insert Tables, Charts, SmartArt, 3D Models, and Media",
                        apartados: ["Tablas: crear e insertar tablas, insertar/eliminar filas y columnas, aplicar estilos integrados", "Gráficos: crear e insertar gráficos, modificar gráficos", "SmartArt: insertar gráficos SmartArt, convertir entre SmartArt y listas, modificar contenido", "Modelos 3D: insertar y modificar la apariencia", "Medios: insertar audio y video, crear grabaciones de pantalla, configurar reproducción"],
                        compEsp: ["Representa datos numéricos mediante gráficos apropiados al mensaje.", "Convierte listas de texto en SmartArt para mejorar el impacto visual.", "Integra medios (audio, video, grabación de pantalla) como apoyo a la narrativa de la presentación."],
                        criterios: ["Crea un gráfico a partir de datos reales y lo modifica (tipo, elementos).", "Convierte una lista de texto en un SmartArt funcional.", "Inserta y configura un video o grabación de pantalla con reproducción automática."],
                        indicadores: ["Gráfico con título, leyenda y formato coherente con el diseño.", "SmartArt con 4+ elementos que representa un proceso o jerarquía real.", "Video insertado que reproduce correctamente durante la presentación."],
                        diversidad: ["Set de datos ya preparado para quienes necesiten enfocarse solo en la construcción del gráfico.", "Guía de conversión rápida texto→SmartArt paso a paso."],
                        jasper: ["Jasperactive · PowerPoint Associate — módulo Insert Tables, Charts, SmartArt, 3D Models, and Media"],
                        adicionales: ["Graficar las calificaciones o asistencia del curso (datos anonimizados) en un gráfico de barras", "Grabar una mini pantalla explicando un paso de PowerPoint"],
                        proyecto: { titulo: "Reporte visual de un tema de actualidad", desc: "Presentación de 6–8 diapositivas que combina tabla, gráfico, SmartArt y un recurso multimedia sobre un tema de interés escolar." }
                    }
                ]
            },
            {
                numero: 4, semanas: "Semanas 27–35", enfoque: "Transiciones, animaciones, colaboración y cierre con simulacro de certificación.",
                unidades: [
                    {
                        titulo: "Aplicar transiciones y animaciones", dominio: "Apply Transitions and Animations",
                        apartados: ["Transiciones: aplicar transiciones básicas y 3D, configurar efectos y temporización", "Animaciones: animar texto y elementos gráficos, animar modelos 3D, configurar efectos y temporización, configurar trayectorias, reordenar animaciones", "(Contexto de cierre) Preparar presentaciones para colaboración y distribución: restringir edición, proteger con contraseña, inspeccionar y corregir problemas, gestionar comentarios, exportar a otros formatos"],
                        compEsp: ["Aplica animación y transición con propósito comunicativo, no decorativo.", "Secuencia animaciones para guiar la atención del público paso a paso.", "Prepara una presentación final para compartir de forma segura y profesional."],
                        criterios: ["Aplica transiciones configuradas (no solo por defecto) de forma consistente.", "Anima al menos 3 elementos con trayectorias o efectos con propósito narrativo.", "Protege e inspecciona una presentación antes de compartirla."],
                        indicadores: ["Presentación con transición y animación coherentes de inicio a fin, sin exceso.", "Reordena correctamente una secuencia de animaciones en una diapositiva.", "Exporta la presentación final protegida con contraseña y sin datos ocultos."],
                        diversidad: ["Límite guiado de 'máximo 2 efectos por diapositiva' para evitar sobrecarga en estudiantes que tienden al exceso.", "Ejemplo de mal uso vs. buen uso de animación para discusión grupal."],
                        jasper: ["Jasperactive · PowerPoint Associate — módulo Apply Transitions and Animations (cierre de la ruta)"],
                        adicionales: ["Auditoría entre pares: identificar 'exceso de animación' en presentaciones de compañeros y proponer mejora"],
                        proyecto: { titulo: "Presentación final de certificación simulada", desc: "Tomar el proyecto de reporte visual del período 3 y aplicarle transición, animación con propósito, y protección para distribución final." }
                    }
                ]
            }
        ]
    },

    {
        id: "3ro", grade: "3ro de Secundaria", sections: "A y B", nivel: "Associate",
        app: "Excel", exam: "MO-210", color: "var(--xls)", colorDk: "var(--xls-dk)", colorLt: "var(--xls-lt)",
        seal: "E", horas: 150,
        ejemplos: "presupuestos, estados financieros, gráficos de desempeño de equipo, facturas de venta y bitácoras de datos",
        compFund: ["Pensamiento lógico, creativo y crítico", "Resolución de problemas", "Científica y tecnológica", "Ética digital (manejo responsable de datos)"],
        periodos: [
            {
                numero: 1, semanas: "Semanas 1–8", enfoque: "Primer contacto con el libro de trabajo: importar, navegar y dar formato profesional a una hoja de cálculo.",
                unidades: [
                    {
                        titulo: "Gestión de hojas de cálculo y libros", dominio: "Manage Worksheets and Workbooks",
                        apartados: ["Importar datos a libros: desde archivos de texto, desde fuentes en línea", "Navegar dentro de libros: buscar datos, ir a celdas/rangos/elementos con nombre, insertar y quitar hipervínculos", "Formatear hojas y libros: configurar página, ajustar alto de fila y ancho de columna, personalizar encabezados y pies de página"],
                        compEsp: ["Importa y organiza datos externos dentro de un libro de Excel.", "Navega con eficiencia dentro de libros con múltiples hojas.", "Configura la presentación de una hoja de cálculo para impresión y lectura profesional."],
                        criterios: ["Importa correctamente un archivo de texto delimitado a una hoja nueva.", "Usa rangos con nombre para navegar sin usar el mouse.", "Configura página, márgenes y encabezado/pie para una hoja lista para imprimir."],
                        indicadores: ["Libro con datos importados desde un .csv sin errores de formato.", "Navega a un rango con nombre en menos de 5 segundos usando el cuadro de nombres.", "Hoja configurada con encabezado, pie y ajuste de página correcto para impresión."],
                        diversidad: ["Archivo de datos de ejemplo simplificado (menos columnas) para quien lo requiera.", "Guía visual del cuadro de nombres y la navegación con capturas numeradas."],
                        jasper: ["Jasperactive · Excel Associate — módulo Manage Worksheets and Workbooks"],
                        adicionales: ["Importar datos de un archivo .csv con precios de un colmado/negocio de barrio", "Configurar encabezado y pie de página con el logo del liceo"],
                        proyecto: { titulo: "Bitácora de inventario de laboratorio", desc: "Libro de Excel con datos importados de un archivo de texto, rangos con nombre y configuración de página lista para imprimir." }
                    }
                ]
            },
            {
                numero: 2, semanas: "Semanas 9–17", enfoque: "Manipulación de datos y celdas, y estructuración de datos como tablas.",
                unidades: [
                    {
                        titulo: "Gestión de celdas y rangos de datos", dominio: "Manage Data Cells and Ranges",
                        apartados: ["Manipular datos en hojas: opciones de pegado especial, Autorrelleno, insertar/eliminar columnas o filas y celdas, generar datos con RANDBETWEEN() y SEQUENCE()", "Formatear celdas y rangos: combinar/separar celdas, alineación y orientación, Copiar formato, ajustar texto, formatos de número, estilos de celda, formatear agrupando hojas", "Definir y referenciar rangos con nombre", "Resumir datos visualmente: minigráficos (Sparklines), formato condicional integrado, quitar formato condicional"],
                        compEsp: ["Manipula y limpia datos crudos dentro de una hoja de cálculo.", "Aplica formato de celda apropiado según el tipo de dato (moneda, porcentaje, fecha).", "Resalta patrones en los datos mediante formato condicional y minigráficos."],
                        criterios: ["Usa pegado especial y Autorrelleno para acelerar la carga de datos.", "Aplica formato de número correcto (moneda, porcentaje) según el contexto.", "Aplica formato condicional que resalte correctamente valores relevantes."],
                        indicadores: ["Hoja con formato condicional que resalta valores fuera de rango sin errores.", "Rango con nombre referenciado correctamente en al menos una fórmula.", "Fila o columna con Sparklines que resume una tendencia de datos."],
                        diversidad: ["Set de datos reducido para practicar formato condicional sin sobrecarga cognitiva.", "Tarjeta de referencia rápida de formatos de número más usados."],
                        jasper: ["Jasperactive · Excel Associate — módulo Manage Data Cells and Ranges"],
                        adicionales: ["Aplicar formato condicional a las notas del curso (datos ficticios) para resaltar reprobados", "Crear minigráficos de tendencia para el gasto semanal de una familia"],
                        proyecto: { titulo: "Presupuesto familiar del mes", desc: "Hoja de cálculo con formato de moneda, formato condicional para gastos altos, y minigráficos de tendencia por categoría." }
                    },
                    {
                        titulo: "Gestión de tablas y datos de tabla", dominio: "Manage Tables and Table Data",
                        apartados: ["Crear y dar formato a tablas: crear tablas de Excel a partir de rangos, aplicar estilos de tabla, convertir tablas a rangos", "Modificar tablas: agregar/quitar filas y columnas, configurar opciones de estilo, insertar y configurar filas de totales", "Filtrar y ordenar datos de tabla: filtrar registros, ordenar por múltiples columnas"],
                        compEsp: ["Estructura datos como tabla de Excel para facilitar el análisis.", "Filtra y ordena información según criterios múltiples y relevantes.", "Usa la fila de totales para obtener resúmenes automáticos."],
                        criterios: ["Convierte un rango en tabla de Excel con estilo aplicado.", "Filtra una tabla por al menos 2 criterios simultáneos.", "Activa y configura una fila de totales con la función correcta (suma, promedio, etc.)."],
                        indicadores: ["Tabla de Excel con nombre propio, estilo aplicado y fila de totales activa.", "Datos ordenados por 2+ columnas sin perder la integridad de las filas.", "Filtro aplicado que reduce correctamente el conjunto de datos visible."],
                        diversidad: ["Base de datos de ejemplo pre-cargada para enfocarse solo en filtrar/ordenar.", "Guía paso a paso ilustrada para activar la fila de totales."],
                        jasper: ["Jasperactive · Excel Associate — módulo Manage Tables and Table Data"],
                        adicionales: ["Convertir el listado de estudiantes del curso (datos ficticios) en tabla con filtros", "Practicar orden multicolumna con un catálogo de productos"],
                        proyecto: { titulo: "Catálogo de inventario con tabla filtrable", desc: "Tabla de Excel de productos o materiales del laboratorio con estilo, filtros activos y fila de totales." }
                    }
                ]
            },
            {
                numero: 3, semanas: "Semanas 18–26", enfoque: "Pensamiento de fórmula: cálculo, texto y funciones condicionales.",
                unidades: [
                    {
                        titulo: "Operaciones con fórmulas y funciones", dominio: "Perform Operations by using Formulas and Functions",
                        apartados: ["Insertar referencias: relativas, absolutas y mixtas; referencias estructuradas en fórmulas", "Calcular y transformar datos: AVERAGE(), MAX(), MIN(), SUM(); COUNT(), COUNTA(), COUNTBLANK(); IF(); SORT(); UNIQUE()", "Dar formato y modificar texto: RIGHT(), LEFT(), MID(); UPPER(), LOWER(), LEN(); CONCAT() y TEXTJOIN()"],
                        compEsp: ["Aplica referencias relativas, absolutas y mixtas correctamente según el caso.", "Resuelve problemas numéricos y lógicos con funciones básicas de cálculo y condición.", "Manipula texto dentro de celdas con funciones de texto."],
                        criterios: ["Usa referencia absoluta correctamente en una fórmula copiada a varias celdas.", "Aplica IF() para clasificar datos según una condición real (aprobado/reprobado, en stock/agotado).", "Combina texto de varias celdas con CONCAT() o TEXTJOIN()."],
                        indicadores: ["Fórmula con referencia mixta que se copia sin error a toda una columna.", "Columna calculada con IF() que clasifica correctamente el 100% de los casos de prueba.", "Nombre completo generado a partir de nombre y apellido con TEXTJOIN()."],
                        diversidad: ["Tarjeta de referencia de sintaxis de funciones (chuleta autorizada) para consulta durante la práctica.", "Ejercicios escalonados: primero SUM/AVERAGE, luego IF, luego funciones de texto, para no saturar."],
                        jasper: ["Jasperactive · Excel Associate — módulo Perform Operations by using Formulas and Functions"],
                        adicionales: ["Calcular el promedio de calificaciones del curso con AVERAGE() e IF() para 'aprueba/no aprueba'", "Extraer iniciales de nombres con LEFT() y funciones de texto"],
                        proyecto: { titulo: "Boletín de calificaciones automatizado", desc: "Hoja de cálculo que calcula promedio, condición de aprobación con IF() y genera el nombre completo del estudiante con funciones de texto." }
                    }
                ]
            },
            {
                numero: 4, semanas: "Semanas 27–35", enfoque: "Representación visual de datos con gráficos, y cierre con simulacro de certificación.",
                unidades: [
                    {
                        titulo: "Gestión de gráficos", dominio: "Manage Charts",
                        apartados: ["Crear gráficos: crear gráficos, crear hojas de gráfico", "Modificar gráficos: agregar series de datos, cambiar entre filas y columnas del origen de datos, agregar y modificar elementos del gráfico", "Dar formato a gráficos: aplicar diseños y estilos de gráfico, agregar texto alternativo para accesibilidad"],
                        compEsp: ["Elige y construye el tipo de gráfico adecuado para representar un conjunto de datos.", "Modifica series y elementos del gráfico para mejorar su claridad comunicativa.", "Aplica principios de accesibilidad a los objetos gráficos de un libro."],
                        criterios: ["Crea un gráfico apropiado al tipo de dato (comparación, tendencia, proporción).", "Agrega o modifica una serie de datos y actualiza los elementos del gráfico (título, leyenda, ejes).", "Añade texto alternativo a todos los gráficos del libro."],
                        indicadores: ["Gráfico con título, ejes y leyenda correctamente etiquetados.", "Gráfico que se actualiza automáticamente al cambiar los datos de origen.", "100% de los gráficos del libro con texto alternativo."],
                        diversidad: ["Guía de 'qué gráfico usar según tu dato' (comparación=barras, tendencia=líneas, proporción=circular) como apoyo de decisión.", "Datos ya organizados para quien necesite enfocarse solo en la construcción del gráfico."],
                        jasper: ["Jasperactive · Excel Associate — módulo Manage Charts (cierre de la ruta)"],
                        adicionales: ["Graficar la evolución de asistencia del curso por período", "Crear una hoja de gráfico independiente para un reporte ejecutivo"],
                        proyecto: { titulo: "Panel de indicadores del laboratorio", desc: "Libro con 2–3 gráficos distintos (barras, líneas, circular) que resumen visualmente datos del inventario o desempeño del curso." }
                    }
                ]
            }
        ]
    },

    {
        id: "4to", grade: "4to de Secundaria", sections: "A y B", nivel: "Expert",
        app: "Excel", exam: "MO-211", color: "var(--xlx)", colorDk: "var(--xlx-dk)", colorLt: "var(--xlx-lt)",
        seal: "E", horas: 150,
        ejemplos: "plantillas de negocio personalizadas, gráficos financieros multi-eje, tablas de amortización y calendarios de inventario",
        compFund: ["Pensamiento lógico, creativo y crítico", "Resolución de problemas complejos", "Científica y tecnológica", "Ética digital (integridad de datos y macros)"],
        periodos: [
            {
                numero: 1, semanas: "Semanas 1–8", enfoque: "Nivel experto en la gestión del libro: macros, referencias entre libros y colaboración segura.",
                unidades: [
                    {
                        titulo: "Gestión de opciones y configuración del libro", dominio: "Manage Workbook Options and Settings",
                        apartados: ["Gestionar libros: copiar macros entre libros, referenciar datos de otros libros, habilitar macros en un libro, gestionar versiones del libro", "Preparar libros para colaboración: restringir edición, proteger hojas y rangos de celdas, proteger la estructura del libro, configurar opciones de cálculo de fórmulas"],
                        compEsp: ["Administra macros y referencias entre libros como un usuario de nivel experto.", "Protege la integridad estructural y de datos de un libro compartido.", "Configura opciones de cálculo según el tamaño y complejidad del libro."],
                        criterios: ["Copia una macro de un libro a otro conservando su funcionalidad.", "Referencia datos de un libro externo sin romper el vínculo.", "Protege hojas, rangos y estructura del libro con distintos niveles de permiso."],
                        indicadores: ["Libro con macro habilitada y copiada exitosamente a un segundo archivo.", "Fórmula que referencia otro libro y se actualiza correctamente.", "Libro protegido donde solo ciertas celdas son editables por otro usuario."],
                        diversidad: ["Macro de ejemplo ya grabada para analizar antes de crear una propia.", "Guía paso a paso de habilitar macros con capturas de las advertencias de seguridad de Excel."],
                        jasper: ["Jasperactive · Excel Expert — módulo Manage Workbook Options and Settings"],
                        adicionales: ["Vincular datos entre el libro de 'ventas' y el libro de 'inventario' del proyecto de unidad", "Proteger una plantilla dejando editable solo la zona de entrada de datos"],
                        proyecto: { titulo: "Plantilla de control de inventario protegida", desc: "Libro con macro básica, referencia a un segundo libro y protección de estructura/rangos según rol de usuario." }
                    }
                ]
            },
            {
                numero: 2, semanas: "Semanas 9–17", enfoque: "Datos a nivel experto: relleno avanzado, validación, y formato condicional con fórmulas.",
                unidades: [
                    {
                        titulo: "Gestión y formato avanzado de datos", dominio: "Manage and Format Data",
                        apartados: ["Rellenar celdas con base en datos existentes: Relleno rápido (Flash Fill), opciones avanzadas de Serie de relleno, RANDARRAY()", "Formatear y validar datos: formatos de número personalizados, configurar validación de datos, agrupar y desagrupar, subtotales y totales, quitar duplicados", "Formato condicional y filtrado avanzado: reglas personalizadas, reglas basadas en fórmulas, gestión de reglas"],
                        compEsp: ["Automatiza la carga y limpieza de datos con Relleno rápido y series avanzadas.", "Valida la entrada de datos para prevenir errores del usuario.", "Diseña reglas de formato condicional basadas en fórmulas propias."],
                        criterios: ["Usa Relleno rápido para extraer o combinar patrones de texto sin fórmulas.", "Configura validación de datos que restringe la entrada a valores válidos.", "Crea una regla de formato condicional basada en una fórmula personalizada."],
                        indicadores: ["Columna generada con Relleno rápido a partir de un patrón de 2–3 ejemplos.", "Celda de entrada que rechaza un valor fuera del rango de validación configurado.", "Regla de formato condicional por fórmula que resalta correctamente el caso de prueba."],
                        diversidad: ["Ejemplos de patrón claros y contrastantes para que Relleno rápido sea fácil de predecir.", "Plantilla de validación de datos pre-armada para adaptar en vez de crear desde cero."],
                        jasper: ["Jasperactive · Excel Expert — módulo Manage and Format Data"],
                        adicionales: ["Limpiar una base de datos de estudiantes desordenada con Relleno rápido y quitar duplicados", "Crear una lista desplegable de validación para el estado de un pedido (pendiente/entregado/cancelado)"],
                        proyecto: { titulo: "Sistema de control de pedidos con validación", desc: "Libro con datos limpiados por Relleno rápido, validación de datos por lista desplegable y formato condicional por fórmula." }
                    }
                ]
            },
            {
                numero: 3, semanas: "Semanas 18–26", enfoque: "Fórmulas avanzadas, búsqueda de datos, análisis 'qué pasaría si' y macros.",
                unidades: [
                    {
                        titulo: "Creación de fórmulas avanzadas y macros", dominio: "Create Advanced Formulas and Macros",
                        apartados: ["Operaciones lógicas anidadas: IF(), IFS(), SWITCH(), SUMIF(), AVERAGEIF(), COUNTIF(), SUMIFS(), AVERAGEIFS(), COUNTIFS(), MAXIFS(), MINIFS(), AND(), OR(), NOT(), LET()", "Búsqueda de datos: XLOOKUP(), VLOOKUP(), HLOOKUP(), MATCH(), INDEX()", "Funciones de fecha y hora: NOW(), TODAY(), WEEKDAY(), WORKDAY()", "Análisis de datos: Consolidar, Buscar objetivo, Administrador de escenarios, NPER(), PMT(), FILTER(), SORTBY()", "Solución de problemas de fórmulas: precedencia y dependencia, Ventana de inspección, reglas de comprobación de errores, evaluar fórmulas", "Macros: grabar, nombrar y editar macros simples"],
                        compEsp: ["Resuelve problemas de negocio combinando funciones lógicas y de búsqueda en una sola fórmula.", "Aplica análisis financiero básico (cuotas, plazos) con funciones especializadas.", "Diagnostica y corrige errores de fórmula usando las herramientas de auditoría de Excel.", "Automatiza tareas repetitivas mediante macros grabadas."],
                        criterios: ["Combina XLOOKUP() o VLOOKUP() con al menos una función lógica en un mismo caso de uso.", "Calcula una cuota de préstamo o ahorro con PMT() usando datos reales o simulados.", "Usa la Ventana de inspección o Evaluar fórmula para explicar un error propio.", "Graba y ejecuta una macro que automatiza una tarea de formato repetitiva."],
                        indicadores: ["Fórmula de búsqueda anidada con lógica condicional que resuelve el caso de prueba sin error.", "Tabla de amortización simple generada con PMT() y referencias correctas.", "Corrige un error de fórmula explicando la causa detectada con las herramientas de auditoría.", "Macro grabada y nombrada que reproduce una tarea de formato en un clic."],
                        diversidad: ["Progresión guiada: primero XLOOKUP simple, luego XLOOKUP + IF, luego anidada con SUMIFS, para escalonar dificultad.", "Plantilla de amortización con la fórmula PMT() ya ubicada como referencia visual.", "Reto de extensión: crear una macro con más de un paso para estudiantes avanzados."],
                        jasper: ["Jasperactive · Excel Expert — módulo Create Advanced Formulas and Macros"],
                        adicionales: ["Construir una tabla de amortización de un préstamo escolar simulado con PMT()", "Diagnosticar y corregir 3 fórmulas con errores intencionales usando la Ventana de inspección", "Grabar una macro que aplique el formato institucional a cualquier hoja nueva"],
                        proyecto: { titulo: "Simulador de préstamo o ahorro estudiantil", desc: "Libro con tabla de amortización usando PMT(), búsqueda de cuotas con XLOOKUP(), y una macro que formatea el reporte final." }
                    }
                ]
            },
            {
                numero: 4, semanas: "Semanas 27–35", enfoque: "Tablas y gráficos dinámicos de nivel experto, y cierre con simulacro de certificación.",
                unidades: [
                    {
                        titulo: "Gestión de gráficos y tablas avanzadas", dominio: "Manage Advanced Charts and Tables",
                        apartados: ["Gráficos avanzados: crear y modificar gráficos de doble eje; gráficos de Caja y bigotes, Combinado, Embudo, Histograma, Sunburst y Cascada", "PivotTables: crear tablas dinámicas, modificar selección y opciones de campos, crear segmentaciones de datos, agrupar datos, agregar campos calculados, configurar campos de valor", "PivotCharts: crear gráficos dinámicos, manipular opciones, aplicar estilos, profundizar en el detalle (drill down)"],
                        compEsp: ["Selecciona el gráfico avanzado adecuado (cascada, embudo, combinado) según la naturaleza del análisis.", "Resume grandes volúmenes de datos mediante tablas dinámicas con campos calculados.", "Comunica hallazgos de una tabla dinámica a través de un gráfico dinámico interactivo."],
                        criterios: ["Crea un gráfico avanzado (cascada, embudo o combinado) apropiado al caso de negocio propuesto.", "Construye una tabla dinámica con campo calculado y segmentación de datos funcional.", "Crea un gráfico dinámico vinculado a la tabla dinámica y profundiza en un detalle."],
                        indicadores: ["Gráfico de cascada o embudo que representa correctamente un flujo o proceso de negocio.", "Tabla dinámica con al menos un campo calculado y una segmentación de datos operativa.", "Gráfico dinámico que responde correctamente al filtrar la segmentación de datos."],
                        diversidad: ["Set de datos de negocio pre-cargado (ventas simuladas) para enfocarse en el análisis, no en la captura.", "Guía de decisión 'qué PivotTable/gráfico usar según la pregunta de negocio' como apoyo."],
                        jasper: ["Jasperactive · Excel Expert — módulo Manage Advanced Charts and Tables (cierre de la ruta)"],
                        adicionales: ["Construir una tabla dinámica de ventas simuladas de un negocio de barrio con segmentación por mes", "Crear un gráfico de cascada mostrando ingresos y gastos de un presupuesto"],
                        proyecto: { titulo: "Panel ejecutivo de análisis de negocio", desc: "Libro con tabla dinámica, campo calculado, segmentación de datos y un PivotChart vinculado, presentando el análisis de un caso de negocio simulado." }
                    }
                ]
            }
        ]
    },

    {
        id: "5to", grade: "5to de Secundaria", sections: "A y B", nivel: "Expert",
        app: "Word", exam: "MO-111", color: "var(--wex)", colorDk: "var(--wex-dk)", colorLt: "var(--wex-lt)",
        seal: "W", horas: 150,
        ejemplos: "un plan de negocios, un trabajo de investigación, un libro, un folleto especializado y una combinación de correspondencia masiva",
        compFund: ["Comunicativa avanzada", "Ética y ciudadana (integridad académica y de fuentes)", "Científica y tecnológica", "Resolución de problemas complejos"],
        periodos: [
            {
                numero: 1, semanas: "Semanas 1–8", enfoque: "Nivel experto en la gestión del documento: plantillas, versiones, y protección para colaboración.",
                unidades: [
                    {
                        titulo: "Gestión de opciones y configuración del documento", dominio: "Manage Document Options and Settings",
                        apartados: ["Gestionar documentos y plantillas: modificar plantillas existentes, gestionar versiones, comparar y combinar documentos, vincular a contenido externo, habilitar macros, gestionar la barra de acceso rápido, mostrar pestañas ocultas de la cinta, cambiar la fuente predeterminada de la plantilla Normal", "Preparar documentos para colaboración: restringir edición, proteger documentos con contraseña", "Configurar opciones de idioma: editar y mostrar en distintos idiomas, usar funciones específicas del idioma"],
                        compEsp: ["Personaliza plantillas y el entorno de Word a nivel experto para flujos de trabajo profesionales.", "Compara y combina versiones de un documento producidas por distintos autores.", "Protege documentos con contraseña y restricciones de edición según el nivel de confidencialidad."],
                        criterios: ["Modifica una plantilla existente y la reutiliza en un documento nuevo.", "Compara dos versiones de un mismo documento e identifica las diferencias.", "Protege un documento con contraseña y restringe el tipo de edición permitida."],
                        indicadores: ["Plantilla personalizada aplicada correctamente a un documento nuevo.", "Documento combinado que integra los cambios de dos versiones distintas sin pérdida de información.", "Documento protegido que solo permite comentarios, no edición directa."],
                        diversidad: ["Plantilla base ya modificada a medias para que el estudiante complete la personalización.", "Ejemplo guiado de comparación de documentos antes de la práctica autónoma."],
                        jasper: ["Jasperactive · Word Expert — módulo Manage Document Options and Settings"],
                        adicionales: ["Modificar la plantilla Normal con la fuente y colores institucionales del CEBUCATECI", "Comparar dos versiones de un mismo ensayo editado por distintos compañeros"],
                        proyecto: { titulo: "Plantilla institucional de trabajos de grado", desc: "Plantilla de Word personalizada (fuente, estilos, encabezado) protegida con contraseña, lista para que otros estudiantes la reutilicen." }
                    }
                ]
            },
            {
                numero: 2, semanas: "Semanas 9–17", enfoque: "Edición y formato avanzado: búsqueda con comodines y estilos personalizados.",
                unidades: [
                    {
                        titulo: "Uso de funciones avanzadas de edición y formato", dominio: "Use Advanced Editing and Formatting Features",
                        apartados: ["Buscar, reemplazar y pegar contenido: buscar y reemplazar con comodines y caracteres especiales, buscar y reemplazar formato y estilos, aplicar opciones de pegado", "Configurar opciones de diseño de párrafo: guiones y numeración de líneas, opciones de paginación de párrafo", "Crear y gestionar estilos de párrafo, carácter y tabla: crear, modificar y copiar estilos entre documentos o plantillas"],
                        compEsp: ["Usa comodines y caracteres especiales para ediciones masivas complejas.", "Diseña y mantiene un sistema propio de estilos reutilizable entre documentos.", "Controla la paginación y el diseño de párrafo en documentos extensos de nivel profesional."],
                        criterios: ["Ejecuta una búsqueda y reemplazo con comodines que resuelve un patrón complejo.", "Crea un estilo personalizado y lo copia a otro documento o plantilla.", "Configura opciones de paginación de párrafo (viudas/huérfanas, mantener con el siguiente) en un documento largo."],
                        indicadores: ["Reemplazo masivo correcto usando comodines en un documento de prueba con errores intencionales.", "Estilo de párrafo personalizado disponible y aplicado en dos documentos distintos.", "Documento extenso sin párrafos huérfanos ni títulos separados de su contenido."],
                        diversidad: ["Lista de referencia de comodines más usados como apoyo durante la práctica.", "Documento de prueba con errores ya identificados para practicar el reemplazo antes de crear uno propio."],
                        jasper: ["Jasperactive · Word Expert — módulo Use Advanced Editing and Formatting Features"],
                        adicionales: ["Limpiar un documento con errores de formato repetidos usando buscar/reemplazar con comodines", "Crear un set de estilos propio (título, subtítulo, cita) y reutilizarlo en dos ensayos distintos"],
                        proyecto: { titulo: "Manual de estilos personal de redacción", desc: "Conjunto de estilos de párrafo y carácter propios, aplicados consistentemente en un documento largo (10+ páginas) y reutilizados en un segundo documento." }
                    }
                ]
            },
            {
                numero: 3, semanas: "Semanas 18–26", enfoque: "Elementos de documento personalizados: building blocks, temas, índices y bibliografías.",
                unidades: [
                    {
                        titulo: "Creación de elementos de documento personalizados", dominio: "Create Custom Document Elements",
                        apartados: ["Crear y modificar bloques de creación: crear QuickParts, gestionar bloques de creación", "Crear elementos de diseño personalizados: conjuntos de colores, fuentes, temas y estilos personalizados", "Crear y gestionar índices: marcar entradas, crear índices, actualizar índices", "Crear y gestionar tablas de figuras: insertar títulos de figuras y tablas, configurar propiedades de título, insertar y modificar tabla de figuras", "Crear y gestionar bibliografías: crear y modificar fuentes de citas, insertar citas, insertar bibliografías"],
                        compEsp: ["Automatiza la reutilización de contenido mediante QuickParts y bloques de creación.", "Diseña una identidad visual propia (colores, fuentes, tema) para documentos personales o institucionales.", "Aplica normas de citación académica mediante herramientas automáticas de índice y bibliografía."],
                        criterios: ["Crea un QuickPart reutilizable (ej. bloque de firma o pie legal) y lo inserta en un documento nuevo.", "Diseña un tema personalizado (colores + fuentes) aplicado de forma consistente.", "Genera un índice y una bibliografía automáticos correctamente vinculados a las marcas y citas del documento."],
                        indicadores: ["QuickPart insertado correctamente en al menos dos documentos distintos.", "Tema personalizado guardado y reutilizable, aplicado a un documento de práctica.", "Documento de investigación con índice, tabla de figuras y bibliografía generados automáticamente."],
                        diversidad: ["Fuentes de cita ya cargadas para quien necesite enfocarse solo en el proceso de inserción de citas.", "Ejemplo de documento con índice y bibliografía ya resuelto para análisis previo."],
                        jasper: ["Jasperactive · Word Expert — módulo Create Custom Document Elements"],
                        adicionales: ["Diseñar un tema personalizado con los colores del CEBUCATECI y guardarlo para reutilizar", "Construir la bibliografía de un trabajo de investigación con al menos 5 fuentes citadas"],
                        proyecto: { titulo: "Trabajo de investigación de nivel experto", desc: "Documento de investigación de 6–8 páginas con QuickParts, tema personalizado, índice, tabla de figuras y bibliografía, todo generado automáticamente." }
                    }
                ]
            },
            {
                numero: 4, semanas: "Semanas 27–35", enfoque: "Funciones avanzadas: formularios, macros y combinación de correspondencia; cierre con simulacro de certificación.",
                unidades: [
                    {
                        titulo: "Uso de funciones avanzadas de Word", dominio: "Use Advanced Word Features",
                        apartados: ["Gestionar formularios, campos y controles: agregar campos personalizados, modificar propiedades de campo, insertar y configurar controles de contenido estándar", "Crear y modificar macros: grabar, nombrar, editar macros simples y copiarlas entre documentos o plantillas", "Realizar combinaciones de correspondencia: gestionar listas de destinatarios, insertar campos combinados, previsualizar resultados, crear documentos, etiquetas y sobres combinados"],
                        compEsp: ["Diseña formularios funcionales con controles de contenido para recolectar información estructurada.", "Automatiza tareas repetitivas de formato o edición mediante macros propias.", "Ejecuta una combinación de correspondencia completa, desde la lista de datos hasta el documento final impreso o en etiquetas."],
                        criterios: ["Crea un formulario con al menos 3 tipos distintos de controles de contenido funcionales.", "Graba, nombra y ejecuta una macro que automatiza una tarea real de formato.", "Ejecuta una combinación de correspondencia completa generando cartas o etiquetas personalizadas para una lista real."],
                        indicadores: ["Formulario funcional que un tercero puede completar sin instrucciones adicionales.", "Macro reutilizada exitosamente en un segundo documento.", "Lote de cartas o etiquetas combinadas generado sin errores para toda la lista de destinatarios."],
                        diversidad: ["Lista de destinatarios de ejemplo ya preparada en Excel para enfocarse en el proceso de combinación, no en la captura de datos.", "Formulario parcialmente construido como punto de partida para quien lo necesite."],
                        jasper: ["Jasperactive · Word Expert — módulo Use Advanced Word Features (cierre de la ruta)"],
                        adicionales: ["Diseñar un formulario de inscripción a un club o actividad del liceo con controles de contenido", "Grabar una macro que dé formato automático a cualquier carta formal nueva"],
                        proyecto: { titulo: "Campaña de invitación combinada del liceo", desc: "Combinación de correspondencia completa: carta modelo con campos combinados, lista de destinatarios real (simulada) y generación de etiquetas o sobres finales." }
                    }
                ]
            }
        ]
    }
];

/* =========================================================================
   DATOS DEL CURSO 6to · FUNDAMENTOS DE ANÁLISIS DE DATOS (Cisco NetAcad)
   Continuación de la ruta de certificación después de 5to · Word Expert.
   ========================================================================= */
const CERTIFICACIONES = [
    {
        id: "6to-datos", grade: "6to de Secundaria", sections: "A y B",
        materia: "Fundamentos de Análisis de Datos", herramienta: "Excel, SQL Server y Tableau",
        color: "var(--data)", colorDk: "var(--data-dk)", colorLt: "var(--data-lt)",
        seal: "D", horas: 120,
        ejemplos: "un dashboard de ventas en Tableau, consultas T-SQL sobre una base de datos relacional en SQL Server y un portafolio de análisis del conjunto de datos de películas",
        certificador: "Cisco Networking Academy", certificado: "Fundamentos de Análisis de Datos (Skills for All)",
        compFund: ["Científica y tecnológica", "Resolución de problemas", "Comunicativa", "Ética y ciudadana (uso responsable e imparcial de los datos)", "Pensamiento lógico, creativo y crítico"],
        cierre: {
            titulo: "Enfoque especial del período 4 — Tableau, ética de datos y portafolio final rumbo al examen de Cisco NetAcad",
            texto: "Tras cerrar la base de datos relacional del período anterior, las semanas restantes del período se dedican a comunicar hallazgos con Tableau, reconocer sesgos en el análisis y construir el portafolio de análisis completo (Excel + SQL Server + Tableau) sobre el conjunto de datos de películas que exige el curso oficial, como preparación directa para el examen final de Cisco Networking Academy.",
            tarjetas: [
                { b: "Diagnóstico", span: "Primer recorrido guiado por las 11 insignias del curso oficial, para ubicar qué módulos requieren repaso antes del examen final." },
                { b: "Dashboard en Tableau", span: "Construcción de al menos dos visualizaciones interactivas conectadas al conjunto de datos de películas trabajado durante el período." },
                { b: "Auditoría de sesgo", span: "Revisión guiada de una fuente de datos y sus visualizaciones para identificar sesgos de selección, medición o presentación." },
                { b: "Portafolio y examen final", span: "Entrega del portafolio de análisis completo (Excel, SQL Server y Tableau) y simulacro cronometrado del examen final de Cisco Networking Academy." }
            ]
        },
        periodos: [
            {
                numero: 1, semanas: "Semanas 1–9", enfoque: "Introducción al oficio del analista de datos: el ciclo del análisis, el portafolio del año y la primera exploración de un conjunto de datos propio.",
                unidades: [
                    {
                        titulo: "Proyectos de análisis de datos y comprensión de la información", dominio: "Módulos 1–2 del curso Cisco NetAcad · Proyectos de Análisis de Datos + Recopilación e Investigación de Datos",
                        apartados: ["El ciclo del analista de datos: recopilar, preparar, transformar, analizar y comunicar", "El portafolio de análisis como entregable final del curso: qué debe contener y cómo se evalúa", "Herramientas del año: hoja de cálculo (Excel), base de datos relacional (SQL Server) y herramienta de inteligencia de negocio (Tableau)", "Tipos de datos: cuantitativos y cualitativos, estructurados y no estructurados", "Fuentes de datos y funciones básicas de Excel para explorar un conjunto de datos por primera vez"],
                        compEsp: ["Describe las etapas del ciclo de un proyecto de análisis de datos y las relaciona con el portafolio final del curso.", "Distingue datos cuantitativos de cualitativos y datos estructurados de no estructurados en ejemplos reales.", "Explora un conjunto de datos nuevo con funciones básicas de Excel para formarse una primera impresión de su calidad."],
                        criterios: ["Explica con sus palabras cada etapa del ciclo del analista de datos usando un ejemplo propio.", "Clasifica correctamente un conjunto de datos dado según su tipo (cuantitativo/cualitativo, estructurado/no estructurado).", "Abre un conjunto de datos en Excel y reporta su tamaño, tipos de columna y primeras observaciones de calidad."],
                        indicadores: ["Diagrama propio (papel o digital) que representa el ciclo del analista de datos aplicado a un caso escogido por el estudiante.", "Tabla de clasificación de al menos 8 ejemplos de datos según sus dos criterios de tipo.", "Reporte breve de primera exploración de un dataset en Excel (filas, columnas, tipos de dato, valores llamativos)."],
                        diversidad: ["Conjunto de datos reducido y pre-explorado (Bigfoot o bike_sales, del curso oficial) para quien necesite un punto de partida guiado.", "Glosario ilustrado de términos del análisis de datos (dataset, registro, campo, variable) para consulta permanente.", "Reto de extensión: comparar dos conjuntos de datos distintos y argumentar cuál es de mayor calidad y por qué."],
                        practica: ["Recorrido guiado por el curso oficial de Cisco NetAcad: módulos 1.0–1.4 (Proyectos de Análisis de Datos)", "Laboratorio oficial 'Working with CSV Files' y primera exploración del conjunto de datos Bigfoot en Excel"],
                        adicionales: ["Boceto en papel del ciclo del analista de datos aplicado a una situación cotidiana del liceo (asistencia, notas, préstamos de biblioteca)", "Investigación breve: un ejemplo real dominicano donde el análisis de datos haya cambiado una decisión (salud, negocio, gobierno)"],
                        proyecto: { titulo: "Ficha de arranque del portafolio de análisis", desc: "Documento breve que define el conjunto de datos elegido para el portafolio del año, su tipo y fuente, y un primer reporte de exploración en Excel." }
                    }
                ]
            },
            {
                numero: 2, semanas: "Semanas 10–18", enfoque: "De los datos crudos a los datos útiles: limpieza, filtrado y transformación con Excel.",
                unidades: [
                    {
                        titulo: "Preparación, limpieza y transformación de datos con Excel", dominio: "Módulos 3–4 del curso Cisco NetAcad · Preparación y Limpieza de Datos + Transformando Datos con Excel",
                        apartados: ["Datos en archivos estructurados (CSV, Excel) frente a datos no estructurados", "Preparación de datos: duplicados, valores vacíos, formatos inconsistentes y errores de captura", "Clasificación y filtrado de datos con Excel", "Formato y ajuste de datos: texto a columnas, Relleno rápido, formatos numéricos", "Cálculos de datos: fórmulas y funciones para transformar columnas crudas en información útil"],
                        compEsp: ["Prepara un conjunto de datos crudo eliminando duplicados, valores vacíos y errores de formato antes de analizarlo.", "Ordena y filtra datos en Excel para responder preguntas específicas sobre un conjunto de datos.", "Transforma columnas de datos crudos en columnas útiles mediante fórmulas, funciones y Relleno rápido."],
                        criterios: ["Limpia un conjunto de datos con al menos tres tipos de problemas (duplicados, vacíos, formato) sin perder registros válidos.", "Ordena y filtra un conjunto de datos por múltiples criterios y documenta el resultado.", "Construye al menos tres columnas calculadas que transforman los datos crudos en información lista para analizar."],
                        indicadores: ["Conjunto de datos 'antes y después' que muestra la limpieza aplicada y su justificación.", "Reporte filtrado y ordenado que responde una pregunta de negocio concreta sobre el dataset del portafolio.", "Hoja de cálculo con columnas calculadas (fórmulas propias) correctamente etiquetadas y documentadas."],
                        diversidad: ["Conjunto de datos de práctica (Bike_Sales del curso oficial) con errores intencionales ya identificados para practicar la limpieza antes de aplicarla al dataset propio.", "Lista de verificación de limpieza de datos paso a paso como apoyo durante el proceso.", "Reto de extensión: automatizar la limpieza de un patrón repetido con Buscar y reemplazar avanzado."],
                        practica: ["Laboratorios oficiales de Cisco NetAcad 'Preparing Data', 'Manipulate Data' y 'Using Excel to Sort and Filter Data' sobre el conjunto de datos Bike_Sales", "Laboratorios oficiales 'Combining Data in Excel' y 'Using VLOOKUP in Data Analysis' para combinar fuentes"],
                        adicionales: ["Limpieza manual (en papel) de una lista de datos con errores intencionales antes de reproducirla en Excel", "Comparación en parejas de dos estrategias distintas de limpieza para el mismo conjunto de datos"],
                        proyecto: { titulo: "Conjunto de datos limpio y transformado del portafolio", desc: "Versión limpia, ordenada y con columnas calculadas del conjunto de datos elegido para el portafolio, lista para el análisis estadístico del siguiente período." }
                    }
                ]
            },
            {
                numero: 3, semanas: "Semanas 19–27", enfoque: "De Excel a la base de datos: estadística descriptiva y primeras consultas T-SQL en SQL Server.",
                unidades: [
                    {
                        titulo: "Estadística descriptiva y bases de datos relacionales con SQL Server", dominio: "Módulos 5–7 del curso Cisco NetAcad · Analizar los Datos con Estadísticas + Introducción a las Bases de Datos Relacionales y SQL + Introducción a las Consultas Estructuradas — adaptado a Microsoft SQL Server",
                        apartados: ["Estadística descriptiva para interpretar datos: medidas de tendencia central y de dispersión", "Elección de la visualización correcta según la pregunta de análisis, y detección de anomalías (outliers)", "Fundamentos de bases de datos relacionales: tablas, filas, columnas, claves primarias y foráneas", "Instalación y uso de SQL Server Management Studio (o Azure Data Studio) para conectarse a una base de datos", "Lenguaje T-SQL: SELECT, WHERE, ORDER BY, funciones de agregación (COUNT, SUM, AVG) y combinación de tablas con JOIN"],
                        compEsp: ["Calcula e interpreta medidas de tendencia central y de dispersión sobre un conjunto de datos en Excel.", "Reconoce la estructura de una base de datos relacional y el rol de las claves primaria y foránea.", "Escribe consultas T-SQL en SQL Server para filtrar, ordenar, agrupar y combinar datos de varias tablas."],
                        criterios: ["Calcula correctamente media, mediana, moda, rango y desviación estándar de un conjunto de datos dado.", "Identifica en un modelo de base de datos relacional las claves primarias y foráneas de cada tabla.", "Escribe y ejecuta en SQL Server consultas SELECT con WHERE, ORDER BY, una función de agregación y un JOIN entre dos tablas."],
                        indicadores: ["Reporte estadístico completo (medidas de tendencia central y dispersión) del dataset del portafolio, con interpretación en palabras propias.", "Diagrama simple de una base de datos relacional (2–3 tablas) señalando claves primarias y foráneas.", "Consulta T-SQL propia, ejecutada sin errores en SQL Server, que combina dos tablas y agrupa resultados con una función de agregación."],
                        diversidad: ["Base de datos de ejemplo pre-cargada en SQL Server (esquema simple de 2–3 tablas) para practicar antes de construir la propia.", "Plantilla de consulta T-SQL con espacios en blanco para completar como andamiaje inicial.", "Reto de extensión: escribir una subconsulta o una consulta con múltiples JOIN sobre el esquema de práctica."],
                        practica: ["Laboratorio oficial de Cisco NetAcad 'Interpret Visualizations with Respect to Outliers' y creación de visualizaciones en Excel sobre el dataset del portafolio", "Práctica guiada de gestión básica de datos y consultas T-SQL (SELECT, WHERE, ORDER BY, funciones de agregación, JOIN) en SQL Server Management Studio, adaptando el contenido oficial del curso — orientado a SQL genérico — a la sintaxis y herramientas de Microsoft SQL Server"],
                        adicionales: ["Ejercicio manual de cálculo de media, mediana y moda con lápiz y papel antes de comprobarlo en Excel", "Traducción guiada de 5 preguntas en español ('¿cuántos… agrupados por…?') a su consulta T-SQL equivalente en SQL Server"],
                        proyecto: { titulo: "Base de datos y consultas T-SQL del portafolio", desc: "Base de datos relacional en SQL Server con al menos dos tablas relacionadas por clave foránea, cargada con datos del portafolio, y un conjunto de consultas T-SQL (filtrado, ordenamiento, agregación y JOIN) documentadas." }
                    }
                ]
            },
            {
                numero: 4, semanas: "Semanas 28–35", enfoque: "Comunicar con Tableau, pensar con ética, y cerrar el año con el portafolio completo.",
                unidades: [
                    {
                        titulo: "Visualización con Tableau, ética y sesgo en los datos", dominio: "Módulos 8–9 del curso Cisco NetAcad · Introducción a Tableau + Ética y Sesgo en los Datos",
                        apartados: ["Presentación del entorno de Tableau y su conexión con fuentes de datos (Excel, bases de datos)", "Creación de visualizaciones en Tableau: gráficos, mapas y tablas", "Paneles (dashboards) interactivos en Tableau", "Sesgo en el análisis de datos: sesgo de selección, de medición y de confirmación", "Uso ético de los datos: privacidad, consentimiento y presentación honesta de resultados"],
                        compEsp: ["Conecta un conjunto de datos a Tableau y construye visualizaciones apropiadas a la pregunta de análisis.", "Construye un panel (dashboard) interactivo en Tableau que combina varias visualizaciones relacionadas.", "Identifica sesgos y dilemas éticos en un análisis de datos y propone cómo mitigarlos."],
                        criterios: ["Conecta el dataset del portafolio a Tableau y crea al menos tres visualizaciones distintas y apropiadas.", "Construye un panel interactivo con al menos dos visualizaciones vinculadas por un filtro común.", "Analiza un caso de análisis de datos dado e identifica correctamente el tipo de sesgo presente y una forma de corregirlo."],
                        indicadores: ["Conjunto de al menos tres visualizaciones en Tableau, cada una justificada según la pregunta que responde.", "Panel interactivo funcional que responde a un filtro o acción del usuario sin errores.", "Informe corto de auditoría de sesgo sobre una fuente de datos o visualización real, con al menos una recomendación de mejora."],
                        diversidad: ["Plantilla de panel de Tableau con la estructura ya definida (solo pendiente de conectar los datos) para quien necesite un punto de partida.", "Casos reales breves de sesgo de datos (ya resumidos) para analizar en pareja antes del análisis individual.", "Reto de extensión: reconstruir una visualización engañosa encontrada en medios y explicar por qué distorsiona los datos."],
                        practica: ["Laboratorio oficial de Cisco NetAcad 'Exploring Tableau' y creación de un panel propio con el dataset del portafolio", "Análisis guiado de un caso de sesgo de datos y uso ético de la información, siguiendo los módulos 9.1–9.2 del curso oficial"],
                        adicionales: ["Comparación de dos formas de visualizar el mismo dato (una honesta y una engañosa) y explicación de la diferencia", "Debate corto en clase: ¿hasta qué punto un panel puede 'maquillar' un resultado sin mentir técnicamente?"],
                        proyecto: { titulo: "Portafolio final de análisis de datos", desc: "Portafolio completo del conjunto de datos elegido en el período 1: exploración y limpieza en Excel, base de datos y consultas en SQL Server, panel interactivo en Tableau, y una nota de ética/sesgo sobre las limitaciones del análisis." }
                    }
                ]
            }
        ]
    }
];

/* =========================================================================
   DATOS DE LAS OPTATIVAS DE MATEMÁTICA Y TECNOLOGÍA (4to, 5to, 6to)
   ========================================================================= */
const OPTATIVAS = [
    {
        id: "opt-4to", grade: "4to de Secundaria", sections: "A y B",
        materia: "Matemática Financiera y Tecnología", herramienta: "Excel",
        color: "var(--exf)", colorDk: "var(--exf-dk)", colorLt: "var(--exf-lt)",
        seal: "Fx", horas: 120,
        ejemplos: "amortización de préstamos, calculadora de interés compuesto y simulador de anualidades en Excel",
        compFund: ["Ética y ciudadana", "Comunicativa", "Científica y tecnológica", "Resolución de problemas", "Pensamiento lógico, creativo y crítico"],
        cierre: {
            titulo: "Enfoque especial del período 4 — proyecto integrador financiero en Excel",
            texto: "Tras cerrar la última unidad de contenido del texto (Anualidades), las semanas restantes del período se dedican a construir y defender un proyecto financiero personal que integra todo lo trabajado en el año, siempre modelado y comprobado en Excel.",
            tarjetas: [
                { b: "Diagnóstico de la meta", span: "El estudiante define una meta financiera personal (ahorro, compra, viaje) que servirá de hilo conductor del proyecto final." },
                { b: "Modelado en Excel", span: "Construcción en Excel de los cálculos de las cinco unidades del año aplicados a esa meta: progresión de ahorro, interés, préstamo o anualidad." },
                { b: "Validación cruzada", span: "Cada resultado obtenido con una función de Excel se comprueba contra el cálculo manual de la fórmula correspondiente del texto." },
                { b: "Presentación y portafolio", span: "Defensa breve del archivo de Excel final ante el curso, explicando las decisiones financieras tomadas y por qué." }
            ]
        },
        periodos: [
            {
                numero: 1, semanas: "Semanas 1–9", enfoque: "Introducción a Excel como herramienta de análisis financiero y repaso de progresiones como base de las fórmulas financieras.",
                unidades: [
                    {
                        titulo: "Introducción a Excel orientado a matemática financiera", dominio: "Herramienta · antes de la Unidad 1 del texto",
                        apartados: ["Entorno de Excel: celdas, hojas, libros, tipos de datos y formatos numéricos (moneda, porcentaje, fecha)", "Fórmulas y funciones básicas: operadores aritméticos, referencias relativas y absolutas, funciones SUMA, PROMEDIO, POTENCIA", "Funciones financieras nativas: introducción a VF, VA, PAGO, TASA y NPER, y su relación con las fórmulas del texto", "Gráficos y tablas para visualizar el crecimiento del dinero en el tiempo"],
                        compEsp: ["Domina el entorno y la sintaxis básica de fórmulas de Excel para resolver cálculos matemáticos.", "Diferencia referencias relativas y absolutas y las aplica en el diseño de una hoja de cálculo reutilizable.", "Reconoce las funciones financieras nativas de Excel como equivalentes de las fórmulas que se estudiarán en el curso."],
                        criterios: ["Construye una hoja de cálculo con formato numérico correcto (moneda, porcentaje) sin errores.", "Aplica referencias absolutas para crear una plantilla reutilizable con un solo dato editable.", "Identifica y prueba al menos 3 funciones financieras nativas de Excel con datos de ejemplo."],
                        indicadores: ["Crea una hoja de cálculo funcional con al menos 5 fórmulas propias en menos de 30 minutos.", "Construye un gráfico de líneas que muestre el crecimiento de un capital a través de varios períodos.", "Explica con sus palabras la diferencia entre una referencia relativa y una absoluta usando un ejemplo propio."],
                        diversidad: ["Plantilla de Excel pre-formateada con celdas guiadas para quienes necesiten apoyo inicial.", "Video-tutoriales cortos de cada función para repaso autónomo.", "Reto de extensión: automatizar una tabla de amortización simple para estudiantes de ritmo avanzado."],
                        practica: ["Construir una calculadora de conversión de tasas (anual ↔ mensual) en Excel", "Graficar el crecimiento de un capital a interés simple vs. interés compuesto"],
                        adicionales: ["Ejercicio en papel: identificar manualmente qué función de Excel corresponde a cada fórmula financiera del texto", "Reto cronometrado: reproducir una plantilla financiera modelo en 20 minutos"],
                        proyecto: { titulo: "Mi primera hoja de finanzas personales", desc: "Hoja de cálculo en Excel que registre ingresos, gastos y ahorro mensual, aplicando formato numérico, fórmulas básicas y un gráfico de evolución del ahorro." }
                    },
                    {
                        titulo: "Progresiones", dominio: "Unidad 1 del texto · págs. 9–16",
                        apartados: ["Progresión aritmética: término general y suma de los n términos", "Progresión geométrica: término general y suma de los n términos", "Progresiones con recursos digitales (hoja de cálculo)"],
                        compEsp: ["Identifica progresiones aritméticas y geométricas y sus tipos en situaciones financieras.", "Calcula el término general y la suma de los n términos de una progresión.", "Utiliza Excel para generar y comprobar progresiones financieras (ej. crecimiento de un ahorro fijo)."],
                        criterios: ["Calcula correctamente el término n-ésimo de una progresión aritmética y de una geométrica.", "Calcula la suma de los n términos de ambos tipos de progresión.", "Reproduce una progresión en Excel usando fórmulas con referencias y arrastre, y la contrasta con el cálculo manual."],
                        indicadores: ["Resuelve al menos 5 ejercicios de término general y suma sin apoyo tecnológico.", "Construye en Excel una tabla que genere automáticamente los primeros 20 términos de una progresión dada.", "Explica con un ejemplo real (ahorro programado) la diferencia práctica entre una progresión aritmética y una geométrica."],
                        diversidad: ["Guía de pasos con ejemplos numéricos resueltos para quienes necesiten repetición del procedimiento.", "Trabajo en parejas para el traspaso de la fórmula matemática a la fórmula de Excel.", "Reto de extensión: modelar en Excel una progresión geométrica con razón variable."],
                        practica: ["Generar en Excel una progresión aritmética y una geométrica con fórmulas arrastrables", "Comparar visualmente (gráfico) el crecimiento aritmético vs. geométrico de un ahorro"],
                        adicionales: ["Ejercicios manuales de término general y suma de progresiones", "Problema contextualizado: plan de ahorro con aporte fijo creciente"],
                        proyecto: { titulo: "Simulador de ahorro programado", desc: "Hoja de Excel que modele un plan de ahorro (aritmético) y un plan de inversión con interés (geométrico) durante 24 meses, con gráfico comparativo." }
                    }
                ]
            },
            {
                numero: 2, semanas: "Semanas 10–18", enfoque: "El valor del dinero en el tiempo: interés simple e interés compuesto calculados y comprobados con Excel.",
                unidades: [
                    {
                        titulo: "Interés simple", dominio: "Unidad 2 del texto · págs. 17–34",
                        apartados: ["El interés simple y su fórmula", "Cálculo del tiempo exacto y aproximado", "Interés simple exacto y ordinario (bancario), con tiempo exacto y aproximado", "Despeje de tasa, tiempo y capital", "Monto o valor al vencimiento"],
                        compEsp: ["Calcula el interés simple con tiempo anual, mensual o diario a partir de la fórmula.", "Determina el tiempo exacto y el tiempo aproximado entre dos fechas.", "Despeja capital, tasa o tiempo a partir de la fórmula de interés simple y de valor al vencimiento.", "Usa Excel para automatizar el cálculo del interés simple en cualquiera de sus variantes."],
                        criterios: ["Calcula correctamente el interés simple exacto y el ordinario para un mismo problema y compara resultados.", "Calcula el tiempo exacto entre dos fechas usando funciones de fecha de Excel.", "Despeja cualquiera de las variables de la fórmula de interés simple con precisión."],
                        indicadores: ["Resuelve problemas de interés simple con tiempo exacto y aproximado, manual y en Excel, obteniendo el mismo resultado.", "Construye en Excel una calculadora de interés simple que reciba capital, tasa y tiempo, y devuelva el monto.", "Usa una función de fecha de Excel para automatizar el cálculo del tiempo entre fechas."],
                        diversidad: ["Tabla de conversión de tasas y tiempos impresa como apoyo permanente.", "Plantilla de Excel con las fórmulas ya escritas para que el estudiante solo interprete resultados, como punto de partida.", "Reto de extensión: calculadora de interés simple con selector de tipo (exacto/ordinario) mediante una función SI."],
                        practica: ["Calculadora de interés simple en Excel con funciones de fecha", "Comparar en una misma hoja el interés exacto vs. el ordinario para el mismo préstamo"],
                        adicionales: ["Ejercicios manuales de despeje de capital, tasa y tiempo", "Caso real: calcular el interés de un préstamo informal entre familiares"],
                        proyecto: { titulo: "Calculadora de interés simple", desc: "Hoja de Excel que calcule interés simple exacto y ordinario, con una función SI que permita elegir el tipo y funciones de fecha para el tiempo exacto." }
                    },
                    {
                        titulo: "Interés compuesto e intereses sobre saldos insolutos", dominio: "Unidad 3 del texto · págs. 35–56",
                        apartados: ["El interés compuesto y su fórmula del monto", "Interés compuesto con períodos de capitalización", "Cálculo del valor actual o presente y de la tasa", "Cálculo del interés compuesto por medio de tabla", "Intereses sobre saldos insolutos"],
                        compEsp: ["Calcula el monto a interés compuesto con distintos períodos de capitalización.", "Calcula el valor actual o presente y la tasa de una inversión a interés compuesto.", "Distingue el interés sobre saldos insolutos del interés compuesto tradicional.", "Usa las funciones financieras de Excel para automatizar los cálculos de interés compuesto."],
                        criterios: ["Calcula correctamente el monto a interés compuesto para capitalización anual, semestral y mensual.", "Calcula el valor presente de un monto futuro dado.", "Reproduce con una función financiera nativa de Excel un resultado obtenido manualmente."],
                        indicadores: ["Resuelve problemas de monto e interés compuesto con al menos dos períodos de capitalización distintos.", "Construye en Excel una tabla de crecimiento del capital período a período (interés compuesto por tabla).", "Compara con una gráfica el crecimiento de un capital a interés simple frente a interés compuesto en el mismo plazo."],
                        diversidad: ["Tabla de valores de (1+i)^n pre-calculada como apoyo para la verificación manual.", "Plantilla de Excel con la estructura de la tabla de capitalización ya armada, solo pendiente de fórmulas.", "Reto de extensión: automatizar el cálculo con capitalización continua."],
                        practica: ["Calculadora de monto a interés compuesto usando una función financiera de Excel", "Tabla período a período de interés compuesto con fórmulas arrastrables"],
                        adicionales: ["Ejercicios manuales de cálculo del valor presente y la tasa", "Comparación de ofertas de dos bancos con distinta capitalización para la misma inversión"],
                        proyecto: { titulo: "Simulador de inversión a interés compuesto", desc: "Hoja de Excel que compare, para un mismo capital, el monto final con capitalización anual, semestral y mensual, con un gráfico comparativo." }
                    }
                ]
            },
            {
                numero: 3, semanas: "Semanas 19–27", enfoque: "De la fórmula financiera a la decisión: préstamos, tarjetas de crédito y el pago periódico, todo modelado en Excel.",
                unidades: [
                    {
                        titulo: "Préstamos y tarjetas de crédito", dominio: "Unidad 4 del texto · págs. 57–68",
                        apartados: ["Préstamos: qué tomar en cuenta al solicitarlo y tipos de préstamos", "Toma de decisiones basada en cálculos financieros", "Tarjetas de crédito: historia, glosario, componentes y costos asociados", "El estado de cuenta"],
                        compEsp: ["Explica la aplicación de procedimientos aritméticos para comprender y analizar situaciones reales de préstamos.", "Construye y realiza operaciones con expresiones que arrojen cálculos financieros para tomar decisiones.", "Utiliza Excel para calcular la cuota mensual de un préstamo y su tabla de amortización.", "Analiza los componentes de un estado de cuenta de tarjeta de crédito."],
                        criterios: ["Calcula la cuota mensual de un préstamo dado el capital, la tasa y el plazo.", "Construye una tabla de amortización completa (cuota, interés, capital, saldo) en Excel.", "Interpreta correctamente los componentes de un estado de cuenta de tarjeta de crédito."],
                        indicadores: ["Usa una función de Excel para calcular la cuota mensual de un préstamo dado.", "Construye una tabla de amortización de al menos 12 períodos con fórmulas arrastrables en Excel.", "Explica, a partir de un estado de cuenta modelo, cuáles cargos aumentan la deuda y cuáles la disminuyen."],
                        diversidad: ["Estado de cuenta modelo simplificado con los términos clave resaltados y explicados.", "Plantilla de tabla de amortización con las primeras filas resueltas como ejemplo.", "Reto de extensión: comparar dos ofertas de préstamo con distinta tasa y plazo usando Excel."],
                        practica: ["Calculadora de cuota mensual y tabla de amortización con una función financiera de Excel", "Simulador del costo de solo pagar el mínimo de una tarjeta de crédito"],
                        adicionales: ["Análisis de un estado de cuenta real (anonimizado) para identificar sus componentes", "Debate guiado: ventajas y riesgos de una tarjeta de crédito para un joven que empieza a trabajar"],
                        proyecto: { titulo: "Calculadora de préstamos con tabla de amortización", desc: "Hoja de Excel que, a partir de capital, tasa y plazo ingresados por el usuario, calcule la cuota mensual y genere la tabla de amortización completa." }
                    }
                ]
            },
            {
                numero: 4, semanas: "Semanas 28–35", enfoque: "Anualidades y cierre del curso: del ahorro programado al proyecto financiero integrador en Excel.",
                unidades: [
                    {
                        titulo: "Anualidades", dominio: "Unidad 5 del texto · págs. 69–91",
                        apartados: ["Anualidades: concepto y clasificación", "Monto de una anualidad cierta ordinaria", "Valor actual o presente de una anualidad cierta ordinaria", "Cálculo del pago periódico", "Anualidades anticipadas y anualidades diferidas"],
                        compEsp: ["Argumenta la solución de un problema financiero que implique anualidades.", "Interpreta los resultados obtenidos mediante procedimientos matemáticos y los contrasta con situaciones reales.", "Formula y resuelve problemas matemáticos aplicando anualidades.", "Utiliza Excel para calcular el monto, el valor presente y el pago periódico de una anualidad."],
                        criterios: ["Calcula el monto de una anualidad cierta ordinaria dado el pago periódico, la tasa y el plazo.", "Calcula el valor presente de una anualidad ordinaria.", "Calcula el pago periódico (R) dado el monto o el valor presente de una anualidad.", "Distingue una anualidad anticipada de una diferida y ajusta el cálculo correspondiente."],
                        indicadores: ["Usa una función financiera de Excel para calcular el monto de una anualidad ordinaria.", "Usa una función financiera de Excel para calcular el pago periódico requerido para alcanzar una meta de ahorro.", "Resuelve un caso de anualidad diferida calculando primero el valor presente en el punto de diferimiento."],
                        diversidad: ["Línea de tiempo gráfica de los pagos como apoyo visual para diferenciar ordinaria, anticipada y diferida.", "Plantilla de Excel con la estructura de cada tipo de anualidad ya etiquetada.", "Reto de extensión: plan de retiro personal con aportes mensuales durante 20 años."],
                        practica: ["Calculadora de anualidades (monto, valor presente y pago) con funciones financieras de Excel", "Comparar en una misma hoja una anualidad ordinaria y una anticipada para el mismo pago"],
                        adicionales: ["Ejercicios manuales de cálculo del pago periódico y del valor presente", "Caso real: plan de ahorro para una meta personal (viaje, vehículo, estudios)"],
                        proyecto: { titulo: "Mi plan de ahorro a futuro", desc: "Hoja de Excel que calcule cuánto debe ahorrar mensualmente el estudiante para alcanzar una meta financiera personal en un plazo definido, incluyendo el monto final." }
                    }
                ]
            }
        ]
    },

    {
        id: "opt-5to", grade: "5to de Secundaria", sections: "A y B",
        materia: "Estadística, Probabilidad y Tecnología", herramienta: "Google Colab + Python",
        color: "var(--pystat)", colorDk: "var(--pystat-dk)", colorLt: "var(--pystat-lt)",
        seal: "Py", horas: 120,
        ejemplos: "análisis de datos con pandas, gráficos con matplotlib y simulaciones de probabilidad en Python",
        compFund: ["Científica y tecnológica", "Resolución de problemas", "Comunicativa", "Pensamiento lógico, creativo y crítico", "Ética y ciudadana"],
        cierre: {
            titulo: "Enfoque especial del período 4 — proyecto integrador de análisis de datos con Python",
            texto: "Tras cerrar la última unidad de contenido del texto (Probabilidad), las semanas restantes del período se dedican a un proyecto de análisis de datos que integra estadística descriptiva, correlación y probabilidad sobre un conjunto de datos elegido por el estudiante, desarrollado en Python.",
            tarjetas: [
                { b: "Diagnóstico del dataset", span: "El estudiante elige o recolecta un conjunto de datos propio (encuesta, deporte, hábitos) que será la base del proyecto final." },
                { b: "Análisis descriptivo", span: "Aplicación con Python de todas las unidades del año: tablas, correlación, medidas de tendencia central y de dispersión sobre ese conjunto de datos." },
                { b: "Modelado de probabilidad", span: "Simulación en Python de un experimento aleatorio relacionado con el mismo tema del dataset elegido." },
                { b: "Presentación y portafolio", span: "Defensa breve del notebook de Python final ante el curso, explicando qué conclusiones arroja el análisis." }
            ]
        },
        periodos: [
            {
                numero: 1, semanas: "Semanas 1–9", enfoque: "Introducción a Python como herramienta de análisis estadístico y estudio de la estadística unidimensional, tablas, gráficos y correlación entre variables.",
                unidades: [
                    {
                        titulo: "Introducción a Python orientado a estadística y probabilidad", dominio: "Herramienta · antes de la Unidad 1 del texto",
                        apartados: ["Entorno de trabajo (Python o Google Colab): variables, tipos de datos y estructuras de control básicas", "Listas y diccionarios para almacenar conjuntos de datos", "Introducción a la librería pandas: series, DataFrames, carga de datos desde una tabla o archivo", "Introducción a la librería matplotlib: gráficos de barras, líneas y de dispersión"],
                        compEsp: ["Domina la sintaxis básica de Python para almacenar y manipular conjuntos de datos.", "Utiliza pandas para organizar datos estadísticos en tablas (DataFrames).", "Utiliza matplotlib para representar gráficamente un conjunto de datos."],
                        criterios: ["Escribe un script de Python que almacene y recorra un conjunto de datos usando listas.", "Carga un conjunto de datos en un DataFrame de pandas y calcula una operación básica sobre él (promedio, conteo).", "Genera al menos dos tipos distintos de gráfico con matplotlib a partir de los mismos datos."],
                        indicadores: ["Escribe y ejecuta un script de Python funcional en menos de 20 minutos con apoyo de guía.", "Construye un DataFrame de pandas a partir de una tabla de datos entregada por el docente.", "Genera un gráfico de barras y uno de dispersión con matplotlib a partir de un mismo conjunto de datos."],
                        diversidad: ["Notebook de Python (Colab) preconfigurado con celdas guiadas para quienes necesiten apoyo inicial.", "Video-tutoriales cortos de cada función usada.", "Reto de extensión: cargar un dataset propio (encuesta del curso) y graficarlo."],
                        practica: ["Cargar en un DataFrame los datos de una encuesta rápida del curso y graficarlos", "Comparar visualmente dos conjuntos de datos usando subgráficas de matplotlib"],
                        adicionales: ["Ejercicio de lápiz y papel: identificar qué estructura de Python (lista, diccionario, DataFrame) conviene para cada tipo de dato", "Reto cronometrado: reproducir un gráfico modelo con matplotlib en 15 minutos"],
                        proyecto: { titulo: "Encuesta y panorama de datos del curso", desc: "Script de Python que recolecte una variable numérica y una categórica de sus compañeros, las organice en un DataFrame y las represente en al menos dos gráficos distintos." }
                    },
                    {
                        titulo: "Estadística, tablas y gráficos. Correlación entre variables", dominio: "Unidad 1 del texto · págs. 7–30",
                        apartados: ["Estadística unidimensional: población, muestra, variable", "Tablas y gráficos estadísticos", "Diagrama de dispersión", "Correlación entre dos variables", "Coeficiente de correlación lineal y rectas de regresión", "Uso de la tecnología para tablas, gráficas y diagramas de dispersión"],
                        compEsp: ["Define los principales conceptos estadísticos y construye tablas y gráficos con y sin recursos digitales.", "Identifica los casos en que existe correlación lineal entre variables para estimar valores mediante rectas de regresión.", "Usa Python (pandas y matplotlib) para automatizar tablas, gráficos y diagramas de dispersión."],
                        criterios: ["Construye tablas de frecuencia para datos agrupados y no agrupados.", "Construye un diagrama de dispersión y determina la dependencia funcional o aleatoria entre dos variables.", "Calcula el coeficiente de correlación lineal de Pearson y lo interpreta.", "Predice valores de 'y' a partir de valores de 'x' usando la ecuación de la recta de regresión."],
                        indicadores: ["Calcula manualmente el coeficiente de correlación de Pearson para un conjunto de datos pequeño.", "Reproduce el mismo cálculo con Python (pandas) y verifica que coincide con el cálculo manual.", "Genera un diagrama de dispersión con recta de regresión superpuesta usando matplotlib."],
                        diversidad: ["Tabla de datos reducida (menos pares) para quienes necesitan practicar el procedimiento manual antes de automatizarlo.", "Notebook con las celdas de código ya escritas, solo pendientes de los datos, como plantilla de apoyo.", "Reto de extensión: comparar la correlación entre tres variables distintas del mismo conjunto de datos."],
                        practica: ["Calcular con pandas el coeficiente de correlación de Pearson entre dos variables reales (ej. horas de estudio y calificación)", "Graficar con matplotlib el diagrama de dispersión y la recta de regresión"],
                        adicionales: ["Ejercicios manuales de cálculo de la covarianza y el coeficiente de correlación", "Debate guiado: correlación no implica causalidad, con ejemplos de la vida cotidiana"],
                        proyecto: { titulo: "¿Existe relación?", desc: "Investigación con datos propios (ej. horas de sueño y rendimiento académico) que calcule el coeficiente de correlación de Pearson manualmente y con Python, y presente la recta de regresión con una predicción." }
                    }
                ]
            },
            {
                numero: 2, semanas: "Semanas 10–18", enfoque: "Medidas de tendencia central y de posición, calculadas manualmente y automatizadas con Python.",
                unidades: [
                    {
                        titulo: "Medidas de tendencia central y de posición", dominio: "Unidad 2 del texto · págs. 31–52",
                        apartados: ["Medidas de tendencia central para datos no agrupados: media, mediana, moda, media geométrica y media armónica", "Medidas de tendencia central para datos agrupados", "Medidas de posición: cuartiles, deciles y percentiles", "Medidas de tendencia central y de posición con recursos digitales"],
                        compEsp: ["Reconoce y calcula las medidas de tendencia central para datos agrupados y no agrupados.", "Define y calcula cuartiles, deciles y percentiles como medidas de posición.", "Utiliza Python (pandas) para calcular medidas de tendencia central y de posición."],
                        criterios: ["Calcula la media, mediana y moda de un conjunto de datos no agrupados y agrupados.", "Calcula cuartiles, deciles y percentiles e interpreta su significado.", "Reproduce con funciones de pandas los mismos resultados obtenidos manualmente."],
                        indicadores: ["Resuelve al menos 5 ejercicios de medidas de tendencia central sin apoyo tecnológico.", "Calcula con Python el cuartil 1, la mediana (cuartil 2) y el cuartil 3 de un conjunto de datos.", "Explica con un ejemplo real la diferencia entre media, mediana y moda cuando hay valores atípicos."],
                        diversidad: ["Hoja de fórmulas resumida como apoyo permanente durante el cálculo manual.", "Notebook con funciones de pandas ya importadas, solo pendiente de aplicarlas a los datos.", "Reto de extensión: calcular e interpretar percentiles sobre un conjunto de datos con valores atípicos."],
                        practica: ["Calculadora de medidas de tendencia central con pandas sobre un conjunto de datos real", "Calcular cuartiles y percentiles con Python e identificar valores atípicos"],
                        adicionales: ["Ejercicios manuales de cálculo de media, mediana, moda y media geométrica", "Caso real: comparar el salario 'promedio' según se use media o mediana"],
                        proyecto: { titulo: "Radiografía de un conjunto de datos", desc: "Script de Python que calcule y explique todas las medidas de tendencia central y de posición de un conjunto de datos elegido por el estudiante, identificando si hay valores atípicos." }
                    }
                ]
            },
            {
                numero: 3, semanas: "Semanas 19–27", enfoque: "Medidas de dispersión: cuantificar cuánto varían los datos, a mano y con Python.",
                unidades: [
                    {
                        titulo: "Medidas de dispersión", dominio: "Unidad 3 del texto · págs. 53–68",
                        apartados: ["Parámetros de dispersión: recorrido, desviación media, varianza y desviación típica", "Cálculo manual de los parámetros de dispersión", "Uso de la tecnología para el cálculo de parámetros de dispersión", "Resolución de problemas"],
                        compEsp: ["Clasifica y define las medidas de dispersión de un conjunto de datos.", "Modela e interpreta situaciones de la vida diaria a través de medidas de variación.", "Utiliza Python para calcular parámetros de dispersión."],
                        criterios: ["Calcula sin herramientas tecnológicas la desviación media, la varianza y la desviación típica de un conjunto de datos.", "Interpreta el significado de una desviación típica alta frente a una baja en un contexto real.", "Reproduce con Python los mismos resultados obtenidos manualmente."],
                        indicadores: ["Resuelve al menos 4 problemas de cálculo manual de varianza y desviación típica.", "Calcula con Python la desviación típica de dos conjuntos de datos distintos y compara cuál varía más.", "Explica con un ejemplo real por qué dos conjuntos con la misma media pueden tener dispersión distinta."],
                        diversidad: ["Tabla auxiliar (desviaciones al cuadrado) pre-estructurada para organizar el cálculo manual paso a paso.", "Notebook con las funciones estadísticas ya importadas como apoyo.", "Reto de extensión: comparar la dispersión de tres grupos usando el coeficiente de variación."],
                        practica: ["Calculadora de varianza y desviación típica con Python sobre datos reales del curso", "Comparar con Python la dispersión de dos conjuntos de datos (ej. dos secciones del mismo examen)"],
                        adicionales: ["Ejercicios manuales de cálculo de recorrido, desviación media y varianza", "Problema contextualizado: ¿cuál de dos equipos de baloncesto es más regular en su anotación?"],
                        proyecto: { titulo: "¿Quién es más consistente?", desc: "Análisis con Python de dos conjuntos de datos comparables (ej. calificaciones de dos períodos) que calcule varianza y desviación típica y concluya cuál es más consistente." }
                    }
                ]
            },
            {
                numero: 4, semanas: "Semanas 28–35", enfoque: "Probabilidad, simulada y calculada con Python, y cierre del curso con un proyecto de análisis de datos integrador.",
                unidades: [
                    {
                        titulo: "Probabilidad", dominio: "Unidad 4 del texto · págs. 69–95",
                        apartados: ["Concepto de probabilidad: experimentos deterministas y aleatorios, espacio muestral, sucesos", "Cálculo de probabilidades: regla de Laplace, diagramas en árbol, tablas de contingencia", "Probabilidad en experimentos compuestos: sucesos dependientes e independientes", "Uso de la tecnología para el cálculo de probabilidades"],
                        compEsp: ["Reconoce diferentes formas de calcular probabilidades de eventos simples y compuestos.", "Construye y realiza cálculos de probabilidades con eventos y fenómenos naturales como modelos.", "Utiliza Python para simular experimentos aleatorios y verificar resultados teóricos de probabilidad."],
                        criterios: ["Calcula la probabilidad de un suceso simple aplicando la regla de Laplace.", "Calcula probabilidades de sucesos compuestos usando diagramas de árbol o tablas de contingencia.", "Distingue sucesos dependientes de independientes y calcula su probabilidad conjunta."],
                        indicadores: ["Resuelve al menos 5 problemas de probabilidad de sucesos simples y compuestos sin apoyo tecnológico.", "Escribe una simulación en Python que repita un experimento aleatorio miles de veces y compare la frecuencia relativa obtenida con la probabilidad teórica.", "Construye con Python un diagrama de árbol o tabla de contingencia para un experimento compuesto."],
                        diversidad: ["Diagramas de árbol parcialmente dibujados como apoyo para completar en la práctica manual.", "Notebook con la simulación de Python ya estructurada, solo pendiente de ajustar el experimento.", "Reto de extensión: simular con Python un experimento con más de dos sucesos dependientes."],
                        practica: ["Simular con Python el lanzamiento de una moneda y un dado miles de veces y comparar con la probabilidad teórica", "Construir con Python una tabla de contingencia a partir de datos reales del curso"],
                        adicionales: ["Ejercicios manuales de cálculo de probabilidad con la regla de Laplace y diagramas de árbol", "Juego de dados o cartas en clase para recolectar datos y verificar la probabilidad teórica de forma experimental"],
                        proyecto: { titulo: "Simulador de probabilidad", desc: "Script de Python que simule un experimento aleatorio elegido por el estudiante (dados, monedas, cartas) miles de veces, grafique cómo la frecuencia relativa se acerca a la probabilidad teórica, y explique la ley de los grandes números." }
                    }
                ]
            }
        ]
    },

    {
        id: "opt-6to", grade: "6to de Secundaria", sections: "A y B",
        materia: "Trigonometría, Cálculo Diferencial y Tecnología", herramienta: "Google Colab + Python",
        color: "var(--blend)", colorDk: "var(--blend-dk)", colorLt: "var(--blend-lt)",
        seal: "Py", horas: 120,
        ejemplos: "círculo trigonométrico, gráficas de funciones, coordenadas polares, límites, derivadas, interpolación y diferenciación numérica en Google Colab",
        compFund: ["Científica y tecnológica", "Pensamiento lógico, creativo y crítico", "Resolución de problemas", "Comunicativa", "Desarrollo personal y espiritual"],
        cierre: {
            titulo: "Enfoque especial del período 4 — proyecto integrador de matemática computacional en Google Colab",
            texto: "Las semanas finales integran trigonometría, funciones, límites, derivadas y métodos numéricos en un único notebook de Google Colab. El estudiante debe mostrar el procedimiento matemático, el código Python, las gráficas y la interpretación del resultado.",
            tarjetas: [
                { b: "Problema matemático", span: "El estudiante selecciona un fenómeno o problema real que pueda modelarse con funciones trigonométricas o de cálculo diferencial." },
                { b: "Modelo en Python", span: "Construcción del notebook en Google Colab usando Python, NumPy, Matplotlib y, cuando corresponda, SymPy para comprobar y visualizar procedimientos." },
                { b: "Validación", span: "Cada resultado computacional se contrasta con al menos un procedimiento manual, estimación gráfica o cálculo analítico." },
                { b: "Defensa y portafolio", span: "Presentación breve del notebook final, explicando la matemática, las decisiones de programación y las conclusiones." }
            ]
        },
        periodos: [
            {
                numero: 1, semanas: "Semanas 1–9", enfoque: "Aprender Python desde cero en Google Colab y construir la base trigonométrica: ángulos, radianes, círculo unitario y funciones trigonométricas.",
                unidades: [
                    {
                        titulo: "Introducción a Google Colab y Python para matemática", dominio: "Herramienta · antes de la Unidad 1",
                        apartados: ["Google Colab: notebooks, celdas de código y texto, ejecución y organización del trabajo", "Python desde cero: variables, tipos numéricos, operadores, funciones, listas y condicionales básicos", "NumPy para operaciones numéricas y arreglos", "Matplotlib para construir gráficas matemáticas", "SymPy como apoyo opcional para comprobar expresiones, simplificaciones y derivadas"],
                        compEsp: ["Ejecuta y organiza un notebook de Google Colab sin experiencia previa en programación.", "Escribe expresiones matemáticas básicas en Python y utiliza funciones numéricas.", "Representa datos y funciones mediante gráficas generadas con Python."],
                        criterios: ["Crea y ejecuta un notebook con variables, operaciones y funciones simples.", "Utiliza NumPy para trabajar con arreglos de valores.", "Genera al menos dos gráficas con Matplotlib y explica qué representan."],
                        indicadores: ["Escribe y ejecuta un programa funcional en menos de 20 minutos con apoyo de una guía inicial.", "Explica con sus palabras la diferencia entre una variable, una función y una lista.", "Entrega un notebook organizado con título, explicación, código y resultados."],
                        diversidad: ["Notebook base con celdas parcialmente preparadas.", "Guía visual de sintaxis Python y ejemplos mínimos.", "Reto de extensión: crear una función propia que reciba valores y devuelva un resultado matemático."],
                        practica: ["Calculadora matemática en Google Colab: operaciones, potencias, raíces y porcentajes", "Gráficas básicas de una función lineal y una función cuadrática con NumPy y Matplotlib"],
                        adicionales: ["Ejercicios manuales equivalentes a los cálculos programados", "Reto cronometrado: reproducir un notebook modelo y explicar cada celda"],
                        proyecto: { titulo: "Mi primer laboratorio matemático en Colab", desc: "Notebook de Google Colab que documente los primeros programas del estudiante, cálculos matemáticos y gráficas básicas." }
                    },
                    {
                        titulo: "Trigonometría: ángulos, radianes y círculo unitario", dominio: "Unidad 1 · Fundamentos trigonométricos",
                        apartados: ["Medición angular: grados y radianes", "Conversión entre grados y radianes", "Círculo unitario y coordenadas de puntos", "Seno, coseno y tangente a partir del círculo unitario", "Signos y valores trigonométricos por cuadrante"],
                        compEsp: ["Relaciona las medidas angulares con las coordenadas del círculo unitario.", "Calcula y representa razones trigonométricas en distintos cuadrantes.", "Utiliza Python para comprobar valores y visualizar funciones trigonométricas."],
                        criterios: ["Convierte correctamente entre grados y radianes.", "Determina seno, coseno y tangente de ángulos notables.", "Comprueba mediante Python los valores obtenidos manualmente."],
                        indicadores: ["Resuelve al menos 10 conversiones y valores trigonométricos con precisión.", "Construye en Colab el círculo unitario y ubica puntos correspondientes a ángulos dados.", "Explica por qué los signos cambian según el cuadrante."],
                        diversidad: ["Círculo unitario impreso como apoyo visual.", "Notebook con funciones de conversión ya preparadas.", "Reto de extensión: animar el punto del círculo unitario mediante una secuencia de valores."],
                        practica: ["Construir el círculo unitario en Google Colab con NumPy y Matplotlib", "Comparar valores manuales de seno, coseno y tangente con Python"],
                        adicionales: ["Ejercicios de ángulos notables sin tecnología", "Problemas contextualizados de pendientes, alturas y ángulos"],
                        proyecto: { titulo: "Laboratorio del círculo unitario", desc: "Notebook que muestre el círculo unitario, conversiones de ángulos y una tabla/gráfica de seno, coseno y tangente." }
                    }
                ]
            },
            {
                numero: 2, semanas: "Semanas 10–18", enfoque: "Funciones trigonométricas, identidades, ecuaciones y coordenadas polares, con representación y verificación en Python.",
                unidades: [
                    {
                        titulo: "Funciones trigonométricas e identidades", dominio: "Unidad 2 · Funciones trigonométricas",
                        apartados: ["Funciones seno, coseno y tangente", "Amplitud, período, fase y desplazamientos", "Gráficas de funciones trigonométricas", "Identidades fundamentales y simplificación", "Ecuaciones trigonométricas básicas"],
                        compEsp: ["Analiza las características de las funciones trigonométricas.", "Aplica identidades para transformar y comprobar expresiones.", "Utiliza Python para representar y validar soluciones."],
                        criterios: ["Identifica amplitud, período y desplazamiento de una función trigonométrica.", "Simplifica expresiones usando identidades fundamentales.", "Representa una función y verifica soluciones con Python."],
                        indicadores: ["Construye al menos tres gráficas trigonométricas modificando parámetros.", "Comprueba cinco identidades mediante sustitución numérica en Colab.", "Resuelve ecuaciones trigonométricas básicas y verifica las soluciones gráficamente."],
                        diversidad: ["Plantillas de gráficas con parámetros ya definidos.", "Tabla de identidades fundamentales como referencia.", "Reto de extensión: explorar cómo cambia una gráfica al modificar amplitud, período y fase."],
                        practica: ["Graficar seno, coseno y tangente con parámetros variables en Colab", "Verificar identidades trigonométricas con NumPy y SymPy"],
                        adicionales: ["Simplificación manual de identidades", "Problemas de ecuaciones trigonométricas y análisis de soluciones"],
                        proyecto: { titulo: "Simulador de funciones trigonométricas", desc: "Notebook interactivo que permita modificar parámetros de una función trigonométrica y analizar visualmente sus efectos." }
                    },
                    {
                        titulo: "Coordenadas polares", dominio: "Unidad 3 · Coordenadas polares",
                        apartados: ["Transformación de coordenadas polares y rectangulares", "Gráficas de ecuaciones polares", "Circunferencia, cardioide, rosa polar y espiral", "Transformación de funciones", "Herramientas tecnológicas para visualizar curvas polares"],
                        compEsp: ["Transforma puntos y ecuaciones entre sistemas polares y rectangulares.", "Interpreta gráficas polares y sus parámetros.", "Usa Python para generar y comparar curvas polares."],
                        criterios: ["Convierte correctamente puntos entre coordenadas polares y rectangulares.", "Transforma ecuaciones sencillas entre ambos sistemas.", "Genera en Colab al menos tres curvas polares distintas."],
                        indicadores: ["Convierte manualmente al menos 5 puntos sin error.", "Construye mediante Python una cardioide, una rosa polar y una espiral.", "Explica la diferencia visual entre una gráfica polar y su equivalente cartesiana."],
                        diversidad: ["Plantilla circular graduada para trabajo manual.", "Notebook con la estructura de graficación preparada.", "Reto de extensión: variar un parámetro y estudiar cómo cambia el número de pétalos de una rosa polar."],
                        practica: ["Generar curvas polares con NumPy y Matplotlib", "Convertir una lista de puntos entre coordenadas polares y rectangulares con Python"],
                        adicionales: ["Ejercicios manuales de localización y conversión", "Comparación en papel milimetrado de curvas polares y cartesianas"],
                        proyecto: { titulo: "Galería de curvas polares", desc: "Notebook de Colab con al menos tres curvas polares, sus ecuaciones, parámetros, gráficas y explicación matemática." }
                    }
                ]
            },
            {
                numero: 3, semanas: "Semanas 19–27", enfoque: "Transición hacia el cálculo diferencial: funciones, límites, continuidad y relación entre la gráfica y el comportamiento local.",
                unidades: [
                    {
                        titulo: "Funciones, límites y continuidad", dominio: "Unidad 4 · Introducción al cálculo diferencial",
                        apartados: ["Dominio y rango de funciones", "Composición y transformaciones de funciones", "Idea intuitiva de límite", "Límites laterales y límites infinitos", "Continuidad y discontinuidades", "Aproximación numérica de límites con tablas y gráficas"],
                        compEsp: ["Analiza funciones desde su representación algebraica, tabular y gráfica.", "Interpreta el límite como aproximación y comportamiento local.", "Utiliza Python para construir tablas y gráficas que apoyen el razonamiento."],
                        criterios: ["Determina dominios y analiza transformaciones de funciones.", "Estima límites mediante tablas y gráficas.", "Distingue funciones continuas y discontinuas en casos sencillos."],
                        indicadores: ["Resuelve al menos 6 problemas de límites por procedimientos algebraicos y gráficos.", "Construye en Colab una tabla de aproximación por izquierda y derecha.", "Explica gráficamente una discontinuidad removible, de salto o infinita."],
                        diversidad: ["Gráficas preconstruidas para interpretar antes de calcular.", "Tabla de valores parcialmente completada.", "Reto de extensión: comparar un límite con distintas tasas de aproximación."],
                        practica: ["Aproximar límites en Google Colab mediante tablas de valores", "Visualizar continuidad y discontinuidades con Matplotlib"],
                        adicionales: ["Cálculo manual de límites notables", "Clasificación de funciones continuas y discontinuas"],
                        proyecto: { titulo: "Explorador de límites", desc: "Notebook que permita elegir una función y observar mediante tablas y gráficas cómo se aproxima al límite desde ambos lados." }
                    },
                    {
                        titulo: "Funciones cuádricas y geometría analítica", dominio: "Unidad 5 · Funciones cuádricas",
                        apartados: ["Funciones cuadráticas y sus parámetros", "Parábola y transformaciones", "Superficies y representaciones espaciales básicas", "Relación entre ecuación, tabla y gráfica", "Visualización tecnológica de funciones"],
                        compEsp: ["Relaciona expresiones algebraicas con representaciones gráficas.", "Analiza parámetros de funciones cuadráticas y su efecto geométrico.", "Utiliza Python para representar y comparar funciones."],
                        criterios: ["Identifica vértice, eje de simetría y transformaciones.", "Representa funciones cuadráticas correctamente.", "Compara varias funciones modificando parámetros en Python."],
                        indicadores: ["Grafica al menos cuatro funciones cuadráticas y explica sus transformaciones.", "Construye una tabla de valores y verifica la gráfica en Colab.", "Relaciona el cambio de un parámetro con el cambio visual de la parábola."],
                        diversidad: ["Plantilla de función cuadrática con parámetros editables.", "Guía visual para identificar vértice y eje de simetría.", "Reto de extensión: construir una superficie 3D sencilla a partir de una función."],
                        practica: ["Graficar familias de parábolas en Google Colab", "Comparar numéricamente y gráficamente transformaciones de una función cuadrática"],
                        adicionales: ["Ejercicios manuales de vértice y transformaciones", "Problemas contextualizados de trayectoria parabólica"],
                        proyecto: { titulo: "Laboratorio de familias de funciones", desc: "Notebook que explore cómo los parámetros modifican una familia de funciones cuadráticas y documente las conclusiones." }
                    }
                ]
            },
            {
                numero: 4, semanas: "Semanas 28–35", enfoque: "Derivadas, aplicaciones y métodos numéricos: del concepto de pendiente al análisis computacional.",
                unidades: [
                    {
                        titulo: "Métodos numéricos, error e interpolación", dominio: "Unidad 6 · Métodos numéricos",
                        apartados: ["Error absoluto y relativo", "Aproximaciones numéricas", "Interpolación lineal y polinómica", "Método de Newton", "Matriz de Vandermonde y polinomios interpolantes"],
                        compEsp: ["Analiza el error asociado a aproximaciones numéricas.", "Aplica métodos de interpolación para estimar valores.", "Utiliza Python para automatizar cálculos y comparar resultados."],
                        criterios: ["Calcula error absoluto y relativo.", "Aplica interpolación lineal y polinómica en casos sencillos.", "Implementa en Colab un procedimiento numérico y valida el resultado."],
                        indicadores: ["Resuelve manualmente al menos 4 ejercicios de error.", "Construye una interpolación polinómica en Python y compara con datos conocidos.", "Explica cuándo una aproximación numérica es suficientemente confiable."],
                        diversidad: ["Tabla de fórmulas de error y ejemplo resuelto.", "Notebook con el algoritmo parcialmente construido.", "Reto de extensión: comparar dos métodos de interpolación sobre el mismo conjunto de datos."],
                        practica: ["Interpolación de datos con NumPy en Google Colab", "Comparación de error absoluto y relativo mediante tablas y gráficas"],
                        adicionales: ["Ejercicios manuales de Newton e interpolación", "Análisis de un conjunto de datos experimentales"],
                        proyecto: { titulo: "Laboratorio de aproximación numérica", desc: "Notebook que compare un método de interpolación con los datos originales y documente el error obtenido." }
                    },
                    {
                        titulo: "Derivada y reglas de diferenciación", dominio: "Unidad 7 · Cálculo diferencial",
                        apartados: ["Interpretación geométrica de la derivada como pendiente", "Definición de derivada mediante límite", "Reglas de la potencia, producto, cociente y cadena", "Derivadas de funciones trigonométricas", "Derivadas de funciones polinómicas y compuestas"],
                        compEsp: ["Interpreta la derivada como tasa de cambio y pendiente de la recta tangente.", "Calcula derivadas mediante reglas básicas.", "Utiliza Python/SymPy para comprobar derivadas y Matplotlib para visualizar tangentes."],
                        criterios: ["Calcula derivadas de funciones básicas y compuestas.", "Interpreta el significado de una derivada en un contexto.", "Comprueba resultados con herramientas de Python."],
                        indicadores: ["Resuelve al menos 10 derivadas manuales de dificultad progresiva.", "Grafica una función y su recta tangente en un punto usando Colab.", "Explica la diferencia entre tasa de cambio media e instantánea."],
                        diversidad: ["Tabla de reglas de derivación.", "Ejercicios graduados con apoyo visual.", "Reto de extensión: comparar derivación simbólica y aproximación numérica."],
                        practica: ["Calcular y comprobar derivadas con SymPy en Google Colab", "Visualizar recta secante y recta tangente con Matplotlib"],
                        adicionales: ["Derivación manual de funciones algebraicas y trigonométricas", "Problemas contextualizados de velocidad y crecimiento"],
                        proyecto: { titulo: "Laboratorio de rectas tangentes", desc: "Notebook que muestre una función, su derivada, una recta tangente y la interpretación de la tasa de cambio en un punto." }
                    },
                    {
                        titulo: "Aplicaciones y diferenciación numérica", dominio: "Unidad 8 · Aplicaciones de la derivada y diferenciación numérica",
                        apartados: ["Crecimiento y decrecimiento", "Máximos y mínimos", "Problemas de optimización sencillos", "Aproximación de derivadas mediante diferencias finitas", "Comparación entre derivada analítica y numérica", "Interpretación de resultados y limitaciones numéricas"],
                        compEsp: ["Aplica la derivada al análisis de variación y optimización.", "Aproxima derivadas numéricamente y compara con resultados analíticos.", "Integra matemática, programación y comunicación de resultados."],
                        criterios: ["Determina intervalos de crecimiento y decrecimiento en funciones sencillas.", "Resuelve problemas básicos de máximos y mínimos.", "Compara una derivada analítica con una aproximación numérica."],
                        indicadores: ["Resuelve al menos 3 problemas de optimización contextualizada.", "Implementa diferencias finitas en Colab y analiza el efecto del tamaño de paso.", "Explica por qué una aproximación numérica puede diferir de la derivada exacta."],
                        diversidad: ["Problemas de optimización con esquema gráfico.", "Código base para diferencias finitas.", "Reto de extensión: estudiar cómo el error cambia al modificar el tamaño de paso."],
                        practica: ["Implementar derivación numérica por diferencias finitas en Google Colab", "Comparar derivada exacta y numérica mediante gráficas de error"],
                        adicionales: ["Ejercicios manuales de máximos, mínimos y crecimiento", "Problema de optimización relacionado con una situación real"],
                        proyecto: { titulo: "Proyecto integrador: Matemática computacional en Colab", desc: "Notebook final que integre una función real, análisis trigonométrico o de límites, derivada, representación gráfica, aproximación numérica, validación y conclusiones." }
                    }
                ]
            }
        ]
    }
];

/* =========================================================================
   DATOS DEL CURSO STEAM · CREACIÓN DE VIDEOJUEGOS CON UNITY (4to A)
   ========================================================================= */
const STEAM = [
    {
        id: "steam-4to", grade: "4to de Secundaria", sections: "A",
        materia: "Creación de Videojuegos con Unity", herramienta: "Unity + C#",
        color: "var(--uty)", colorDk: "var(--uty-dk)", colorLt: "var(--uty-lt)",
        seal: "U3D", horas: 120,
        ejemplos: "un mundo 3D explorable con física realista, un personaje programado en C# con movimiento y salto, un enemigo con IA básica y un mini-videojuego jugable con objetivo, puntaje y condición de victoria",
        compFund: ["Ética y ciudadana", "Comunicativa", "Científica y tecnológica", "Resolución de problemas", "Pensamiento lógico, creativo y crítico"],
        cierre: {
            titulo: "Enfoque especial del período 4 — proyecto integrador: mi primer videojuego jugable",
            texto: "Tras cerrar la última unidad de contenido, las semanas restantes del período se dedican por completo a integrar, probar, pulir y presentar un videojuego propio que reúne todo lo aprendido en el año: mundo, movimiento, niveles, interfaz, sonido y un enemigo con IA básica.",
            tarjetas: [
                { b: "Diseño del concepto", span: "El estudiante define la idea, el objetivo y las reglas de su propio videojuego antes de tocar Unity, en un documento breve de diseño." },
                { b: "Producción en Unity", span: "Construcción del juego completo en Unity integrando escenario, scripts de C#, UI, sonido y enemigo, apoyándose en lo trabajado en los tres períodos anteriores." },
                { b: "Pruebas y depuración", span: "Sesiones de playtesting entre compañeros para detectar errores (bugs) y ajustar la dificultad y el 'game feel' antes de la entrega final." },
                { b: "Presentación y publicación", span: "Compilación (build) del juego, breve manual de juego y demo en vivo ante el curso explicando decisiones de diseño y programación." }
            ]
        },
        periodos: [
            {
                numero: 1, semanas: "Semanas 1–9", enfoque: "Fundamentos de programación en C# y del entorno Unity: instalar y explorar el editor, escribir los primeros scripts y construir el primer mundo 3D navegable, listo para moverse y recorrerse.",
                unidades: [
                    {
                        titulo: "Introducción a C# para videojuegos con Unity", dominio: "Fundamentos de programación · antes de la Unidad 1",
                        apartados: ["El entorno de desarrollo: Unity Editor y Visual Studio / editor de scripts", "Variables, tipos de datos y operadores en C#", "Estructuras condicionales (if / else) aplicadas a decisiones de juego", "Estructura de un script MonoBehaviour: los métodos Start() y Update()"],
                        compEsp: ["Reconoce la sintaxis básica de C# y la relaciona con la lógica de un videojuego.", "Diferencia los tipos de datos y operadores más usados en la programación de un juego.", "Explica el ciclo de vida de un script de Unity a través de Start() y Update()."],
                        criterios: ["Escribe un script en C# sin errores de sintaxis que declare variables y las modifique con operadores.", "Aplica una estructura condicional para cambiar el comportamiento de un objeto según una condición simple.", "Distingue en un script propio qué código corresponde a Start() y cuál a Update(), y explica por qué."],
                        indicadores: ["Crea y ejecuta su primer script de C# adjunto a un GameObject en menos de 20 minutos.", "Resuelve al menos 3 ejercicios cortos de variables y condicionales en C# sin apoyo.", "Explica con sus palabras la diferencia entre un código que corre una vez y uno que corre cada fotograma."],
                        diversidad: ["Plantilla de script con comentarios guía para completar los espacios en blanco.", "Glosario visual bilingüe (inglés-español) de la terminología básica de C# y Unity.", "Reto de extensión: programar un contador con una condición de reinicio automático."],
                        practica: ["Crear un script que cambie el color o el tamaño de un objeto al presionar una tecla", "Programar un pequeño contador en pantalla usando la consola de Unity (Debug.Log)"],
                        adicionales: ["Ejercicios de mesa con pseudocódigo antes de escribir en C# real", "Juego de roles: 'ser la computadora' siguiendo instrucciones tipo if/else en papel"],
                        proyecto: { titulo: "Mi primer script vivo", desc: "Script en C# adjunto a un objeto de Unity que reaccione a una tecla del teclado, mostrando en pantalla y por consola el cambio de estado producido." }
                    },
                    {
                        titulo: "Introducción a Unity y Conceptos Básicos", dominio: "Unidad 1 del curso",
                        apartados: ["La interfaz de Unity: ventanas Scene, Game, Hierarchy, Inspector y Project", "GameObjects y Components: cómo se arma un objeto del juego", "Assets, carpetas del proyecto y organización de un proyecto de Unity", "Escenas (Scenes): qué son y cómo se guardan y se cambian"],
                        compEsp: ["Se ubica con autonomía en la interfaz de Unity y sus ventanas principales.", "Comprende la relación entre GameObjects y Components como bloques de construcción del juego.", "Organiza un proyecto de Unity siguiendo una estructura de carpetas ordenada."],
                        criterios: ["Ubica y usa correctamente las cinco ventanas principales del editor de Unity.", "Agrega y quita Components a un GameObject para modificar su comportamiento.", "Guarda y organiza una escena nueva dentro de una estructura de carpetas propia."],
                        indicadores: ["Crea una escena nueva y agrega al menos 3 GameObjects distintos con Components propios.", "Explica con sus palabras la diferencia entre un GameObject y un Component.", "Organiza su proyecto en carpetas (Scripts, Scenes, Materials) sin ayuda."],
                        diversidad: ["Mapa visual impreso de la interfaz de Unity con las ventanas rotuladas.", "Checklist paso a paso para la primera exploración guiada del editor.", "Reto de extensión: recrear una escena de ejemplo solo a partir de una captura de pantalla."],
                        practica: ["Explorar el editor de Unity creando y modificando 3 GameObjects distintos", "Organizar un proyecto nuevo con la estructura de carpetas recomendada"],
                        adicionales: ["Cuestionario corto de identificación de las ventanas del editor", "Comparación guiada entre Unity y otro software conocido (por ejemplo, un editor de imágenes) para relacionar conceptos de interfaz"],
                        proyecto: { titulo: "Mi primera escena en Unity", desc: "Escena nueva y organizada con al menos 3 GameObjects con Components distintos, guardada dentro de una estructura de carpetas propia del proyecto." }
                    },
                    {
                        titulo: "Creación de un Mundo Básico en Unity", dominio: "Unidad 2 del curso",
                        apartados: ["Terreno (Terrain) y primitivas 3D (cubo, esfera, plano) como bloques de construcción", "Materiales, texturas y color aplicados a los objetos del mundo", "Iluminación básica: luz direccional y su efecto sobre la escena", "La cámara: posición, ángulo y seguimiento simple del escenario"],
                        compEsp: ["Construye un entorno 3D básico combinando terreno y primitivas.", "Aplica materiales y texturas para dar identidad visual a un mundo de juego.", "Ajusta la iluminación y la cámara para lograr una escena legible y agradable."],
                        criterios: ["Construye un escenario reconocible usando terreno y al menos 4 primitivas.", "Aplica materiales o texturas distintas a los elementos principales del mundo.", "Configura una cámara que muestre el escenario completo desde un ángulo adecuado."],
                        indicadores: ["Construye un mundo 3D básico (piso, paredes u obstáculos, decoración) en una sesión de clase.", "Aplica al menos 3 materiales distintos y explica el efecto visual de cada uno.", "Ajusta la luz direccional y describe cómo cambia el ambiente de la escena."],
                        diversidad: ["Set de materiales y texturas prediseñado para quienes necesiten empezar con menos variables.", "Video corto de referencia con un mundo básico ya terminado como meta visual.", "Reto de extensión: construir un segundo escenario con una temática distinta (día/noche)."],
                        practica: ["Construir un escenario 3D simple con terreno, paredes y al menos un obstáculo", "Aplicar materiales y ajustar la luz direccional para lograr un ambiente propio"],
                        adicionales: ["Boceto en papel del escenario antes de construirlo en Unity, como plano de referencia", "Galería y comentario entre compañeros de los primeros mundos construidos"],
                        proyecto: { titulo: "Mi primer escenario jugable", desc: "Entorno 3D básico construido en Unity con terreno, al menos 4 elementos con materiales propios, iluminación ajustada y una cámara que lo muestre completo." }
                    },
                    {
                        titulo: "Movimiento y Física en Unity", dominio: "Unidad 3 del curso",
                        apartados: ["El componente Rigidbody y la simulación de gravedad", "Colliders: detección de choques y de límites del mundo", "Programación del movimiento del jugador con Input (teclado)", "Diferencia entre mover un objeto por Transform y moverlo por física"],
                        compEsp: ["Aplica el componente Rigidbody para simular física realista sobre un objeto.", "Programa en C# el movimiento de un personaje controlado por el jugador.", "Distingue cuándo conviene mover un objeto por Transform y cuándo por física."],
                        criterios: ["Configura un Rigidbody y un Collider para que un objeto caiga y choque de forma creíble.", "Escribe un script que mueva un personaje con las teclas de dirección.", "Explica con un ejemplo propio la diferencia entre movimiento por Transform y por física."],
                        indicadores: ["Programa un personaje que se mueve, y opcionalmente salta, con el teclado.", "Configura al menos 2 objetos con Rigidbody y Collider que interactúen entre sí de forma creíble.", "Detecta y corrige un error común de física (por ejemplo, un objeto que atraviesa otro) explicando la causa."],
                        diversidad: ["Script de movimiento base con líneas comentadas para completar progresivamente.", "Tabla de referencia rápida de las teclas de Input más usadas en Unity.", "Reto de extensión: agregar un salto con control de altura variable según el tiempo de tecla presionada."],
                        practica: ["Programar el movimiento de un personaje en las 4 direcciones con físicas de Unity", "Configurar Rigidbody y Colliders para que el personaje choque de forma creíble con el escenario"],
                        adicionales: ["Ejercicio de depuración: identificar y corregir un script de movimiento con un error intencional", "Comparación en clase de dos formas distintas de programar el mismo movimiento"],
                        proyecto: { titulo: "Personaje en movimiento", desc: "Script de C# que controle un personaje con física real (Rigidbody y Collider), capaz de moverse en las 4 direcciones dentro del escenario construido en la unidad anterior." }
                    },
                    {
                        titulo: "Diseño de Niveles Básicos en Unity", dominio: "Unidad 4 del curso",
                        apartados: ["Principios básicos de diseño de niveles: recorrido, dificultad progresiva y objetivo claro", "Bloqueo de niveles (greyboxing) con primitivas antes de decorar", "Obstáculos, plataformas y puntos de control (checkpoints)", "Iteración de un nivel a partir de la prueba de un compañero"],
                        compEsp: ["Aplica principios básicos de diseño de niveles para crear un recorrido jugable.", "Bloquea un nivel con primitivas antes de invertir tiempo en decoración.", "Itera el diseño de un nivel a partir de la retroalimentación de un compañero."],
                        criterios: ["Diseña un nivel con un inicio, un recorrido con obstáculos y un objetivo final claro.", "Bloquea el nivel completo con primitivas antes de agregar detalle visual.", "Modifica al menos un elemento del nivel a partir de la prueba de un compañero."],
                        indicadores: ["Construye un nivel jugable de principio a fin con el personaje programado en la unidad anterior.", "Explica con sus palabras por qué bloqueó el nivel antes de decorarlo.", "Registra por escrito un cambio realizado al nivel tras la prueba de un compañero y su motivo."],
                        diversidad: ["Plantilla impresa tipo 'mapa de nivel' para planificar el recorrido antes de construirlo en Unity.", "Ejemplo de nivel bloqueado (greybox) ya resuelto como referencia visual.", "Reto de extensión: agregar un camino alterno o secreto dentro del mismo nivel."],
                        practica: ["Bloquear un nivel jugable completo usando primitivas dentro del escenario del curso", "Probar el nivel de un compañero y anotar al menos dos observaciones de mejora"],
                        adicionales: ["Dibujo en papel del mapa del nivel antes de construirlo (planificación previa)", "Rueda de pruebas cruzadas: cada estudiante juega el nivel de otro y da retroalimentación oral"],
                        proyecto: { titulo: "Mi primer nivel jugable", desc: "Nivel bloqueado (greybox) con inicio, recorrido con obstáculos y objetivo final, jugable con el personaje programado, ajustado tras la prueba de un compañero." }
                    }
                ]
            },
            {
                numero: 2, semanas: "Semanas 10–18", enfoque: "Profundización en C#: funciones, bucles e interacción del jugador, aplicadas a mecánicas jugables como colisiones, recolección de objetos y una interfaz de usuario con puntaje y vidas.",
                unidades: [
                    {
                        titulo: "Funciones, bucles e interacción del jugador en C#", dominio: "Unidad 5 del curso",
                        apartados: ["Funciones propias: creación, parámetros y valores de retorno", "Bucles for y while aplicados a lógica de juego (por ejemplo, generar objetos)", "Detección de colisiones y triggers: OnCollisionEnter y OnTriggerEnter", "Input del jugador más allá del teclado: clic de mouse y ejes de movimiento"],
                        compEsp: ["Crea funciones propias en C# para organizar y reutilizar lógica de juego.", "Aplica bucles para automatizar tareas repetitivas dentro de un script.", "Programa la detección de colisiones y triggers para generar reacciones en el juego."],
                        criterios: ["Escribe una función con parámetros que resuelve una tarea concreta del juego.", "Usa un bucle for o while para repetir una acción un número determinado de veces.", "Detecta una colisión o un trigger entre dos objetos y ejecuta una acción en respuesta."],
                        indicadores: ["Crea al menos una función propia y la llama desde Start() o Update().", "Genera con un bucle una fila de objetos en el escenario sin repetir el código manualmente.", "Programa un objeto que desaparece o cambia al ser tocado por el personaje."],
                        diversidad: ["Diagrama de flujo simple para planificar una función antes de programarla.", "Ejemplos comentados línea por línea de OnTriggerEnter para consulta permanente.", "Reto de extensión: programar un evento que solo se active la primera vez que ocurre la colisión."],
                        practica: ["Programar una función que genere una fila de obstáculos usando un bucle", "Programar un objeto coleccionable que desaparece al chocar con el personaje (trigger)"],
                        adicionales: ["Ejercicios de mesa: seguir a mano la ejecución de un bucle para predecir su resultado", "Depuración guiada de un script con un bucle infinito intencional"],
                        proyecto: { titulo: "Zona de obstáculos y coleccionables", desc: "Sección del nivel generada en parte con un bucle, que incluya al menos un objeto coleccionable programado con OnTriggerEnter." }
                    },
                    {
                        titulo: "Interfaz de usuario (UI) y sistema de puntaje", dominio: "Unidad 6 del curso",
                        apartados: ["El Canvas y los elementos de UI: Text/TextMeshPro, Image, Button", "Variables de puntaje y vidas, y su actualización en tiempo real", "Conexión entre la lógica del juego (scripts) y los elementos visuales de UI", "Un Game Manager simple para centralizar el estado del juego"],
                        compEsp: ["Construye una interfaz de usuario funcional dentro de Unity.", "Programa un sistema de puntaje que se actualiza en tiempo real según la acción del jugador.", "Centraliza variables clave del juego en un script Game Manager."],
                        criterios: ["Crea un Canvas con al menos un texto de puntaje y lo posiciona correctamente en pantalla.", "Actualiza el valor del puntaje en pantalla cada vez que el jugador recolecta un objeto.", "Centraliza en un único script las variables de puntaje y vidas del juego."],
                        indicadores: ["Muestra en pantalla un puntaje que aumenta correctamente al recolectar cada objeto.", "Explica con sus palabras por qué conviene centralizar el puntaje en un Game Manager en lugar de repetirlo en cada script.", "Corrige un error común de referencia entre un script y un elemento de UI."],
                        diversidad: ["Plantilla de Canvas ya armada, con textos rotulados, como punto de partida.", "Diagrama simple de 'quién le habla a quién' entre scripts y UI para visualizar la conexión.", "Reto de extensión: agregar un contador de vidas además del puntaje."],
                        practica: ["Crear un Canvas con texto de puntaje conectado al script del jugador", "Programar un Game Manager simple que centralice puntaje y vidas"],
                        adicionales: ["Ejercicio de rastreo: dibujar en papel el flujo de datos entre el script del jugador y la UI", "Revisión entre pares del Game Manager de un compañero, buscando variables repetidas o sueltas"],
                        proyecto: { titulo: "HUD funcional del juego", desc: "Interfaz de usuario con puntaje visible que se actualiza en tiempo real al recolectar objetos, controlada desde un Game Manager centralizado." }
                    }
                ]
            },
            {
                numero: 3, semanas: "Semanas 19–27", enfoque: "Capas de pulido y jugabilidad avanzada: animación, sonido, un enemigo simple con inteligencia artificial básica y el manejo de los estados del juego (menú, pausa, victoria, derrota).",
                unidades: [
                    {
                        titulo: "Animación y sonido en Unity", dominio: "Unidad 7 del curso",
                        apartados: ["El componente Animator y los Animation Clips", "Transiciones entre animaciones según el estado del personaje", "AudioSource y AudioClip: sonidos de efecto y música de fondo", "Disparar sonido y animación desde un script de C#"],
                        compEsp: ["Configura un Animator con al menos dos estados de animación conectados.", "Dispara sonidos de efecto desde un script en respuesta a una acción del jugador.", "Integra animación y sonido para reforzar la sensación de juego (game feel)."],
                        criterios: ["Configura correctamente una transición entre dos animaciones de un personaje.", "Reproduce un efecto de sonido desde un script al ocurrir una acción concreta (salto, choque, recolección).", "Explica cómo la animación y el sonido cambian la percepción del jugador sobre una misma acción."],
                        indicadores: ["Su personaje cambia visiblemente de animación al moverse, saltar o chocar.", "Programa al menos dos efectos de sonido distintos disparados por eventos del juego.", "Compara en clase la misma acción con y sin sonido/animación y describe la diferencia percibida."],
                        diversidad: ["Set de clips de animación y sonido prediseñado para quienes necesiten reducir variables técnicas.", "Diagrama de transición de estados simplificado como plantilla del Animator.", "Reto de extensión: agregar una animación y sonido distintos para la derrota y la victoria."],
                        practica: ["Configurar un Animator con transición entre 'quieto' y 'moviéndose'", "Programar al menos dos efectos de sonido disparados por eventos del script del jugador"],
                        adicionales: ["Análisis en clase de un videojuego conocido: identificar sonidos y animaciones clave", "Ejercicio de 'antes y después' comparando el mismo prototipo con y sin pulido audiovisual"],
                        proyecto: { titulo: "Personaje con vida propia", desc: "Personaje del juego con al menos dos animaciones conectadas por transición y dos efectos de sonido programados desde script, disparados por acciones del jugador." }
                    },
                    {
                        titulo: "Inteligencia artificial básica y estados del juego", dominio: "Unidad 8 del curso",
                        apartados: ["Patrullaje simple de un enemigo entre puntos (waypoints)", "Detección del jugador dentro de un rango y reacción del enemigo", "Máquina de estados simple para el juego: jugando, pausado, victoria, derrota", "Pantallas de menú, pausa y fin de juego conectadas al Game Manager"],
                        compEsp: ["Programa el comportamiento básico de un enemigo con patrullaje y detección del jugador.", "Diseña una máquina de estados simple que controle las fases del juego.", "Conecta las pantallas de menú, pausa y fin de juego al estado general del juego."],
                        criterios: ["Programa un enemigo que se mueve entre al menos dos puntos de forma automática.", "Programa la reacción del enemigo al detectar al jugador dentro de un rango definido.", "Implementa al menos tres estados del juego (jugando, pausa, fin) que cambian la escena o la UI visible."],
                        indicadores: ["Su enemigo patrulla y reacciona de forma visible al acercarse el jugador.", "Explica con sus palabras qué es una máquina de estados usando el ejemplo de su propio juego.", "El juego muestra una pantalla distinta al pausar y al terminar (victoria o derrota)."],
                        diversidad: ["Script de patrullaje base con waypoints ya definidos como punto de partida.", "Diagrama visual de la máquina de estados del juego para completar con sus propios estados.", "Reto de extensión: agregar un segundo tipo de enemigo con comportamiento distinto."],
                        practica: ["Programar un enemigo que patrulle entre dos puntos y detecte al jugador", "Implementar pantallas de pausa y fin de juego conectadas al Game Manager"],
                        adicionales: ["Ejercicio de mesa: dibujar la máquina de estados del juego antes de programarla", "Prueba cruzada: un compañero intenta 'romper' el juego pasando de un estado a otro rápidamente, y se documentan los errores encontrados"],
                        proyecto: { titulo: "Mi juego con enemigo y estados", desc: "Nivel jugable con un enemigo que patrulla y reacciona al jugador, y al menos tres estados de juego (jugando, pausa, fin) reflejados en pantallas o mensajes distintos." }
                    }
                ]
            },
            {
                numero: 4, semanas: "Semanas 28–35", enfoque: "Producción, pruebas, publicación y presentación del videojuego final que integra todo el trabajo del año: mundo, movimiento, niveles, UI, sonido, animación y enemigo.",
                unidades: [
                    {
                        titulo: "Producción, pruebas y pulido del videojuego final", dominio: "Unidad 9 del curso · proyecto integrador",
                        apartados: ["Integración de todos los sistemas trabajados en un único proyecto", "Pruebas de juego (playtesting) y registro de errores (bugs)", "Depuración (debugging) de errores comunes en Unity y C#", "Pulido de la experiencia de juego (game feel): ritmo, dificultad y claridad"],
                        compEsp: ["Integra en un solo proyecto los sistemas de mundo, movimiento, UI, sonido, animación e IA trabajados en el año.", "Aplica un proceso de prueba y depuración sistemático a su propio proyecto.", "Ajusta la dificultad y el ritmo del juego a partir de la retroalimentación recibida."],
                        criterios: ["Integra sin errores graves los sistemas de las unidades anteriores en un único proyecto jugable.", "Registra por escrito al menos tres errores detectados durante el playtesting y cómo los corrigió.", "Modifica al menos un aspecto de dificultad o ritmo a partir de la prueba de un compañero."],
                        indicadores: ["Presenta una versión jugable de principio a fin de su proyecto sin errores que impidan completarlo.", "Lleva una bitácora breve de los errores encontrados y las soluciones aplicadas.", "Explica con sus palabras un cambio de diseño que hizo a partir de una prueba externa."],
                        diversidad: ["Checklist de integración paso a paso para quienes necesiten guía para ordenar el trabajo final.", "Sesión de tutoría entre pares para depurar en parejas los errores más frecuentes.", "Reto de extensión: agregar un segundo nivel o una mecánica adicional propia al proyecto final."],
                        practica: ["Integrar los sistemas de movimiento, UI, sonido y enemigo en un único proyecto jugable", "Realizar una sesión de playtesting cruzado y registrar los errores y ajustes resultantes"],
                        adicionales: ["Bitácora escrita de depuración (bugs encontrados / solución aplicada)", "Rúbrica de autoevaluación del propio proyecto antes de la entrega final"],
                        proyecto: { titulo: "Versión jugable integrada", desc: "Proyecto de Unity que integra en un solo juego el mundo, el movimiento, al menos un nivel, la UI de puntaje, sonido/animación y el enemigo, probado y depurado con una sesión de playtesting." }
                    },
                    {
                        titulo: "Publicación y presentación del videojuego", dominio: "Unidad 10 del curso · cierre del proyecto integrador",
                        apartados: ["Compilación (build) del proyecto para Windows o WebGL", "Documentación básica del proyecto: nombre, objetivo y controles del juego", "Preparación de una presentación o demo en vivo del videojuego", "Retroalimentación y evaluación entre compañeros"],
                        compEsp: ["Genera una compilación (build) jugable de su proyecto de Unity.", "Documenta de forma clara el objetivo y los controles de su videojuego.", "Presenta y defiende su proyecto final ante el curso."],
                        criterios: ["Genera un build funcional del juego que corre fuera del editor de Unity.", "Redacta un documento breve con el objetivo, la historia (si aplica) y los controles del juego.", "Presenta su juego ante el curso explicando decisiones de diseño y programación tomadas."],
                        indicadores: ["Entrega un build de su juego que un compañero puede abrir y jugar sin ayuda.", "Su documento de juego permite a otra persona entender cómo jugar sin explicación oral previa.", "Responde con seguridad al menos dos preguntas del curso sobre su proceso de desarrollo."],
                        diversidad: ["Plantilla de una página para el documento de juego (nombre, objetivo, controles, créditos).", "Guía de pasos para generar el build, con capturas de pantalla del proceso.", "Opción de presentar en video grabado para quienes prefieran no exponer en vivo."],
                        practica: ["Generar el build final del videojuego y verificar que corra correctamente", "Redactar el documento de juego (nombre, objetivo, controles) que acompaña la entrega"],
                        adicionales: ["Ensayo previo de la presentación en parejas con retroalimentación entre compañeros", "Formulario breve de evaluación entre pares tras cada presentación"],
                        proyecto: { titulo: "Mi videojuego terminado", desc: "Build jugable del videojuego final, acompañado de un documento breve de juego y una presentación en vivo (o en video) del proceso y las decisiones de diseño y programación." }
                    }
                ]
            }
        ]
    }
];

/* =========================================================================
   RENDER
   ========================================================================= */
function esc(s) { return s; }

function toRoman(n) {
    const vals = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    let out = "";
    vals.forEach(([v, s]) => { while (n >= v) { out += s; n -= v; } });
    return out;
}

function renderTile(c) {
    const lvlClass = c.nivel === "Expert" ? "expert" : "assoc";
    return `<div class="course-tile" style="--tile-c:${c.color}" onclick="goTo('curso-${c.id}')">
    <span class="badge-lvl ${lvlClass}">${c.nivel}</span>
    <div class="grade">${c.grade} · Sec. ${c.sections}</div>
    <h3>${c.app} ${c.nivel}</h3>
    <div class="exam">Examen ${c.exam} · ${c.horas} h de instrucción</div>
    <p style="font-size:12.5px;color:var(--ink-soft);margin:0">Ejemplos: ${c.ejemplos}</p>
  </div>`;
}


/* =========================================================================
   EVIDENCIAS ADICIONALES EXTRAÍDAS DE LA GUÍA MAESTRA MOS
   Se incorporan como prácticas/proyectos de certificación sin eliminar
   ningún contenido original del plan.
   ========================================================================= */
const CERT_EVIDENCIAS = {
    "Manage Documents": [
        "Comprobar accesibilidad y corregir advertencias del documento (por ejemplo, imágenes sin texto alternativo).",
        "Establecer interlineado múltiple de 1.4 para el documento o sección indicada.",
        "Insertar un símbolo Unicode específico mediante Insertar > Símbolo > Más símbolos.",
        "Aplicar efecto de imagen Bisel > Redondo y ajustar el texto de la imagen a Cuadrado."
    ],
    "Insert and Format Text, Paragraphs, and Sections": [
        "Aplicar interlineado personalizado a 1.4 líneas en el texto solicitado.",
        "Insertar una imagen en un párrafo vacío y aplicar el ajuste de texto indicado.",
        "Insertar una forma en un espacio determinado y modificar el formato solicitado.",
        "Aplicar un salto de sección Continua y dividir párrafos seleccionados en columnas."
    ],
    "Manage Tables and Lists": [
        "Continuar una numeración y establecer el valor inicial de una lista numerada.",
        "Configurar espaciado entre celdas de una tabla a 0.05 cm.",
        "Combinar celdas estructurales de una tabla.",
        "Configurar la primera fila para que se repita en cada página de impresión."
    ],
    "Create and Manage References": [
        "Convertir todas las notas al final en notas al pie.",
        "Restablecer una tabla de contenido para mostrar solo el número de niveles solicitado.",
        "Insertar y actualizar una tabla de contenido después de modificar los encabezados.",
        "Insertar una tabla de ilustraciones en el lugar indicado."
    ],
    "Insert and Format Graphic Elements": [
        "Agregar texto alternativo a imágenes y elementos visuales.",
        "Aplicar efecto Bisel > Redondo a una imagen.",
        "Cambiar el ajuste de texto de una imagen a Cuadrado, Estrecho u otra variante solicitada.",
        "Modificar la visualización o estilo de un gráfico SmartArt."
    ],
    "Manage Document Collaboration": [
        "Aceptar todas las inserciones y eliminaciones y rechazar los cambios restantes.",
        "Resolver un comentario o hilo de revisión.",
        "Comparar el resultado antes y después de aceptar/rechazar cambios.",
        "Preparar el documento final para colaboración sin dejar revisiones pendientes."
    ],
    "Manage Presentations": [
        "Crear una presentación personalizada seleccionando únicamente las diapositivas requeridas.",
        "Inspeccionar la presentación y eliminar propiedades ocultas e información personal.",
        "Configurar la impresión de diapositivas, páginas de notas y número de copias.",
        "Revisar la presentación completa antes de compartirla."
    ],
    "Manage Slides": [
        "Seleccionar el diseño de diapositiva exacto solicitado (Dos objetos, Comparación, Título y objetos).",
        "Modificar la estructura de marcadores mediante el Patrón de diapositivas.",
        "Insertar o reorganizar diapositivas manteniendo la estructura de secciones.",
        "Preparar una presentación con layouts coherentes y reutilizables."
    ],
    "Insert and Format Text, Shapes, and Images": [
        "Utilizar las herramientas de Dibujar (Pluma, Lápiz o Resaltador) con grosor y color indicados.",
        "Agregar descripción de texto alternativo a una imagen, gráfico o forma.",
        "Insertar una forma y modificar su posición, tamaño o formato.",
        "Reordenar objetos superpuestos mediante Traer al frente, Traer adelante o Enviar al fondo."
    ],
    "Insert Tables, Charts, SmartArt, 3D Models, and Media": [
        "Insertar filas en una tabla y aplicar el estilo de tabla solicitado.",
        "Insertar y orientar un Modelo 3D desde las vistas Izquierda, Arriba o Frontal.",
        "Configurar audio y video con fundido, inicio y secuencia de clics.",
        "Convertir una lista con viñetas a SmartArt y cambiar el tipo de gráfico solicitado."
    ],
    "Apply Transitions and Animations": [
        "Aplicar una transición con variante de efecto y dirección específica.",
        "Definir una duración exacta (por ejemplo, 3.00 s) y aplicar la transición a todas las diapositivas.",
        "Reordenar una secuencia de animaciones y configurar efectos/temporización.",
        "Aplicar animaciones avanzadas como Rótula o Salto y giro con un propósito narrativo."
    ],
    "Manage Worksheets and Workbooks": [
        "Combinar y centrar un rango estructural y aplicar el formato solicitado.",
        "Aplicar formatos numéricos de Moneda, Contabilidad y Porcentaje con decimales exactos.",
        "Convertir un rango en Tabla estructurada y configurar la fila de totales.",
        "Ordenar datos y configurar títulos de impresión para repetir filas de encabezado."
    ],
    "Manage Data Cells and Ranges": [
        "Usar Pegado especial y Autorrelleno para reproducir datos y fórmulas.",
        "Aplicar alineación, orientación, ajuste de texto y formatos numéricos según el caso.",
        "Definir y utilizar rangos con nombre.",
        "Aplicar formato condicional con reglas y barras de datos."
    ],
    "Manage Tables and Table Data": [
        "Ordenar una tabla mediante criterios personalizados.",
        "Aplicar filtros de datos por categorías y condiciones lógicas.",
        "Configurar filas de encabezado para repetirse en la impresión.",
        "Agregar y configurar la fila de totales de una tabla estructurada."
    ],
    "Perform Operations by using Formulas and Functions": [
        "Usar SUMA, PROMEDIO, MIN, MAX y CONTAR sobre rangos de datos.",
        "Construir fórmulas con la función lógica SI para clasificar resultados.",
        "Arrastrar fórmulas con el controlador de relleno conservando referencias correctas.",
        "Combinar operaciones y funciones para automatizar un caso práctico."
    ],
    "Manage Charts": [
        "Insertar y configurar minigráficos de Línea o Columna.",
        "Aplicar formato condicional con Barras de datos y reglas de resaltado.",
        "Crear o modificar gráficos de Columnas agrupadas y Circular 2D.",
        "Seleccionar el estilo de gráfico indicado por una instrucción de examen."
    ],
    "Manage Workbook Options and Settings": [
        "Inspeccionar el libro y eliminar metadatos o información personal mediante el Inspector de documento.",
        "Modificar propiedades avanzadas del libro: Título, Asunto, Etiquetas u otros metadatos.",
        "Ocultar y volver a mostrar columnas estructuralmente.",
        "Exportar una hoja individual a CSV y comprobar la compatibilidad del archivo."
    ],
    "Manage and Format Data": [
        "Usar Relleno rápido (Flash Fill) para extraer o combinar patrones de texto.",
        "Configurar validación de datos para restringir entradas inválidas.",
        "Quitar duplicados y limpiar una base de datos antes del análisis.",
        "Crear formato condicional basado en una fórmula personalizada."
    ],
    "Create Advanced Formulas and Macros": [
        "Construir una búsqueda con BUSCARV/VLOOKUP usando coincidencia exacta y referencias absolutas.",
        "Aplicar SUMAR.SI.CONJUNTO o PROMEDIO.SI.CONJUNTO con múltiples criterios.",
        "Usar PMT/PAGO o funciones equivalentes para una tabla de amortización.",
        "Grabar, nombrar y ejecutar una macro que automatice una tarea repetitiva."
    ],
    "Manage Advanced Charts and Tables": [
        "Crear y modificar gráficos avanzados, incluyendo estilos predefinidos solicitados.",
        "Construir y configurar tablas dinámicas y gráficos dinámicos.",
        "Usar segmentaciones, agrupación y campos de valor para analizar datos.",
        "Aplicar un estilo de gráfico específico indicado por una instrucción de examen."
    ],
    "Manage Document Options and Settings": [
        "Aplicar un tema o combinación de estilos específica al documento.",
        "Proteger el documento mediante restricciones de edición o marcarlo como final.",
        "Comparar y combinar versiones de un documento para colaboración.",
        "Configurar opciones de idioma y elementos de la plantilla Normal."
    ],
    "Use Advanced Editing and Formatting Features": [
        "Usar Buscar y reemplazar con comodines, caracteres especiales o formatos.",
        "Crear, modificar y copiar estilos de párrafo, carácter y tabla entre documentos.",
        "Configurar opciones de paginación, guiones y numeración de líneas.",
        "Reutilizar un sistema de estilos personalizado en un segundo documento."
    ],
    "Create Custom Document Elements": [
        "Marcar y actualizar entradas de índice.",
        "Insertar una Tabla de ilustraciones con la etiqueta solicitada.",
        "Insertar campos dinámicos como FileName, Author, Date, Subject o NumPages.",
        "Crear conjuntos personalizados de fuentes y colores y guardarlos con un nombre."
    ],
    "Use Advanced Word Features": [
        "Modificar una macro existente en VBA cambiando una propiedad como la fuente.",
        "Copiar módulos de macros entre documentos o plantillas mediante el Organizador.",
        "Ejecutar una combinación de correspondencia usando una lista existente de Excel/Access/texto.",
        "Crear manualmente una lista de destinatarios y generar cartas, etiquetas o sobres."
    ]
};

function renderSecuenciaUnidad(u, herramienta) {
    const tema = u.titulo;
    const intencion = (u.compEsp && u.compEsp[0]) || (u.indicadores && u.indicadores[0]) || "Desarrollar la competencia específica de la unidad.";
    const desarrolloItems = (u.apartados || []).slice(0, 3);
    const desarrolloTxt = desarrolloItems.length ? desarrolloItems.map(a => `<div>• ${a}</div>`).join("") : `<div>• ${tema}</div>`;
    const practicaLista = u.jasper || u.practica || [];
    const jasperFirst = practicaLista[0] || "práctica guiada de la unidad";
    const adicionalFirst = (u.adicionales || [])[0] || "ejercicio adicional de refuerzo";
    const proyectoTitulo = u.proyecto ? u.proyecto.titulo : "proyecto de la unidad";
    const herramientaTxt = herramienta || "la herramienta de la unidad";
    return `
  <div class="secuencia">
    <div class="sec-head"><b>Secuencia didáctica sugerida</b> — sesión de apertura de ${u.__unitLabel || "la unidad"} · ${tema}. Repítela/adáptala para las siguientes sesiones cambiando el subtema del Desarrollo.</div>
    <div class="sec-meta">
      <div><b>Intención pedagógica</b>${intencion}</div>
      <div><b>Estrategia de enseñanza</b>Modelado guiado + práctica dirigida en ${herramientaTxt}</div>
      <div><b>Fecha</b>____ / ____ / ______</div>
      <div><b>Curso / sección</b>____________________</div>
    </div>
    <table class="sec-table">
      <thead><tr><th>Fase</th><th>Actividades de aprendizaje</th><th>Evidencias de aprendizaje</th><th>Técnicas e instrumentos</th><th>Metacognición</th><th>Recursos</th></tr></thead>
      <tbody>
        <tr>
          <td class="fase" rowspan="3">Elaboración de preguntas y cuestionamiento al objeto de estudio</td>
          <td><b>Inicio (10 min):</b> saludo, asistencia, frase de motivación, socialización de la clase anterior, presentación de la intención del día: "${tema}".</td>
          <td class="side" rowspan="3"><ul><li>Trabajo en el laboratorio</li><li>Cuaderno / guía de la unidad</li><li>Proyecto: ${proyectoTitulo}</li></ul></td>
          <td class="side" rowspan="3"><ul><li>Observación directa</li><li>Lista de cotejo</li><li>Rúbrica de proyecto</li></ul></td>
          <td class="side" rowspan="3"><ul><li>¿Qué aprendiste hoy sobre ${tema}?</li><li>¿Cómo lo aprendiste?</li><li>¿Para qué te sirve en tu certificación?</li></ul></td>
          <td class="side" rowspan="3"><ul><li>Computadoras del laboratorio</li><li>${herramientaTxt}</li><li>Moodle del curso</li><li>Proyector / pizarra</li></ul></td>
        </tr>
        <tr><td><b>Desarrollo (30 min):</b>${desarrolloTxt}Práctica dirigida: ${jasperFirst}.</td></tr>
        <tr><td><b>Cierre (10 min):</b> socializar lo trabajado y comprobar el indicador de logro. Tarea: ${adicionalFirst}.</td></tr>
      </tbody>
    </table>
  </div>`;
}

function unitTable(u) {
    const fila = (label, items) => `<tr><td class="label">${label}</td><td class="val"><ul>${items.map(i => `<li>${i}</li>`).join("")}</ul></td></tr>`;
    const ev = u.__evidencias && u.__evidencias.length ? fila("Evidencias adicionales de certificación", u.__evidencias) : "";
    return `
  <div class="unit">
    <div class="unit-head"><h4>${u.__unitLabel ? u.__unitLabel + " · " : ""}${u.titulo}</h4><span class="dom">Objective Domain: ${u.dominio}</span></div>
    <table class="unit-table">
      ${fila("Competencias fundamentales", u.compFundOverride || u.__compFund)}
      ${fila("Apartados y contenidos", u.apartados)}
      ${fila("Competencias específicas", u.compEsp)}
      ${fila("Criterios de evaluación", u.criterios)}
      ${fila("Indicadores de logros", u.indicadores)}
      ${fila("Propuesta para la atención de la diversidad", u.diversidad)}
      ${ev}
    </table>
    <div class="prac-wrap">
      <div class="prac-col">
        <h5><span class="dot"></span>Jasperactive</h5>
        <ul>${u.jasper.map(j => `<li>${j}</li>`).join("")}</ul>
      </div>
      <div class="prac-col">
        <h5><span class="dot"></span>Prácticas adicionales</h5>
        <ul>${u.adicionales.map(a => `<li>${a}</li>`).join("")}</ul>
      </div>
      <div class="prac-col">
        <h5><span class="dot"></span>Proyecto de la unidad</h5>
        <div class="proj-title">${u.proyecto.titulo}</div>
        <div style="font-size:13px;color:var(--ink-soft)">${u.proyecto.desc}</div>
      </div>
    </div>
    ${renderSecuenciaUnidad(u, u.__tool)}
  </div>`;
}

function renderCurso(c) {
    const lvlClass = c.nivel === "Expert" ? "expert" : "assoc";
    let periodTabs = c.periodos.map(p => `<button class="tabbtn p-tab" data-course="${c.id}" data-p="${p.numero}">Período ${p.numero}</button>`).join("");
    let unitCounter = 0;
    let periodPanels = c.periodos.map(p => {
        p.unidades.forEach(u => {
            u.__compFund = c.compFund;
            u.__evidencias = CERT_EVIDENCIAS[u.dominio] || [];
            u.__tool = "Microsoft " + c.app;
            unitCounter++;
            u.__unitLabel = "Unidad " + toRoman(unitCounter);
        });
        let gmx = "";
        if (p.numero === 4) {
            gmx = `
      <div class="gmx">
        <h3>Enfoque especial del período 4 — simulacro GMetrix rumbo al examen ${c.exam}</h3>
        <p>Tras cerrar el último dominio de contenido de la ruta ${c.app} ${c.nivel}, las semanas restantes del período se dedican a simulacro cronometrado en GMetrix con el formato del examen ${c.exam}.</p>
        <div class="gmx-grid">
          <div class="gmx-card"><b>Diagnóstico</b><span>Primer simulacro GMetrix sin presión de tiempo, para medir el punto de partida real del grupo.</span></div>
          <div class="gmx-card"><b>Simulacro por dominio</b><span>Un examen corto de GMetrix por cada Objective Domain trabajado en el año en este curso.</span></div>
          <div class="gmx-card"><b>Simulacro completo</b><span>Examen GMetrix de duración y condiciones equivalentes al examen real ${c.exam} de Certiport.</span></div>
          <div class="gmx-card"><b>Refuerzo dirigido</b><span>Plan individual de repaso según el dominio con menor puntaje en el reporte GMetrix.</span></div>
        </div>
      </div>`;
        }
        return `<div class="p-panel" data-course="${c.id}" data-p="${p.numero}" style="display:${p.numero === 1 ? 'block' : 'none'}">
      <div class="period-intro">
        <div class="period-num">${p.numero}</div>
        <div class="txt"><h3>Período ${p.numero}</h3><div class="weeks">${p.semanas}</div><p style="margin:.3em 0 0;font-size:13.6px;color:var(--ink-soft)">${p.enfoque}</p></div>
      </div>
      ${p.unidades.map(unitTable).join("")}
      ${gmx}
      <div class="block">
        <h3>Evaluación del período ${p.numero}</h3>
        <div class="rubric">
          <div class="rub-item"><b>30%</b><span>Actitudes, desempeño y asistencia</span></div>
          <div class="rub-item"><b>50%</b><span>Prácticas de laboratorio (Jasperactive + adicionales + GMetrix cuando corresponda)</span></div>
          <div class="rub-item"><b>20%</b><span>Proyecto de la(s) unidad(es) del período</span></div>
        </div>
      </div>
    </div>`;
    }).join("");

    return `
  <div class="page-head">
    <div class="eyebrow">${c.grade} · Secciones ${c.sections}</div>
    <h2>Ruta de certificación ${c.app} ${c.nivel}</h2>
  </div>
  <div class="course-head ${lvlClass === 'expert' ? 'expert' : ''}" style="--accent:${c.color};--accent-dk:${c.colorDk};--accent-lt:${c.colorLt}; background:${c.colorLt}">
    <div class="seal" style="background:${c.color}">${c.seal}</div>
    <div class="info">
      <div class="exam-code">Microsoft Office Specialist · Examen ${c.exam}</div>
      <h2 style="color:${c.colorDk}">${c.app} (Microsoft 365 Apps) — ${c.nivel}</h2>
      <div class="meta"><span><b>${c.horas}h</b> de instrucción sugerida</span><span>Ejemplos de entregable experto: <b>${c.ejemplos}</b></span></div>
    </div>
    <span class="badge-lvl ${lvlClass}" style="position:static">${c.nivel}</span>
  </div>
  <div class="dl-bar no-print">
    <button class="dl-btn" onclick="printCourse('sec-curso-${c.id}','${c.app} ${c.nivel} · ${c.grade} — Prof. Eddy Díaz García')">🖨️ Imprimir / Guardar como PDF</button>
    <button class="dl-btn dl-word" onclick="downloadWordCourse('sec-curso-${c.id}','${c.grade.replace(/\s+/g, '_')}_${c.app}_${c.nivel}')">⬇️ Descargar en Word</button>
    <span class="dl-hint">Incluye los 4 períodos completos del curso, listo para entregar en físico.</span>
  </div>
  <div class="tabbar" id="tabbar-${c.id}">${periodTabs}</div>
  ${periodPanels}
  `;
}

/* =========================================================================
   RENDER · OPTATIVAS DE MATEMÁTICA Y TECNOLOGÍA
   ========================================================================= */
function renderTileOpt(o) {
    return `<div class="course-tile" style="--tile-c:${o.color}" onclick="goTo('curso-${o.id}')">
    <span class="badge-lvl" style="background:${o.colorLt};color:${o.colorDk};border:1px solid ${o.color}">Optativa</span>
    <div class="grade">${o.grade} · Sec. ${o.sections}</div>
    <h3>${o.materia}</h3>
    <div class="exam">Herramienta: ${o.herramienta} · ${o.horas} h de instrucción</div>
    <p style="font-size:12.5px;color:var(--ink-soft);margin:0">Ejemplos: ${o.ejemplos}</p>
  </div>`;
}

function unitTableOpt(u) {
    const fila = (label, items) => `<tr><td class="label">${label}</td><td class="val"><ul>${items.map(i => `<li>${i}</li>`).join("")}</ul></td></tr>`;
    return `
  <div class="unit">
    <div class="unit-head"><h4>${u.__unitLabel ? u.__unitLabel + " · " : ""}${u.titulo}</h4><span class="dom">${u.dominio}</span></div>
    <table class="unit-table">
      ${fila("Competencias fundamentales", u.__compFund)}
      ${fila("Apartados y contenidos", u.apartados)}
      ${fila("Competencias específicas", u.compEsp)}
      ${fila("Criterios de evaluación", u.criterios)}
      ${fila("Indicadores de logros", u.indicadores)}
      ${fila("Propuesta para la atención de la diversidad", u.diversidad)}
    </table>
    <div class="prac-wrap">
      <div class="prac-col">
        <h5><span class="dot"></span>Práctica guiada — ${u.__tool}</h5>
        <ul>${u.practica.map(j => `<li>${j}</li>`).join("")}</ul>
      </div>
      <div class="prac-col">
        <h5><span class="dot"></span>Prácticas adicionales</h5>
        <ul>${u.adicionales.map(a => `<li>${a}</li>`).join("")}</ul>
      </div>
      <div class="prac-col">
        <h5><span class="dot"></span>Proyecto de la unidad</h5>
        <div class="proj-title">${u.proyecto.titulo}</div>
        <div style="font-size:13px;color:var(--ink-soft)">${u.proyecto.desc}</div>
      </div>
    </div>
    ${renderSecuenciaUnidad(u, u.__tool)}
  </div>`;
}

function renderCursoOpt(o) {
    let periodTabs = o.periodos.map(p => `<button class="tabbtn p-tab" data-course="${o.id}" data-p="${p.numero}">Período ${p.numero}</button>`).join("");
    let unitCounter = 0;
    let periodPanels = o.periodos.map(p => {
        p.unidades.forEach(u => {
            u.__compFund = o.compFund;
            u.__tool = o.herramienta;
            unitCounter++;
            u.__unitLabel = "Unidad " + toRoman(unitCounter);
        });
        let cierreBlock = "";
        if (p.numero === 4) {
            cierreBlock = `
      <div class="gmx">
        <h3>${o.cierre.titulo}</h3>
        <p>${o.cierre.texto}</p>
        <div class="gmx-grid">
          ${o.cierre.tarjetas.map(t => `<div class="gmx-card"><b>${t.b}</b><span>${t.span}</span></div>`).join("")}
        </div>
      </div>`;
        }
        return `<div class="p-panel" data-course="${o.id}" data-p="${p.numero}" style="display:${p.numero === 1 ? 'block' : 'none'}">
      <div class="period-intro">
        <div class="period-num">${p.numero}</div>
        <div class="txt"><h3>Período ${p.numero}</h3><div class="weeks">${p.semanas}</div><p style="margin:.3em 0 0;font-size:13.6px;color:var(--ink-soft)">${p.enfoque}</p></div>
      </div>
      ${p.unidades.map(unitTableOpt).join("")}
      ${cierreBlock}
      <div class="block">
        <h3>Evaluación del período ${p.numero}</h3>
        <div class="rubric">
          <div class="rub-item"><b>30%</b><span>Actitudes, desempeño y asistencia</span></div>
          <div class="rub-item"><b>50%</b><span>Prácticas de laboratorio (guiadas con ${o.herramienta} + adicionales)</span></div>
          <div class="rub-item"><b>20%</b><span>Proyecto de la(s) unidad(es) del período</span></div>
        </div>
      </div>
    </div>`;
    }).join("");

    return `
  <div class="page-head">
    <div class="eyebrow">${o.grade} · Secciones ${o.sections} · Optativa en Matemática y Tecnología</div>
    <h2>${o.materia}</h2>
  </div>
  <div class="course-head" style="--accent:${o.color};--accent-dk:${o.colorDk};--accent-lt:${o.colorLt}; background:${o.colorLt}">
    <div class="seal" style="background:${o.color}">${o.seal}</div>
    <div class="info">
      <div class="exam-code">Salida optativa en Matemática y Tecnología · Herramienta: ${o.herramienta}</div>
      <h2 style="color:${o.colorDk}">${o.materia} — con ${o.herramienta}</h2>
      <div class="meta"><span><b>${o.horas}h</b> de instrucción sugerida</span><span>Ejemplos de entregable: <b>${o.ejemplos}</b></span></div>
    </div>
    <span class="badge-lvl" style="position:static;background:${o.colorDk};color:#fff">Optativa</span>
  </div>
  <div class="dl-bar no-print">
    <button class="dl-btn" onclick="printCourse('sec-curso-${o.id}','${o.materia} · ${o.grade} — Prof. Eddy Díaz García')">🖨️ Imprimir / Guardar como PDF</button>
    <button class="dl-btn dl-word" onclick="downloadWordCourse('sec-curso-${o.id}','${o.grade.replace(/\s+/g, '_')}_${o.materia.replace(/\s+/g, '_')}')">⬇️ Descargar en Word</button>
    <span class="dl-hint">Incluye los 4 períodos completos del curso, listo para entregar en físico.</span>
  </div>
  <div class="tabbar" id="tabbar-${o.id}">${periodTabs}</div>
  ${periodPanels}
  `;
}

/* =========================================================================
   RENDER · 6to · FUNDAMENTOS DE ANÁLISIS DE DATOS (Cisco NetAcad)
   Reutiliza unitTableOpt (misma tabla de unidad, misma secuencia didáctica).
   ========================================================================= */
function renderTileCert(o) {
    return `<div class="course-tile" style="--tile-c:${o.color}" onclick="goTo('curso-${o.id}')">
    <span class="badge-lvl" style="background:${o.colorLt};color:${o.colorDk};border:1px solid ${o.color}">NetAcad</span>
    <div class="grade">${o.grade} · Sec. ${o.sections}</div>
    <h3>${o.materia}</h3>
    <div class="exam">Herramienta: ${o.herramienta} · ${o.horas} h de instrucción</div>
    <p style="font-size:12.5px;color:var(--ink-soft);margin:0">Ejemplos: ${o.ejemplos}</p>
  </div>`;
}

function renderCursoCert(o) {
    let periodTabs = o.periodos.map(p => `<button class="tabbtn p-tab" data-course="${o.id}" data-p="${p.numero}">Período ${p.numero}</button>`).join("");
    let unitCounter = 0;
    let periodPanels = o.periodos.map(p => {
        p.unidades.forEach(u => {
            u.__compFund = o.compFund;
            u.__tool = o.herramienta;
            unitCounter++;
            u.__unitLabel = "Unidad " + toRoman(unitCounter);
        });
        let cierreBlock = "";
        if (p.numero === 4) {
            cierreBlock = `
      <div class="gmx">
        <h3>${o.cierre.titulo}</h3>
        <p>${o.cierre.texto}</p>
        <div class="gmx-grid">
          ${o.cierre.tarjetas.map(t => `<div class="gmx-card"><b>${t.b}</b><span>${t.span}</span></div>`).join("")}
        </div>
      </div>`;
        }
        return `<div class="p-panel" data-course="${o.id}" data-p="${p.numero}" style="display:${p.numero === 1 ? 'block' : 'none'}">
      <div class="period-intro">
        <div class="period-num">${p.numero}</div>
        <div class="txt"><h3>Período ${p.numero}</h3><div class="weeks">${p.semanas}</div><p style="margin:.3em 0 0;font-size:13.6px;color:var(--ink-soft)">${p.enfoque}</p></div>
      </div>
      ${p.unidades.map(unitTableOpt).join("")}
      ${cierreBlock}
      <div class="block">
        <h3>Evaluación del período ${p.numero}</h3>
        <div class="rubric">
          <div class="rub-item"><b>30%</b><span>Actitudes, desempeño y asistencia</span></div>
          <div class="rub-item"><b>50%</b><span>Prácticas de laboratorio (guiadas con ${o.herramienta} + adicionales)</span></div>
          <div class="rub-item"><b>20%</b><span>Proyecto de la(s) unidad(es) del período</span></div>
        </div>
      </div>
    </div>`;
    }).join("");

    return `
  <div class="page-head">
    <div class="eyebrow">${o.grade} · Secciones ${o.sections} · Certificación profesional</div>
    <h2>${o.materia}</h2>
  </div>
  <div class="course-head" style="--accent:${o.color};--accent-dk:${o.colorDk};--accent-lt:${o.colorLt}; background:${o.colorLt}">
    <div class="seal" style="background:${o.color}">${o.seal}</div>
    <div class="info">
      <div class="exam-code">${o.certificador} · Certificado: ${o.certificado}</div>
      <h2 style="color:${o.colorDk}">${o.materia} — con ${o.herramienta}</h2>
      <div class="meta"><span><b>${o.horas}h</b> de instrucción sugerida</span><span>Ejemplos de entregable: <b>${o.ejemplos}</b></span></div>
    </div>
    <span class="badge-lvl" style="position:static;background:${o.colorDk};color:#fff">NetAcad</span>
  </div>
  <div class="dl-bar no-print">
    <button class="dl-btn" onclick="printCourse('sec-curso-${o.id}','${o.materia} · ${o.grade} — Prof. Eddy Díaz García')">🖨️ Imprimir / Guardar como PDF</button>
    <button class="dl-btn dl-word" onclick="downloadWordCourse('sec-curso-${o.id}','${o.grade.replace(/\s+/g, '_')}_${o.materia.replace(/\s+/g, '_')}')">⬇️ Descargar en Word</button>
    <span class="dl-hint">Incluye los 4 períodos completos del curso, listo para entregar en físico.</span>
  </div>
  <div class="tabbar" id="tabbar-${o.id}">${periodTabs}</div>
  ${periodPanels}
  `;
}

/* =========================================================================
   RENDER · STEAM · CREACIÓN DE VIDEOJUEGOS CON UNITY
   ========================================================================= */
function renderTileSteam(s) {
    return `<div class="course-tile" style="--tile-c:${s.color}" onclick="goTo('curso-${s.id}')">
    <span class="badge-lvl" style="background:${s.colorLt};color:${s.colorDk};border:1px solid ${s.color}">STEAM</span>
    <div class="grade">${s.grade} · Sec. ${s.sections}</div>
    <h3>${s.materia}</h3>
    <div class="exam">Herramienta: ${s.herramienta} · ${s.horas} h de instrucción</div>
    <p style="font-size:12.5px;color:var(--ink-soft);margin:0">Ejemplos: ${s.ejemplos}</p>
  </div>`;
}

function unitTableSteam(u) {
    const fila = (label, items) => `<tr><td class="label">${label}</td><td class="val"><ul>${items.map(i => `<li>${i}</li>`).join("")}</ul></td></tr>`;
    return `
  <div class="unit">
    <div class="unit-head"><h4>${u.__unitLabel ? u.__unitLabel + " · " : ""}${u.titulo}</h4><span class="dom">${u.dominio}</span></div>
    <table class="unit-table">
      ${fila("Competencias fundamentales", u.__compFund)}
      ${fila("Apartados y contenidos", u.apartados)}
      ${fila("Competencias específicas", u.compEsp)}
      ${fila("Criterios de evaluación", u.criterios)}
      ${fila("Indicadores de logros", u.indicadores)}
      ${fila("Propuesta para la atención de la diversidad", u.diversidad)}
    </table>
    <div class="prac-wrap">
      <div class="prac-col">
        <h5><span class="dot"></span>Práctica guiada — ${u.__tool}</h5>
        <ul>${u.practica.map(j => `<li>${j}</li>`).join("")}</ul>
      </div>
      <div class="prac-col">
        <h5><span class="dot"></span>Prácticas adicionales</h5>
        <ul>${u.adicionales.map(a => `<li>${a}</li>`).join("")}</ul>
      </div>
      <div class="prac-col">
        <h5><span class="dot"></span>Proyecto de la unidad</h5>
        <div class="proj-title">${u.proyecto.titulo}</div>
        <div style="font-size:13px;color:var(--ink-soft)">${u.proyecto.desc}</div>
      </div>
    </div>
    ${renderSecuenciaUnidad(u, u.__tool)}
  </div>`;
}

function renderCursoSteam(s) {
    let periodTabs = s.periodos.map(p => `<button class="tabbtn p-tab" data-course="${s.id}" data-p="${p.numero}">Período ${p.numero}</button>`).join("");
    let unitCounter = 0;
    let periodPanels = s.periodos.map(p => {
        p.unidades.forEach(u => {
            u.__compFund = s.compFund;
            u.__tool = s.herramienta;
            unitCounter++;
            u.__unitLabel = "Unidad " + toRoman(unitCounter);
        });
        let cierreBlock = "";
        if (p.numero === 4) {
            cierreBlock = `
      <div class="gmx">
        <h3>${s.cierre.titulo}</h3>
        <p>${s.cierre.texto}</p>
        <div class="gmx-grid">
          ${s.cierre.tarjetas.map(t => `<div class="gmx-card"><b>${t.b}</b><span>${t.span}</span></div>`).join("")}
        </div>
      </div>`;
        }
        return `<div class="p-panel" data-course="${s.id}" data-p="${p.numero}" style="display:${p.numero === 1 ? 'block' : 'none'}">
      <div class="period-intro">
        <div class="period-num">${p.numero}</div>
        <div class="txt"><h3>Período ${p.numero}</h3><div class="weeks">${p.semanas}</div><p style="margin:.3em 0 0;font-size:13.6px;color:var(--ink-soft)">${p.enfoque}</p></div>
      </div>
      ${p.unidades.map(unitTableSteam).join("")}
      ${cierreBlock}
      <div class="block">
        <h3>Evaluación del período ${p.numero}</h3>
        <div class="rubric">
          <div class="rub-item"><b>30%</b><span>Actitudes, desempeño y asistencia</span></div>
          <div class="rub-item"><b>50%</b><span>Prácticas de laboratorio (guiadas en ${s.herramienta} + adicionales)</span></div>
          <div class="rub-item"><b>20%</b><span>Proyecto de la(s) unidad(es) del período</span></div>
        </div>
      </div>
    </div>`;
    }).join("");

    return `
  <div class="page-head">
    <div class="eyebrow">${s.grade} · Sección ${s.sections} · Curso STEAM</div>
    <h2>${s.materia}</h2>
  </div>
  <div class="course-head" style="--accent:${s.color};--accent-dk:${s.colorDk};--accent-lt:${s.colorLt}; background:${s.colorLt}">
    <div class="seal" style="background:${s.color}">${s.seal}</div>
    <div class="info">
      <div class="exam-code">Curso STEAM · Herramienta: ${s.herramienta}</div>
      <h2 style="color:${s.colorDk}">${s.materia}</h2>
      <div class="meta"><span><b>${s.horas}h</b> de instrucción sugerida</span><span>Ejemplos de entregable: <b>${s.ejemplos}</b></span></div>
    </div>
    <span class="badge-lvl" style="position:static;background:${s.colorDk};color:#fff">STEAM</span>
  </div>
  <div class="dl-bar no-print">
    <button class="dl-btn" onclick="printCourse('sec-curso-${s.id}','${s.materia} · ${s.grade} — Prof. Eddy Díaz García')">🖨️ Imprimir / Guardar como PDF</button>
    <button class="dl-btn dl-word" onclick="downloadWordCourse('sec-curso-${s.id}','${s.grade.replace(/\s+/g, '_')}_${s.materia.replace(/\s+/g, '_')}')">⬇️ Descargar en Word</button>
    <span class="dl-hint">Incluye los 4 períodos completos del curso, listo para entregar en físico.</span>
  </div>
  <div class="tabbar" id="tabbar-${s.id}">${periodTabs}</div>
  ${periodPanels}
  `;
}

/* ---- Mount everything ---- */
document.getElementById("tileGrid").innerHTML = CURSOS.map(renderTile).join("");
CURSOS.forEach(c => {
    document.getElementById("mount-" + c.id).innerHTML = renderCurso(c);
    // set css vars scoping for this course's accent inside its own section
    document.getElementById("sec-curso-" + c.id).style.setProperty("--accent", c.color);
    document.getElementById("sec-curso-" + c.id).style.setProperty("--accent-dk", c.colorDk);
    document.getElementById("sec-curso-" + c.id).style.setProperty("--accent-lt", c.colorLt);
});

document.getElementById("tileGridCert").innerHTML = CERTIFICACIONES.map(renderTileCert).join("");
CERTIFICACIONES.forEach(o => {
    document.getElementById("mount-" + o.id).innerHTML = renderCursoCert(o);
    document.getElementById("sec-curso-" + o.id).style.setProperty("--accent", o.color);
    document.getElementById("sec-curso-" + o.id).style.setProperty("--accent-dk", o.colorDk);
    document.getElementById("sec-curso-" + o.id).style.setProperty("--accent-lt", o.colorLt);
});

document.getElementById("tileGridOpt").innerHTML = OPTATIVAS.map(renderTileOpt).join("");
OPTATIVAS.forEach(o => {
    document.getElementById("mount-" + o.id).innerHTML = renderCursoOpt(o);
    document.getElementById("sec-curso-" + o.id).style.setProperty("--accent", o.color);
    document.getElementById("sec-curso-" + o.id).style.setProperty("--accent-dk", o.colorDk);
    document.getElementById("sec-curso-" + o.id).style.setProperty("--accent-lt", o.colorLt);
});

document.getElementById("tileGridSteam").innerHTML = STEAM.map(renderTileSteam).join("");
STEAM.forEach(s => {
    document.getElementById("mount-" + s.id).innerHTML = renderCursoSteam(s);
    document.getElementById("sec-curso-" + s.id).style.setProperty("--accent", s.color);
    document.getElementById("sec-curso-" + s.id).style.setProperty("--accent-dk", s.colorDk);
    document.getElementById("sec-curso-" + s.id).style.setProperty("--accent-lt", s.colorLt);
});

/* period tab switching */
document.addEventListener("click", (e) => {
    const btn = e.target.closest(".tabbtn.p-tab");
    if (!btn) return;
    const course = btn.dataset.course, p = btn.dataset.p;
    document.querySelectorAll(`#tabbar-${course} .tabbtn`).forEach(b => b.classList.toggle("active", b === btn));
    document.querySelectorAll(`.p-panel[data-course="${course}"]`).forEach(panel => {
        panel.style.display = (panel.dataset.p === p) ? "block" : "none";
    });
});
// tabs de planificación mensual / diaria
document.addEventListener("click", (e) => {
    const btn = e.target.closest(".plan-tab");
    if (!btn) return;
    document.querySelectorAll(".plan-tab").forEach(b => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".plan-panel").forEach(p => p.classList.toggle("active", p.id === "plan-" + btn.dataset.plan));
});

// activate first tab of each course by default
CURSOS.forEach(c => {
    const first = document.querySelector(`#tabbar-${c.id} .tabbtn`);
    if (first) first.classList.add("active");
});
CERTIFICACIONES.forEach(o => {
    const first = document.querySelector(`#tabbar-${o.id} .tabbtn`);
    if (first) first.classList.add("active");
});
OPTATIVAS.forEach(o => {
    const first = document.querySelector(`#tabbar-${o.id} .tabbtn`);
    if (first) first.classList.add("active");
});
STEAM.forEach(s => {
    const first = document.querySelector(`#tabbar-${s.id} .tabbtn`);
    if (first) first.classList.add("active");
});

/* =========================================================================
   NAVIGATION (sidebar sections)
   ========================================================================= */
const labels = {
    "inicio": "panel-general", "ambientacion": "semana-de-ambientacion", "metodologia": "como-hablarles",
    "curso-1ro": "1ro/word-associate", "curso-2do": "2do/powerpoint-associate", "curso-3ro": "3ro/excel-associate",
    "curso-4to": "4to/excel-expert", "curso-5to": "5to/word-expert", "curso-6to-datos": "6to/fundamentos-analisis-de-datos",
    "curso-opt-4to": "optativas/4to-mat-financiera-excel", "curso-opt-5to": "optativas/5to-estadistica-python", "curso-opt-6to": "optativas/6to-trigonometria-python",
    "curso-steam-4to": "steam/4to-creacion-videojuegos-unity",
    "evaluacion": "evaluacion-y-rubricas", "gmetrix-general": "periodo-4/gmetrix", "planificacion": "planificacion-mensual-diaria", "recursos": "plataformas-y-recursos"
};
/* =========================================================================
   DESCARGA POR CURSO — Imprimir/PDF (vía diálogo de impresión del navegador)
   y Word (documento .doc compatible con Microsoft Word)
   ========================================================================= */
const SITE_TITLE = document.title;

function printCourse(sectionId, label) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("print-active"));
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.classList.add("print-active");
    document.body.classList.add("printing-course");
    document.title = label;
    window.print();
}
window.addEventListener("afterprint", () => {
    document.body.classList.remove("printing-course");
    document.querySelectorAll(".section").forEach(s => s.classList.remove("print-active"));
    document.title = SITE_TITLE;
});

function downloadWordCourse(sectionId, filename) {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const clone = target.cloneNode(true);
    clone.querySelectorAll(".no-print").forEach(n => n.remove());
    clone.querySelectorAll(".p-panel").forEach(p => { p.style.display = "block"; });
    const styleTag = document.querySelector("style").outerHTML;
    const header = `<div style="text-align:center;margin-bottom:18px;border-bottom:2px solid #26241E;padding-bottom:10px;">
      <div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#B8860B;">CEBUCATECI &middot; Bonao, Monse&ntilde;or Nouel, RD &middot; A&ntilde;o 2026&ndash;2027</div>
      <div style="font-size:13px;font-weight:600;">Prof. Eddy D&iacute;az Garc&iacute;a</div>
    </div>`;
    const html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>${filename}</title>
    <!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->
    ${styleTag}
    <style>body{padding:24px;} .no-print{display:none !important;} .tabbar{display:none !important;} .section{display:block !important;}</style>
    </head><body>${header}${clone.innerHTML}</body></html>`;
    const blob = new Blob(["\ufeff", html], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename + ".doc";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function goTo(target) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    document.getElementById("sec-" + target).classList.add("active");
    document.querySelectorAll(".navbtn").forEach(b => b.classList.toggle("active", b.dataset.target === target));
    document.getElementById("pathLabel").textContent = "/ " + (labels[target] || target);
    document.getElementById("sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "instant" });
}
document.querySelectorAll(".navbtn").forEach(b => {
    b.addEventListener("click", () => goTo(b.dataset.target));
});
document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});
