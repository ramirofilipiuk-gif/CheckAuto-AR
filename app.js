const ANIO_ACTUAL = 2026;

// Elementos del DOM
const selectModelo = document.getElementById("modelo");
const form = document.getElementById("check-form");
const seccionResultados = document.getElementById("resultados");
const resumenAuto = document.getElementById("resumen-auto");
const alertaInconsistencia = document.getElementById("alerta-inconsistencia");
const listaCritico = document.getElementById("lista-critico");
const listaPreventivo = document.getElementById("lista-preventivo");
const listaModelo = document.getElementById("lista-modelo");

// 1. Cargar opciones de autos desde datos.js al iniciar
function inicializarSelect() {
  AUTOS_DB.forEach((auto) => {
    const option = document.createElement("option");
    option.value = auto.id;
    option.textContent = `${auto.marca} ${auto.modelo}`;
    selectModelo.appendChild(option);
  });
}

// 2. Función de Regresión Lineal Simple (Mínimos Cuadrados Ordinarios)
function calcularRegresionLineal(muestras) {
  const n = muestras.length;
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0, sumY2 = 0;

  for (const [x, y] of muestras) {
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumX2 += x * x;
    sumY2 += y * y;
  }

  const m = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const b = (sumY - m * sumX) / n;

  const numR = n * sumXY - sumX * sumY;
  const denR = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
  const r2 = Math.pow(numR / denR, 2);

  return { m, b, r2 };
}

// 3. Dibujar gráfico de dispersión y recta de regresión en Canvas
function dibujarGraficoRegresion(muestras, m, b, kmUsuario, precioEstimado, precioPublicado) {
  const canvas = document.getElementById("grafico-regresion");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const width = canvas.width;
  const height = canvas.height;
  const padLeft = 65;
  const padRight = 30;
  const padTop = 25;
  const padBottom = 45;

  ctx.clearRect(0, 0, width, height);

  // Calcular rangos dinámicos
  const allKm = muestras.map(p => p[0]).concat([kmUsuario]);
  const allPrices = muestras.map(p => p[1]).concat([precioEstimado]);
  if (!isNaN(precioPublicado) && precioPublicado > 0) allPrices.push(precioPublicado);

  const maxKm = Math.max(...allKm, 200000) * 1.05;
  const maxPrice = Math.max(...allPrices) * 1.1;
  const minPrice = 0;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toX = (km) => padLeft + (km / maxKm) * plotW;
  const toY = (price) => padTop + plotH - ((price - minPrice) / (maxPrice - minPrice)) * plotH;

  // Grilla y ejes
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.font = "11px Segoe UI, sans-serif";
  ctx.fillStyle = "#64748b";

  for (let i = 0; i <= 4; i++) {
    const valY = (maxPrice / 4) * i;
    const y = toY(valY);
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - padRight, y);
    ctx.stroke();
    ctx.fillText(`$${Math.round(valY / 1000)}k`, 12, y + 4);
  }

  for (let i = 0; i <= 4; i++) {
    const valX = (maxKm / 4) * i;
    const x = toX(valX);
    ctx.beginPath();
    ctx.moveTo(x, padTop);
    ctx.lineTo(x, height - padBottom);
    ctx.stroke();
    ctx.fillText(`${Math.round(valX / 1000)}k km`, x - 18, height - 18);
  }

  // Ejes principales
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padLeft, padTop);
  ctx.lineTo(padLeft, height - padBottom);
  ctx.lineTo(width - padRight, height - padBottom);
  ctx.stroke();

  // Recta de regresión (y = m*x + b)
  ctx.strokeStyle = "#059669";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(toX(0), toY(Math.max(0, b)));
  ctx.lineTo(toX(maxKm), toY(Math.max(0, m * maxKm + b)));
  ctx.stroke();

  // Puntos históricos de muestra
  ctx.fillStyle = "#1e3a8a";
  for (const [x, y] of muestras) {
    ctx.beginPath();
    ctx.arc(toX(x), toY(y), 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Punto estimado del vehículo consultado
  ctx.fillStyle = "#d97706";
  ctx.beginPath();
  ctx.arc(toX(kmUsuario), toY(precioEstimado), 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Punto de precio publicado (si el usuario lo ingresó)
  if (!isNaN(precioPublicado) && precioPublicado > 0) {
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.arc(toX(kmUsuario), toY(precioPublicado), 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Leyenda superior
  ctx.font = "bold 11px Segoe UI, sans-serif";
  ctx.fillStyle = "#1e3a8a";
  ctx.fillText("● Muestras mercado", padLeft + 10, 15);
  ctx.fillStyle = "#059669";
  ctx.fillText("— Recta OLS", padLeft + 135, 15);
  ctx.fillStyle = "#d97706";
  ctx.fillText("● Estimado auto", padLeft + 225, 15);
  if (!isNaN(precioPublicado) && precioPublicado > 0) {
    ctx.fillStyle = "#dc2626";
    ctx.fillText("● Precio publicado", padLeft + 335, 15);
  }
}

// 4. Función principal de evaluación
function evaluarVehiculo(e) {
  e.preventDefault();

  const modeloId = selectModelo.value;
  const anio = parseInt(document.getElementById("anio").value, 10);
  const km = parseInt(document.getElementById("km").value, 10);
  const precioPublicado = parseFloat(document.getElementById("precio-publicado").value);
  const cotizacionUsd = parseFloat(document.getElementById("cotizacion-usd").value);

  const auto = AUTOS_DB.find((item) => item.id === modeloId);
  if (!auto) return;

  const antiguedad = ANIO_ACTUAL - anio;
  const promedioKmAnual = antiguedad > 0 ? Math.round(km / antiguedad) : km;

  const criticos = [];
  const preventivos = [];

  // --- LÓGICA POR DISTRIBUCIÓN (Correa vs Cadena) ---
  if (auto.tipoDistribucion === "Correa dentada") {
    const kmDesdeUltimoCambio = km % auto.intervaloDistribucionKm;
    const kmFaltantes = auto.intervaloDistribucionKm - kmDesdeUltimoCambio;

    if (km >= auto.intervaloDistribucionKm - 10000 || antiguedad >= auto.intervaloDistribucionAnios) {
      criticos.push(
        `<strong>Kit de distribución (${auto.tipoDistribucion}) + bomba de agua:</strong> Se cambia cada ${auto.intervaloDistribucionKm.toLocaleString()} km o ${auto.intervaloDistribucionAnios} años. Si el vendedor no tiene factura reciente, cambiar inmediatamente al comprar.`
      );
    } else {
      preventivos.push(
        `<strong>Distribución (${auto.tipoDistribucion}):</strong> Próximo cambio estimado en ${kmFaltantes.toLocaleString()} km.`
      );
    }
  } else {
    if (km >= 180000) {
      criticos.push(
        `<strong>Cadena de distribución y tensores:</strong> Por el kilometraje (${km.toLocaleString()} km), hacer revisar estiramiento de cadena y ruido en frío.`
      );
    } else {
      preventivos.push(
        `<strong>Distribución a Cadena:</strong> Libre de mantenimiento periódico hasta los 180.000 - 200.000 km (solo revisar ruidos en arranque en frío).`
      );
    }
  }

  // --- LÓGICA POR KILOMETRAJE ---
  criticos.push(
    `<strong>Cambio de aceite y todos los filtros (aire, aceite, combustible y habitáculo):</strong> Obligatorio al adquirir cualquier vehículo usado para iniciar un historial propio.`
  );

  if (km >= 45000) {
    const restoCubiertas = km % 50000;
    if (restoCubiertas >= 40000 || restoCubiertas <= 5000) {
      criticos.push(
        `<strong>Neumáticos:</strong> Por kilometraje es muy probable que estén cerca del límite legal (1.6 mm). Revisar fecha de fabricación (DOT) en el talón.`
      );
    } else {
      preventivos.push(
        `<strong>Rotación, alineación y balanceo:</strong> Realizar cada 10.000 km para emparejar desgaste de cubiertas.`
      );
    }
  }

  if (km >= 40000) {
    preventivos.push(
      `<strong>Sistema de frenos:</strong> Revisar espesor de pastillas delanteras y estado de discos (se cambian aprox. cada 40.000 - 60.000 km).`
    );
  }

  if (km >= 75000) {
    criticos.push(
      `<strong>Amortiguadores y tren delantero:</strong> Con ${km.toLocaleString()} km suelen presentar desgaste en bujes, rótulas y pérdida de eficacia en amortiguadores.`
    );
  }

  if (km >= 30000) {
    preventivos.push(
      `<strong>Bujías y encendido:</strong> Verificar estado de bujías (cambio estándar cada 30.000 a 40.000 km en nafteros, o 80.000 km si son de iridio).`
    );
  }

  if (km >= 100000) {
    preventivos.push(
      `<strong>Kit de embrague:</strong> Probar altura del pedal y que no patine en cambios altos; a partir de los 100.000 km entra en etapa de desgaste.`
    );
  }

  // --- LÓGICA POR ANTIGÜEDAD (AÑOS) ---
  if (antiguedad >= 3) {
    preventivos.push(
      `<strong>Batería (12V):</strong> La vida útil promedio es de 3 a 4 años. Medir voltaje de arranque antes de cerrar la compra.`
    );
  }

  if (antiguedad >= 2) {
    preventivos.push(
      `<strong>Líquido de frenos y líquido refrigerante:</strong> Pierden propiedades cada 2 años independientemente del kilometraje. Recomendable purgar y renovar.`
    );
  }

  if (antiguedad >= 7) {
    criticos.push(
      `<strong>Mangueras, correa poli-V y burletes:</strong> Con ${antiguedad} años de antigüedad, revisar resequez o grietas en mangueras de radiador y correa de accesorios.`
    );
  }

  // --- DETECCIÓN DE INCONSISTENCIAS ---
  alertaInconsistencia.classList.add("hidden");
  if (antiguedad >= 6 && km < 45000) {
    alertaInconsistencia.innerHTML = `⚠️ <strong>Alerta de bajo kilometraje (${promedioKmAnual.toLocaleString()} km/año):</strong> El auto tiene ${antiguedad} años y muy pocos kilómetros. Revisá desgaste de volante, pedales y escaneá la ECU para descartar adulteración de odómetro. Si estuvo mucho tiempo parado, revisá cubiertas vencidas (duran máx. 5 años).`;
    alertaInconsistencia.classList.remove("hidden");
  } else if (antiguedad > 0 && promedioKmAnual > 30000) {
    alertaInconsistencia.innerHTML = `⚠️ <strong>Alerta de uso intensivo (${promedioKmAnual.toLocaleString()} km/año):</strong> Supera ampliamente el promedio particular en Argentina (12.000 - 15.000 km/año). Posible uso comercial, remis o ruta intensiva.`;
    alertaInconsistencia.classList.remove("hidden");
  }

  // --- RENDERIZAR RESULTADOS DE MANTENIMIENTO ---
  resumenAuto.innerHTML = `
    <div>
      <h2>${auto.marca} ${auto.modelo} (${anio})</h2>
      <p>Antigüedad: <strong>${antiguedad === 0 ? "0 km / Año actual" : antiguedad + " años"}</strong> | Recorrido: <strong>${km.toLocaleString()} km</strong> (Promedio: ${promedioKmAnual.toLocaleString()} km/año)</p>
    </div>
    <div>
      <span class="badge">Distribución: ${auto.tipoDistribucion}</span>
    </div>
  `;

  renderizarLista(listaCritico, criticos);
  renderizarLista(listaPreventivo, preventivos);
  renderizarLista(listaModelo, auto.puntosCriticos);

  // --- EJECUTAR Y RENDERIZAR REGRESIÓN LINEAL ---
  const { m, b, r2 } = calcularRegresionLineal(auto.muestrasMercado);
  const ajusteAntiguedad = antiguedad * 280;
  let precioEstimado = Math.round(m * km + b - ajusteAntiguedad);
  if (precioEstimado < 3500) precioEstimado = 3500;

  const depreciacionCada10k = Math.abs(Math.round(m * 10000));

  let textoPesos = "";
  if (!isNaN(cotizacionUsd) && cotizacionUsd > 0) {
    const estimadoArs = Math.round(precioEstimado * cotizacionUsd);
    textoPesos = ` (aprox. <strong>ARS $${estimadoArs.toLocaleString()}</strong> a cotización $${cotizacionUsd.toLocaleString()})`;
  }

  let bloqueComparacion = "";
  if (!isNaN(precioPublicado) && precioPublicado > 0) {
    const diferencia = precioPublicado - precioEstimado;
    const porcentaje = ((diferencia / precioEstimado) * 100).toFixed(1);

    if (diferencia < -500) {
      bloqueComparacion = `<div class="precio-comparacion precio-barato">✅ Buena oportunidad: El precio publicado (USD ${precioPublicado.toLocaleString()}) está <strong>USD ${Math.abs(diferencia).toLocaleString()} (${Math.abs(porcentaje)}%) por debajo</strong> del valor estimado por regresión.</div>`;
    } else if (diferencia > 500) {
      bloqueComparacion = `<div class="precio-comparacion precio-caro">⚠️ Precio elevado: El precio publicado (USD ${precioPublicado.toLocaleString()}) está <strong>USD ${diferencia.toLocaleString()} (+${porcentaje}%) por encima</strong> del valor estimado por regresión.</div>`;
    } else {
      bloqueComparacion = `<div class="precio-comparacion precio-justo">ℹ️ Precio acorde al mercado: El valor publicado (USD ${precioPublicado.toLocaleString()}) coincide con la curva de regresión esperada.</div>`;
    }
  }

  document.getElementById("contenido-regresion").innerHTML = `
    <p><strong>Valor de referencia estimado:</strong> USD ${precioEstimado.toLocaleString()}${textoPesos}</p>
    <p><strong>Depreciación por uso (pendiente):</strong> Pierde aprox. <strong>USD ${depreciacionCada10k.toLocaleString()}</strong> cada 10.000 km recorridos.</p>
    <p style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem;">
      Ecuación del modelo: <code>Precio = ${m.toFixed(4)} · (km) + ${Math.round(b)} - ajuste_año</code> | Bondad de ajuste: <strong>R² = ${(r2 * 100).toFixed(1)}%</strong>
    </p>
    ${bloqueComparacion}
  `;

  dibujarGraficoRegresion(auto.muestrasMercado, m, b, km, precioEstimado, precioPublicado);

  // --- MOSTRAR SECCIÓN DE RESULTADOS ---
  seccionResultados.classList.remove("hidden");
  seccionResultados.scrollIntoView({ behavior: "smooth" });
}

function renderizarLista(elementoUl, items) {
  elementoUl.innerHTML = "";
  items.forEach((texto) => {
    const li = document.createElement("li");
    li.innerHTML = texto;
    elementoUl.appendChild(li);
  });
}

// Eventos
document.addEventListener("DOMContentLoaded", inicializarSelect);
form.addEventListener("submit", evaluarVehiculo);
