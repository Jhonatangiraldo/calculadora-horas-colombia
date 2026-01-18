import React, { useState } from 'react';

export default function App() {
  const [modo, setModo] = useState('total'); // 'total' o 'dias'
  const [horasTotal, setHorasTotal] = useState('');
  const [horasPorDia, setHorasPorDia] = useState({
    lunes: '',
    martes: '',
    miercoles: '',
    jueves: '',
    viernes: '',
    sabado: '',
  });
  const [año, setAño] = useState('2026');
  const [copiado, setCopiado] = useState(false);

  const config = {
    '2025': {
      salarioMinimo: 1423500,
      jornadaSemanal: 46,
    },
    '2026': {
      salarioMinimo: 1750905,
      jornadaSemanal: 44,
    },
  };

  const datos = config[año];
  const horasDiarias = (datos.jornadaSemanal / 6).toFixed(2);
  const horasMensuales = Math.round((datos.jornadaSemanal / 6) * 30);
  const valorHora = Math.round(datos.salarioMinimo / horasMensuales);

  // Calcular horas según el modo
  const calcularHorasTotales = () => {
    if (modo === 'total') {
      return parseFloat(horasTotal) || 0;
    } else {
      return Object.values(horasPorDia).reduce((sum, h) => sum + (parseFloat(h) || 0), 0);
    }
  };

  const horas = calcularHorasTotales();
  const totalPagar = Math.round(horas * valorHora);

  const formatearPesos = (valor) => {
    return '$' + valor.toLocaleString('es-CO');
  };

  const diasSemana = [
    { key: 'lunes', label: 'Lunes' },
    { key: 'martes', label: 'Martes' },
    { key: 'miercoles', label: 'Miércoles' },
    { key: 'jueves', label: 'Jueves' },
    { key: 'viernes', label: 'Viernes' },
    { key: 'sabado', label: 'Sábado' },
  ];

  const handleDiaChange = (dia, valor) => {
    setHorasPorDia(prev => ({ ...prev, [dia]: valor }));
  };

  const limpiarDias = () => {
    setHorasPorDia({
      lunes: '',
      martes: '',
      miercoles: '',
      jueves: '',
      viernes: '',
      sabado: '',
    });
  };

  const cambiarModo = (nuevoModo) => {
    setModo(nuevoModo);
    if (nuevoModo === 'total') {
      limpiarDias();
    } else {
      setHorasTotal('');
    }
  };

  const generarTextoResumen = () => {
    let texto = `CÁLCULO DE HORAS LABORALES - COLOMBIA ${año}\n`;
    texto += `${'='.repeat(50)}\n\n`;
    
    texto += `FÓRMULA (Gerencie.com)\n`;
    texto += `Horas mensuales = (Jornada semanal ÷ 6 días) × 30 días\n`;
    texto += `Jornada ${año}: ${datos.jornadaSemanal} horas semanales\n\n`;
    
    texto += `DESGLOSE\n`;
    texto += `- Horas diarias: ${datos.jornadaSemanal} ÷ 6 = ${horasDiarias} horas\n`;
    texto += `- Horas mensuales: ${horasDiarias} × 30 = ${horasMensuales} horas\n\n`;
    
    texto += `VALOR HORA\n`;
    texto += `- Salario mínimo ${año}: ${formatearPesos(datos.salarioMinimo)}\n`;
    texto += `- Horas mensuales: ${horasMensuales}\n`;
    texto += `- Valor hora ordinaria: ${formatearPesos(datos.salarioMinimo)} ÷ ${horasMensuales} = ${formatearPesos(valorHora)}\n\n`;
    
    if (modo === 'dias') {
      texto += `HORAS POR DÍA\n`;
      diasSemana.forEach(dia => {
        const h = parseFloat(horasPorDia[dia.key]) || 0;
        if (h > 0) {
          texto += `- ${dia.label}: ${h} horas\n`;
        }
      });
      texto += `- Total: ${horas} horas\n\n`;
    }
    
    texto += `TOTAL A PAGAR\n`;
    texto += `${horas} horas × ${formatearPesos(valorHora)} = ${formatearPesos(totalPagar)}\n`;
    
    return texto;
  };

  const copiarTexto = async () => {
    const texto = generarTextoResumen();
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-indigo-900 mb-2">
          Calculadora de Horas Laborales
        </h1>
        <p className="text-center text-gray-600 mb-6">Colombia - Salario Mínimo</p>

        {/* Selector de año */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Año</label>
          <select
            value={año}
            onChange={(e) => setAño(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-lg"
          >
            <option value="2025">2025</option>
            <option value="2026">2026</option>
          </select>
        </div>

        {/* Selector de modo */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-3">¿Cómo quieres ingresar las horas?</label>
          <div className="flex gap-2">
            <button
              onClick={() => cambiarModo('total')}
              className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                modo === 'total'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Total de horas
            </button>
            <button
              onClick={() => cambiarModo('dias')}
              className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                modo === 'dias'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Por día
            </button>
          </div>
        </div>

        {/* Input según modo */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-4">
          {modo === 'total' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total de horas trabajadas
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={horasTotal}
                onChange={(e) => setHorasTotal(e.target.value)}
                placeholder="Ej: 38.5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-lg"
              />
            </div>
          ) : (
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  Horas por día
                </label>
                <button
                  onClick={limpiarDias}
                  className="text-sm text-indigo-600 hover:text-indigo-800"
                >
                  Limpiar todo
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {diasSemana.map((dia) => (
                  <div key={dia.key}>
                    <label className="block text-xs text-gray-500 mb-1">{dia.label}</label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      value={horasPorDia[dia.key]}
                      onChange={(e) => handleDiaChange(dia.key, e.target.value)}
                      placeholder="0"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                ))}
              </div>
              {horas > 0 && (
                <div className="mt-4 p-3 bg-indigo-50 rounded-lg">
                  <p className="text-indigo-800 font-medium">
                    Total de la semana: <span className="font-bold">{horas} horas</span>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Fórmula */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-4">
          <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
            Fórmula según Gerencie.com
          </h2>
          <div className="bg-indigo-50 rounded-lg p-3 md:p-4 mb-4">
            <p className="font-mono text-indigo-800 text-sm md:text-base">
              Horas mensuales = (Jornada semanal ÷ 6 días) × 30 días
            </p>
          </div>
          <p className="text-gray-600 text-sm md:text-base">
            Para {año} con jornada de <span className="font-bold">{datos.jornadaSemanal} horas semanales:</span>
          </p>
          
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm md:text-base">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Paso</th>
                  <th className="text-left py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Cálculo</th>
                  <th className="text-left py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Resultado</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-2 md:py-3 px-2 md:px-4">Horas diarias</td>
                  <td className="py-2 md:py-3 px-2 md:px-4 font-mono text-indigo-600">{datos.jornadaSemanal} ÷ 6</td>
                  <td className="py-2 md:py-3 px-2 md:px-4">{horasDiarias} horas</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 md:py-3 px-2 md:px-4">Horas mensuales</td>
                  <td className="py-2 md:py-3 px-2 md:px-4 font-mono text-indigo-600">{horasDiarias} × 30</td>
                  <td className="py-2 md:py-3 px-2 md:px-4 font-bold">{horasMensuales} horas</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Cálculo valor hora */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-4">
          <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
            Cálculo del valor hora
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm md:text-base">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Concepto</th>
                  <th className="text-left py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Cálculo</th>
                  <th className="text-left py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Resultado</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-2 md:py-3 px-2 md:px-4">Salario mínimo {año}</td>
                  <td className="py-2 md:py-3 px-2 md:px-4 font-mono text-indigo-600">{formatearPesos(datos.salarioMinimo)}</td>
                  <td className="py-2 md:py-3 px-2 md:px-4">-</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 md:py-3 px-2 md:px-4">Horas mensuales</td>
                  <td className="py-2 md:py-3 px-2 md:px-4 font-mono text-indigo-600">{horasMensuales}</td>
                  <td className="py-2 md:py-3 px-2 md:px-4">-</td>
                </tr>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <td className="py-2 md:py-3 px-2 md:px-4 font-bold">Valor hora ordinaria</td>
                  <td className="py-2 md:py-3 px-2 md:px-4 font-mono text-indigo-600">{formatearPesos(datos.salarioMinimo)} ÷ {horasMensuales}</td>
                  <td className="py-2 md:py-3 px-2 md:px-4 font-bold text-indigo-700">{formatearPesos(valorHora)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Desglose por días (solo si está en modo días) */}
        {modo === 'dias' && horas > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-4">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
              Desglose por día
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm md:text-base">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Día</th>
                    <th className="text-right py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Horas</th>
                  </tr>
                </thead>
                <tbody>
                  {diasSemana.map((dia) => {
                    const h = parseFloat(horasPorDia[dia.key]) || 0;
                    if (h > 0) {
                      return (
                        <tr key={dia.key} className="border-b border-gray-100">
                          <td className="py-2 md:py-3 px-2 md:px-4">{dia.label}</td>
                          <td className="py-2 md:py-3 px-2 md:px-4 text-right font-mono">{h}</td>
                        </tr>
                      );
                    }
                    return null;
                  })}
                  <tr className="bg-gray-50">
                    <td className="py-2 md:py-3 px-2 md:px-4 font-bold">Total</td>
                    <td className="py-2 md:py-3 px-2 md:px-4 text-right font-bold font-mono">{horas}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Total a pagar */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-4">
          <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
            Total a pagar por {horas || '0'} horas
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm md:text-base">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Concepto</th>
                  <th className="text-left py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Cálculo</th>
                  <th className="text-left py-2 md:py-3 px-2 md:px-4 text-gray-600 font-medium">Resultado</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-2 md:py-3 px-2 md:px-4">Horas trabajadas</td>
                  <td className="py-2 md:py-3 px-2 md:px-4 font-mono text-indigo-600">{horas || '0'}</td>
                  <td className="py-2 md:py-3 px-2 md:px-4">-</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 md:py-3 px-2 md:px-4">Valor hora</td>
                  <td className="py-2 md:py-3 px-2 md:px-4 font-mono text-indigo-600">{formatearPesos(valorHora)}</td>
                  <td className="py-2 md:py-3 px-2 md:px-4">-</td>
                </tr>
                <tr className="bg-indigo-50">
                  <td className="py-3 md:py-4 px-2 md:px-4 font-bold text-base md:text-lg">Total</td>
                  <td className="py-3 md:py-4 px-2 md:px-4 font-mono text-indigo-600">{horas || '0'} × {formatearPesos(valorHora)}</td>
                  <td className="py-3 md:py-4 px-2 md:px-4 font-bold text-xl md:text-2xl text-indigo-700">{formatearPesos(totalPagar)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Botón copiar */}
        <div className="flex gap-3 mb-4">
          <button
            onClick={copiarTexto}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              copiado
                ? 'bg-green-600 text-white'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {copiado ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                ¡Copiado!
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copiar resumen
              </>
            )}
          </button>
        </div>

        {/* Nota */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-amber-800 text-sm">
            <span className="font-bold">Nota:</span> En 2026 la jornada laboral se redujo a 44 horas semanales (Ley 2101 de 2021), por eso cambia el divisor de 230 a 220 horas mensuales.
          </p>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Fórmula basada en Gerencie.com • RAPIRED Telecomunicaciones
        </p>
      </div>
    </div>
  );
}
