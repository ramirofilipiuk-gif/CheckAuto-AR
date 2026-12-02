CheckAuto AR — Diagnóstico Pre-Compra y Valuación por Regresión
Aplicación web desarrollada para la materia Aproximación al Campo Laboral (Tecnicatura Universitaria en Ciencia de Datos e Inteligencia Artificial - UNM).
Objetivo del Proyecto
Asistir a compradores de vehículos usados en Argentina mediante un sistema que cruza modelo, año, kilometraje y precio publicado para:
Diagnosticar mantenimientos críticos vencidos (distribución, fluidos, neumáticos, frenos).
Alertar sobre fallas mecánicas conocidas específicas de los 10 modelos más comercializados del país.
Detectar anomalías de uso (posible adulteración de odómetro o uso intensivo tipo flota/remis).
Estimar el valor de mercado, graficar la curva de depreciación y comparar precios publicados aplicando un Modelo de Regresión Lineal Simple.
Arquitectura y Modelo de Datos
Frontend: HTML5, CSS3 (Grid/Flexbox responsivo) y JavaScript (ES6+ con HTML5 Canvas para visualización).
Base de Datos (`datos.js`): Estructura JSON normalizada con atributos técnicos (`tipoDistribucion`, `intervaloDistribucionKm`, `puntosCriticos`) y series históricas (`muestrasMercado`) listas para migrar a PostgreSQL.
Proceso de Regresión (`app.js`): Implementación nativa del método de Mínimos Cuadrados Ordinarios (OLS) que calcula la pendiente ($m$), intersección ($b$) y coeficiente de determinación ($R^2$) sobre pares `(kilometraje, precio_USD)` para proyectar la depreciación del vehículo y compararlo contra ofertas reales.
Ejecución
Abrir `index.html` en cualquier navegador web o acceder mediante GitHub Pages.
