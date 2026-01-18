# 🧮 Calculadora de Horas Laborales - Colombia

Calculadora web para calcular el pago de horas trabajadas basado en el salario mínimo legal vigente de Colombia (2025-2026).

![Calculadora Preview](https://img.shields.io/badge/React-18+-blue?logo=react) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwindcss) ![License](https://img.shields.io/badge/License-MIT-green)

## 📋 Características

- ✅ Cálculo automático del valor de la hora ordinaria
- ✅ Soporte para salario mínimo 2025 y 2026
- ✅ Dos modos de entrada: total de horas o por día de la semana
- ✅ Desglose completo de la fórmula utilizada
- ✅ Botón para copiar el resumen del cálculo
- ✅ Diseño responsive (móvil y escritorio)
- ✅ Interfaz intuitiva y fácil de usar

## 💰 Datos del Salario Mínimo

| Año | Salario Mínimo | Jornada Semanal | Horas Mensuales | Valor Hora |
|-----|----------------|-----------------|-----------------|------------|
| 2025 | $1,423,500 | 46 horas | 230 horas | $6,189 |
| 2026 | $1,750,905 | 44 horas | 220 horas | $7,959 |

## 📐 Fórmula Utilizada

La fórmula para calcular el valor de la hora ordinaria está basada en la metodología explicada por [Gerencie.com](https://www.gerencie.com/como-calcular-el-valor-de-la-hora-ordinaria.html):

```
Horas mensuales = (Jornada semanal ÷ 6 días) × 30 días
Valor hora = Salario mínimo ÷ Horas mensuales
```

### Explicación:

1. **30 días**: Para efectos laborales, el mes siempre se considera de 30 días (independientemente del mes calendario).

2. **6 días**: La semana laboral legal en Colombia es de lunes a sábado.

3. **Jornada semanal**: 
   - 2025: 46 horas semanales
   - 2026: 44 horas semanales (Ley 2101 de 2021)

## 📚 Fuentes y Referencias

### Fórmula de cálculo
- **Gerencie.com** - [Cómo calcular el valor de la hora ordinaria](https://www.gerencie.com/como-calcular-el-valor-de-la-hora-ordinaria.html)
- **Ministerio del Trabajo** - Concepto 08SI2023120300000016177 del 8 de agosto de 2023

### Salario Mínimo 2025
- **Decreto 1348 de 2024** - Salario mínimo: $1,423,500
- **Decreto 1349 de 2024** - Auxilio de transporte: $200,000

### Salario Mínimo 2026
- **Decreto 1469 del 29 de diciembre de 2025** - "Salario mínimo vital"
- Salario mínimo: $1,750,905
- Auxilio de transporte: $249,095
- Aumento del 23.7% respecto a 2025

### Reducción de Jornada Laboral
- **Ley 2101 de 2021** - Reducción gradual de la jornada laboral
  - 2025: 46 horas semanales
  - 2026: 44 horas semanales
  - 2027: 42 horas semanales

## 🚀 Instalación y Uso

### Requisitos previos
- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/calculadora-horas-colombia.git

# Entrar al directorio
cd calculadora-horas-colombia

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Compilar para producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`.

## 🌐 Despliegue en GitHub Pages

1. Asegúrate de que el `base` en `vite.config.js` coincida con el nombre de tu repositorio:
   ```js
   base: '/calculadora-horas-colombia/',
   ```

2. Compila el proyecto:
   ```bash
   npm run build
   ```

3. Despliega la carpeta `dist/` a GitHub Pages usando:
   - GitHub Actions (recomendado)
   - O manualmente con `gh-pages`:
     ```bash
     npm install -D gh-pages
     npx gh-pages -d dist
     ```

## 🛠️ Tecnologías

- **React 19** - Biblioteca de UI
- **Vite** - Build tool y servidor de desarrollo
- **Tailwind CSS** - Framework de estilos
- **JavaScript/JSX** - Lenguaje de programación

## 📝 Notas Legales

Esta calculadora es una herramienta de referencia y no constituye asesoría legal o contable. Los cálculos se basan en la normativa vigente al momento de desarrollo. Para casos específicos, consulte con un profesional en derecho laboral o contabilidad.

## 👨‍💻 Autor

**RAPIRED Telecomunicaciones SAS**  
Belén de Umbría, Risaralda, Colombia

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

⭐ Si esta herramienta te fue útil, considera darle una estrella al repositorio.
