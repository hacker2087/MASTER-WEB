import { useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import {
  Code2,
  FileCode,
  Braces,
  Terminal as TerminalIcon,
  Copy,
  Check,
  Download,
  Target,
  Sparkles
} from 'lucide-react';

// Fallback if Windows icon is not in lucide
const Windows = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M0 3.449L9.75 2.1V11.7H0V3.449zm0 9.15l9.75.15v9.15L0 20.551v-7.951zM11.1 1.95L24 0v11.7H11.1V1.95zm12.9 10.65L24 24l-12.9-1.95V12.75H24z" />
  </svg>
);

interface AcademyLesson {
  id: string;
  title: string;
  description: string;
  language: 'html' | 'css' | 'javascript';
  difficulty: 'principiante' | 'intermedio' | 'avanzado';
  theory: string;
  code: string;
  exercises: { task: string; hint?: string }[];
}

const academyLessons: AcademyLesson[] = [
  // HTML LESSONS
  {
    id: 'html-1',
    title: 'Estructura Básica HTML',
    description: 'Aprende la estructura fundamental de toda página web',
    language: 'html',
    difficulty: 'principiante',
    theory: `HTML es el lenguaje de marcado que define la estructura de una página web.

ETIQUETAS ESENCIALES:
<!DOCTYPE html> - Declara HTML5
<html> - Contenedor raíz
<head> - Metadatos (no visible)
<body> - Contenido visible
<title> - Título de la pestaña
<meta charset="UTF-8"> - Codificación de caracteres

UNA PÁGINA WEB SIEMPRE NECESITA:
1. DOCTYPE
2. Etiqueta html
3. head con title
4. body con contenido`,
    code: `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi Primera Página</title>
</head>
<body>
    <h1>¡Hola Mundo!</h1>
    <p>Esta es mi primera página web.</p>
</body>
</html>`,
    exercises: [
      { task: 'Crea una página con tu nombre en el título', hint: 'Cambia el texto dentro de <title>' },
      { task: 'Agrega un segundo párrafo con tu edad', hint: 'Copia la etiqueta <p> y cambia el texto' },
      { task: 'Cambia el h1 para que diga "Bienvenidos a mi web"' }
    ]
  },
  {
    id: 'html-2',
    title: 'Encabezados y Párrafos',
    description: 'Usa h1-h6 para jerarquía y p para texto',
    language: 'html',
    difficulty: 'principiante',
    theory: `ENCABEZADOS (h1 - h6):
- h1: Título principal (solo uno por página)
- h2: Subtítulos principales
- h3-h6: Subtítulos de menor importancia

PÁRRAFOS Y FORMATO:
<p> - Párrafo de texto
<strong> - Texto importante (negrita semántica)
<em> - Énfasis (cursiva semántica)
<br> - Salto de línea
<hr> - Línea horizontal divisoria`,
    code: `<h1>Bienvenidos a Mi Sitio Web</h1>

<h2>Sobre Mí</h2>
<p>Mi nombre es <strong>Juan Pérez</strong> y soy <em>desarrollador web</em>.</p>

<h3>Mis Habilidades</h3>
<p>Puedo crear páginas web usando:<br>
HTML<br>
CSS<br>
JavaScript</p>

<hr>

<h2>Contacto</h2>
<p>Escríbeme para cualquier proyecto.</p>`,
    exercises: [
      { task: 'Crea tu propio perfil con h1, h2 y h3' },
      { task: 'Usa <strong> para tu nombre y <em> para tu profesión' },
      { task: 'Agrega una lista de 3 habilidades usando <br>' }
    ]
  },
  {
    id: 'html-3',
    title: 'Listas: Ordenadas y Desordenadas',
    description: 'Crea listas con viñetas y números',
    language: 'html',
    difficulty: 'principiante',
    theory: `TIPOS DE LISTAS:
<ul> - Lista desordenada (viñetas ●)
<ol> - Lista ordenada (números 1, 2, 3...)
<li> - Item de lista (dentro de ul u ol)

ATRIBUTOS ÚTILES:
<ol type="A"> - Letras mayúsculas (A, B, C)
<ol type="a"> - Letras minúsculas (a, b, c)
<ol type="I"> - Romanos mayúsculos (I, II, III)
<ol start="5"> - Empezar en número 5

LISTAS ANIDADAS:
Puedes poner una lista dentro de otra`,
    code: `<h3>Lista de Compras</h3>
<ul>
    <li>Manzanas</li>
    <li>Leche</li>
    <li>Pan</li>
    <li>Huevos</li>
</ul>

<h3>Pasos para Cocinar</h3>
<ol>
    <li>Lavar los ingredientes</li>
    <li>Cortar las verduras</li>
    <li>Calentar el aceite</li>
    <li>Cocinar por 20 minutos</li>
    <li>Servir caliente</li>
</ol>

<h3>Menú del Restaurante</h3>
<ul>
    <li>Entradas
        <ul>
            <li>Ensalada César</li>
            <li>Sopa del día</li>
        </ul>
    </li>
    <li>Platos Fuertes
        <ul>
            <li>Pollo a la plancha</li>
            <li>Pasta Alfredo</li>
        </ul>
    </li>
</ul>`,
    exercises: [
      { task: 'Crea una lista de tus 5 comidas favoritas (ul)' },
      { task: 'Crea pasos ordenados para hacer tu desayuno (ol)' },
      { task: 'Crea un menú con categorías y subcategorías' }
    ]
  },
  {
    id: 'html-4',
    title: 'Enlaces e Imágenes',
    description: 'Conecta páginas y agrega imágenes',
    language: 'html',
    difficulty: 'principiante',
    theory: `ENLACES CON <a>:
href="URL" - Destino del enlace
target="_blank" - Abrir en nueva pestaña
title="texto" - Tooltip al pasar el mouse

TIPOS DE ENLACES:
<a href="pagina.html"> - Página interna
<a href="https://google.com"> - Página externa
<a href="#seccion"> - Ancla a sección
<a href="mailto:email"> - Enviar email
<a href="tel:+123"> - Llamar teléfono

IMÁGENES CON <img>:
src="ruta" - URL de la imagen
alt="texto" - Descripción (accesibilidad)
width="300" - Ancho en píxeles
height="200" - Alto en píxeles`,
    code: `<!-- Enlaces -->
<p>Visita <a href="https://google.com" target="_blank">Google</a></p>

<p><a href="contacto.html">Ir a Contacto</a></p>

<p><a href="#top">Volver arriba</a></p>

<p>Escríbeme: <a href="mailto:ejemplo@email.com">ejemplo@email.com</a></p>

<!-- Imagen -->
<img src="https://via.placeholder.com/300x200" 
     alt="Imagen de ejemplo"
     width="300"
     height="200">

<!-- Imagen con enlace -->
<a href="https://unsplash.com" target="_blank">
    <img src="https://via.placeholder.com/200" alt="Ver más fotos">
</a>`,
    exercises: [
      { task: 'Crea un enlace a tu red social favorita (target blank)' },
      { task: 'Agrega una imagen de placeholder' },
      { task: 'Crea una imagen que al hacer clic vaya a Google' }
    ]
  },
  // CSS academyLessons
  {
    id: 'css-1',
    title: 'Introducción a CSS',
    description: 'Cómo dar estilo a tu HTML',
    language: 'css',
    difficulty: 'principiante',
    theory: `CSS (Cascading Style Sheets) da estilo a tu HTML.

FORMAS DE USAR CSS:
1. Inline: <p style="color: red;">
2. Internal: <style> en el <head>
3. External: Archivo .css separado (RECOMENDADO)

SELECTORES BÁSICOS:
elemento { } - Selecciona etiquetas
.clase { } - Selecciona clases
#id { } - Selecciona IDs

PROPIEDADES COMUNES:
color - Color del texto
background-color - Color de fondo
font-size - Tamaño de fuente
font-family - Tipo de letra
text-align - Alineación`,
    code: `/* Seleccionar todos los párrafos */
p {
    color: blue;
    font-size: 18px;
}

/* Clase personalizada */
.destacado {
    background-color: yellow;
    font-weight: bold;
}

/* ID único */
#titulo-principal {
    color: red;
    text-align: center;
    font-size: 36px;
}

/* Múltiples selectores */
h1, h2, h3 {
    font-family: Arial, sans-serif;
}`,
    exercises: [
      { task: 'Cambia el color de todos los párrafos a verde' },
      { task: 'Crea una clase .importante con fondo amarillo' },
      { task: 'Centra el h1 y hazlo de 40px' }
    ]
  },
  {
    id: 'css-2',
    title: 'Colores y Fondos',
    description: 'Domina los colores en CSS',
    language: 'css',
    difficulty: 'principiante',
    theory: `FORMAS DE ESPECIFICAR COLORES:

1. NOMBRE: red, blue, green, black, white
2. HEXADECIMAL: #FF0000 (rojo), #00FF00 (verde)
3. RGB: rgb(255, 0, 0) - valores 0-255
4. RGBA: rgba(255, 0, 0, 0.5) - con transparencia
5. HSL: hsl(0, 100%, 50%) - matiz, saturación, luminosidad

PROPIEDADES DE FONDO:
background-color - Color sólido
background-image: url('imagen.jpg')
background-size: cover / contain
background-position: center
background-repeat: no-repeat`,
    code: `/* Colores */
.rojo { color: red; }
.rojo-hex { color: #FF0000; }
.rojo-rgb { color: rgb(255, 0, 0); }
.rojo-transparente { color: rgba(255, 0, 0, 0.5); }

/* Fondos */
.fondo-azul {
    background-color: #0066CC;
}

.fondo-imagen {
    background-image: url('fondo.jpg');
    background-size: cover;
    background-position: center;
    height: 300px;
}

.fondo-gradiente {
    background: linear-gradient(to right, red, blue);
    height: 200px;
}`,
    exercises: [
      { task: 'Crea 3 clases con diferentes colores usando HEX' },
      { task: 'Haz un fondo con gradiente de azul a verde' },
      { task: 'Crea un texto con color semitransparente (rgba)' }
    ]
  },
  {
    id: 'css-3',
    title: 'Box Model: Margin, Padding, Border',
    description: 'Entiende el modelo de cajas',
    language: 'css',
    difficulty: 'principiante',
    theory: `EL MODELO DE CAJAS:

┌─────────────────────────────┐
│         MARGIN              │  ← Espacio fuera del borde
│   ┌─────────────────────┐   │
│   │      BORDER         │   │  ← Borde del elemento
│   │   ┌─────────────┐   │   │
│   │   │   PADDING   │   │   │  ← Espacio dentro del borde
│   │   │   ┌─────┐   │   │   │
│   │   │   │CONTENT│   │   │   │  ← El contenido real
│   │   │   └─────┘   │   │   │
│   │   └─────────────┘   │   │
│   └─────────────────────┘   │
└─────────────────────────────┘

PROPIEDADES:
margin: 10px; - Todos los lados
margin: 10px 20px; - Arriba/abajo, izquierda/derecha
margin-top, margin-right, margin-bottom, margin-left

padding: Igual que margin

border: 2px solid red; - Grosor, estilo, color
border-radius: 10px; - Esquinas redondeadas`,
    code: `.caja {
    /* Margen exterior */
    margin: 20px;
    
    /* Borde */
    border: 3px solid #333;
    border-radius: 10px;
    
    /* Relleno interior */
    padding: 15px;
    
    /* Fondo */
    background-color: #f0f0f0;
    
    /* Dimensiones */
    width: 300px;
    height: 200px;
}

.caja-destacada {
    margin: 10px auto; /* Centrado horizontal */
    padding: 20px 30px; /* 20 arriba/abajo, 30 lados */
    border: 2px dashed blue;
    border-radius: 20px;
}`,
    exercises: [
      { task: 'Crea una caja con 20px de margin y 15px de padding' },
      { task: 'Haz una caja con borde punteado (dashed) rojo' },
      { task: 'Crea una caja centrada con borde redondeado' }
    ]
  },
  {
    id: 'css-4',
    title: 'Flexbox - Diseño Flexible',
    description: 'Crea layouts modernos fácilmente',
    language: 'css',
    difficulty: 'intermedio',
    theory: `FLEXBOX ES UN SISTEMA DE LAYOUT DE UNA DIMENSIÓN.

CONTENEDOR FLEX:
display: flex; - Activa flexbox

DIRECCIÓN:
flex-direction: row | row-reverse | column | column-reverse

ALINEACIÓN HORIZONTAL:
justify-content: flex-start | center | flex-end | space-between | space-around

ALINEACIÓN VERTICAL:
align-items: flex-start | center | flex-end | stretch

ESPACIO ENTRE ITEMS:
gap: 10px; - Espacio entre todos los items`,
    code: `/* Contenedor flex */
.contenedor {
    display: flex;
    flex-direction: row;
    justify-content: center; /* Centra horizontalmente */
    align-items: center;     /* Centra verticalmente */
    gap: 20px;
    height: 300px;
    background: #f5f5f5;
}

/* Items flex */
.item {
    width: 100px;
    height: 100px;
    background: #3498db;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 10px;
}

/* Layout de navegación */
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background: #333;
    color: white;
}

.navbar-links {
    display: flex;
    gap: 30px;
    list-style: none;
}`,
    exercises: [
      { task: 'Crea 3 cajas centradas horizontal y verticalmente' },
      { task: 'Haz una navbar con logo a la izquierda y menú a la derecha' },
      { task: 'Crea una galería de 4 imágenes con espacio entre ellas' }
    ]
  },
  // JAVASCRIPT academyLessons
  {
    id: 'js-1',
    title: 'Variables y Tipos de Datos',
    description: 'Almacena información en tu programa',
    language: 'javascript',
    difficulty: 'principiante',
    theory: `VARIABLES SON CONTENEDORES PARA DATOS.

FORMAS DE DECLARAR:
var nombre = "Juan";     // Antigua (evitar)
let edad = 25;           // Puede cambiar
const PI = 3.14159;      // No puede cambiar (constante)

TIPOS DE DATOS:
String: "Hola mundo"     // Texto
Number: 42, 3.14         // Números
Boolean: true, false     // Verdadero/Falso
Array: [1, 2, 3]         // Lista de valores
Object: {nombre: "Juan"} // Colección de propiedades
null: valor nulo
undefined: sin valor

OPERADORES:
+  Suma y concatenación
-  Resta
*  Multiplicación
/  División
%  Módulo (resto)`,
    code: `// Variables
let nombre = "María";
let edad = 20;
const PAIS = "República Dominicana";

// Concatenación
let saludo = "Hola, " + nombre;
console.log(saludo); // "Hola, María"

// Template literals (recomendado)
let mensaje = \`Tengo \${edad} años y vivo en \${PAIS}\`;
console.log(mensaje);

// Números
let suma = 10 + 5;
let resta = 10 - 3;
let multiplicacion = 4 * 5;
let division = 20 / 4;

// Booleanos
let esMayor = edad >= 18;
let tieneNombre = nombre !== "";

// Arrays
let frutas = ["manzana", "pera", "uva"];
console.log(frutas[0]); // "manzana"

// Objetos
let persona = {
    nombre: "Juan",
    edad: 25,
    ciudad: "Santo Domingo"
};
console.log(persona.nombre); // "Juan"`,
    exercises: [
      { task: 'Crea variables para tu nombre, edad y ciudad' },
      { task: 'Crea un array con tus 3 hobbies' },
      { task: 'Crea un objeto persona con nombre, edad y email' }
    ]
  },
  {
    id: 'js-2',
    title: 'Condicionales: if, else',
    description: 'Toma decisiones en tu código',
    language: 'javascript',
    difficulty: 'principiante',
    theory: `LOS CONDICIONALES EJECUTAN CÓDIGO SEGÚN CONDICIONES.

SINTAXIS BÁSICA:
if (condición) {
    // Código si es verdadero
} else if (otraCondición) {
    // Código si la otra es verdadera
} else {
    // Código si ninguna es verdadera
}

OPERADORES DE COMPARACIÓN:
==  Igual a (compara valor)
=== Igual a (compara valor y tipo)
!=  Diferente de
!== Diferente de (estricto)
>   Mayor que
<   Menor que
>=  Mayor o igual
<=  Menor o igual

OPERADORES LÓGICOS:
&&  AND (y)
||  OR (o)
!   NOT (no)`,
    code: `let edad = 18;

// Condicional simple
if (edad >= 18) {
    console.log("Eres mayor de edad");
}

// if-else
let hora = 14;
if (hora < 12) {
    console.log("Buenos días");
} else {
    console.log("Buenas tardes");
}

// if-else if-else
let nota = 85;
if (nota >= 90) {
    console.log("Excelente: A");
} else if (nota >= 80) {
    console.log("Muy bien: B");
} else if (nota >= 70) {
    console.log("Bien: C");
} else if (nota >= 60) {
    console.log("Regular: D");
} else {
    console.log("Reprobado: F");
}

// Operadores lógicos
let tieneID = true;
let esMayor = edad >= 18;

if (esMayor && tieneID) {
    console.log("Puede entrar");
}

if (edad < 13 || edad > 65) {
    console.log("Tiene descuento");
}`,
    exercises: [
      { task: 'Crea un programa que diga si un número es positivo o negativo' },
      { task: 'Haz un verificador de contraseña (mínimo 8 caracteres)' },
      { task: 'Crea un programa de calificaciones (A-F) según nota' }
    ]
  },
  {
    id: 'js-3',
    title: 'Bucles: for y while',
    description: 'Repite código automáticamente',
    language: 'javascript',
    difficulty: 'principiante',
    theory: `LOS BUCLES REPITEN CÓDIGO MÚLTIPLES VECES.

BUCLE FOR:
for (inicio; condición; incremento) {
    // Código a repetir
}

BUCLE WHILE:
while (condición) {
    // Código mientras sea verdadero
}

BUCLE DO-WHILE:
do {
    // Código (se ejecuta al menos una vez)
} while (condición)

MÉTODOS DE ARRAYS:
forEach - Para cada elemento
map - Transforma cada elemento
filter - Filtra elementos
find - Encuentra el primero que cumpla`,
    code: `// For básico
for (let i = 0; i < 5; i++) {
    console.log("Iteración: " + i);
}

// Recorrer array
let frutas = ["manzana", "pera", "uva", "naranja"];
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}

// For...of (más simple)
for (let fruta of frutas) {
    console.log(fruta);
}

// forEach
frutas.forEach(function(fruta, index) {
    console.log(index + ": " + fruta);
});

// While
let contador = 0;
while (contador < 5) {
    console.log("Contador: " + contador);
    contador++;
}

// Tabla de multiplicar
let numero = 7;
for (let i = 1; i <= 10; i++) {
    console.log(\`\${numero} x \${i} = \${numero * i}\`);
}`,
    exercises: [
      { task: 'Crea la tabla de multiplicar del 5' },
      { task: 'Suma todos los números del 1 al 100' },
      { task: 'Encuentra el número más grande en un array' }
    ]
  },
  {
    id: 'js-4',
    title: 'Funciones',
    description: 'Crea bloques de código reutilizables',
    language: 'javascript',
    difficulty: 'intermedio',
    theory: `LAS FUNCIONES SON BLOQUES DE CÓDIGO REUTILIZABLES.

DECLARACIÓN DE FUNCIÓN:
function nombre(parametro1, parametro2) {
    // Código
    return resultado;
}

FUNCIÓN FLECHA (moderna):
const nombre = (param1, param2) => {
    return resultado;
}

PARÁMETROS POR DEFECTO:
function saludar(nombre = "Invitado") {
    return \`Hola, \${nombre}\`;
}

FUNCIONES ANÓNIMAS:
const suma = function(a, b) {
    return a + b;
}`,
    code: `// Función básica
function saludar(nombre) {
    return "Hola, " + nombre;
}
console.log(saludar("María")); // "Hola, María"

// Función con múltiples parámetros
function sumar(a, b) {
    return a + b;
}
console.log(sumar(5, 3)); // 8

// Función flecha
const multiplicar = (a, b) => {
    return a * b;
};
console.log(multiplicar(4, 5)); // 20

// Función flecha corta (return implícito)
const cuadrado = x => x * x;
console.log(cuadrado(5)); // 25

// Parámetro por defecto
function presentar(nombre, edad = 18) {
    return \`Soy \${nombre} y tengo \${edad} años\`;
}

// Función que usa otra función
function operar(a, b, operacion) {
    return operacion(a, b);
}
operar(5, 3, sumar); // 8
operar(5, 3, multiplicar); // 15`,
    exercises: [
      { task: 'Crea una función que calcule el área de un rectángulo' },
      { task: 'Haz una función que diga si un número es par o impar' },
      { task: 'Crea una función que convierta grados Celsius a Fahrenheit' }
    ]
  }
];

export function ProgramacionNovatos() {
  const [selectedLesson, setSelectedLesson] = useState<AcademyLesson>(academyLessons[0]);
  const [copied, setCopied] = useState(false);
  const [activeLang, setActiveLang] = useState<'all' | 'html' | 'css' | 'javascript'>('all');

  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();

  const filteredLessons: AcademyLesson[] = activeLang === 'all'
    ? academyLessons
    : academyLessons.filter((l: AcademyLesson) => l.language === activeLang);

  const copyCode = () => {
    navigator.clipboard.writeText(selectedLesson.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildLessonDownload = (lesson: AcademyLesson | null) => {
    if (!lesson) return '';
    const exercises = lesson.exercises
      .map((ex, i) => {
        const hint = ex.hint ? ` (Tip: ${ex.hint})` : '';
        return `- ${i + 1}. ${ex.task}${hint}`;
      })
      .join('\n');

    return [
      'MASTER ACADEMY',
      '',
      `LECCION: ${lesson.title}`,
      `LENGUAJE: ${lesson.language.toUpperCase()}`,
      `DIFICULTAD: ${lesson.difficulty}`,
      '',
      'DESCRIPCION:',
      lesson.description,
      '',
      'TEORIA:',
      lesson.theory,
      '',
      'EJERCICIOS:',
      exercises,
      '',
      'CODIGO:',
      lesson.code,
      '',
    ].join('\n');
  };

  return (
    <section id="programacion" className="section bg-black relative overflow-hidden pb-40">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-600/10 blur-[200px]" />
      </div>

      <div className="container relative z-10 px-6">
        {/* Futuristic Header */}
        <div
          ref={titleRef}
          className={`text-center mb-24 transition-all duration-1000 ease-out ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 cinematic-glass rounded-full mb-8">
            <TerminalIcon className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-white/50">
              Master Academy G7
            </span>
          </div>
          <h2 className="text-6xl md:text-9xl font-black text-white mb-8 tracking-tighter leading-none">
            ENGINEER <span className="crystal-text">PRO</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed uppercase tracking-tighter">
            Domina la Arquitectura Web con ejercicios prácticos de última generación. El lenguaje del futuro, hoy.
          </p>
        </div>

        {/* Apple-style Filter Bar */}
        <div className="flex justify-center flex-wrap gap-4 mb-20">
          {[
            { id: 'all', label: 'TODOS', icon: Code2 },
            { id: 'html', label: 'HTML5', icon: FileCode },
            { id: 'css', label: 'CSS3', icon: Braces },
            { id: 'javascript', label: 'JS 2026', icon: TerminalIcon },
          ].map((lang) => (
            <button
              key={lang.id}
              onClick={() => setActiveLang(lang.id as 'all' | 'html' | 'css' | 'javascript')}
              className={`flex items-center gap-4 px-10 py-5 rounded-[2rem] font-black text-[10px] tracking-[0.3em] transition-all duration-700 shadow-ultra ${activeLang === lang.id
                ? 'bg-white text-black scale-110'
                : 'cinematic-glass text-white/40 hover:text-white hover:bg-white/5'
                }`}
            >
              <lang.icon className={`w-4 h-4 ${activeLang === lang.id ? 'text-black' : 'text-blue-400'}`} />
              {lang.label}
            </button>
          ))}
        </div>

        {/* Master Terminal Layout */}
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Dashboard/Nav */}
          <div className="lg:col-span-4 space-y-4 max-h-[800px] overflow-y-auto no-scrollbar pr-2">
            <div className="p-6 cinematic-glass rounded-3xl mb-4 border-blue-500/10">
              <span className="text-[10px] font-black text-blue-400 tracking-[0.4em] uppercase">CURSOS DISPONIBLES</span>
            </div>
            {filteredLessons.map((lesson) => (
              <button
                key={lesson.id}
                onClick={() => setSelectedLesson(lesson)}
                className={`w-full p-8 rounded-[2rem] text-left transition-all duration-500 group relative overflow-hidden cinematic-glass ${selectedLesson?.id === lesson.id
                  ? 'bg-white/5 border-sky-500/50 shadow-premium'
                  : 'bg-transparent opacity-60 hover:opacity-100 hover:bg-white/5 border-transparent'
                  }`}
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-sky-400">
                      {lesson.language}
                    </span>
                    <span className="text-[9px] font-bold text-white/20 uppercase tracking-widest">
                      {lesson.difficulty}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors tracking-tight">
                    {lesson.title}
                  </h4>
                </div>
                {selectedLesson?.id === lesson.id && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-sky-500 shadow-[0_0_20px_#38bdf8] rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Main Terminal Area */}
          <div className="lg:col-span-8">
            <div className="cinematic-glass rounded-[2.5rem] overflow-hidden border-white/5 h-full flex flex-col shadow-2xl">
              {/* Terminal Title Bar */}
              <div className="bg-white/5 px-8 py-6 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-6">
                  <div className="flex gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="flex items-center gap-3 px-4 py-1.5 bg-black/40 rounded-lg border border-white/5">
                    <TerminalIcon className="w-4 h-4 text-sky-400" />
                    <span className="text-[10px] font-black text-white/40 tracking-[0.2em]">
                      {selectedLesson?.title.toUpperCase()} • {selectedLesson?.language.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={copyCode}
                    className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-white/40 hover:text-white"
                    title="Copiar código"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button
                    className="p-2.5 bg-white text-black rounded-xl hover:scale-110 transition-transform shadow-lg"
                    title="Descargar código"
                    onClick={() => {
                      const content = buildLessonDownload(selectedLesson ?? null);
                      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `master_${selectedLesson?.id}.txt`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Terminal Content */}
              <div className="flex-1 p-10 overflow-y-auto no-scrollbar bg-[#050505]">
                <div className="grid md:grid-cols-2 gap-12">
                  {/* Theory Column */}
                  <div className="space-y-10">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-1 h-4 bg-sky-500 rounded-full" />
                        <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">Conceptos Clave</h3>
                      </div>
                      <div className="p-8 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-xl">
                        <p className="text-sm leading-relaxed text-gray-400 font-medium whitespace-pre-line text-balance">
                          {selectedLesson?.theory}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <Target className="w-5 h-5 text-sky-400" />
                        <h3 className="text-sm font-black text-white uppercase tracking-tight">Misiones de Código</h3>
                      </div>
                      <div className="space-y-4">
                        {selectedLesson?.exercises.map((ex, i) => (
                          <div key={i} className="flex gap-5 p-6 rounded-3xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-all">
                            <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-black text-xs">
                              {i + 1}
                            </span>
                            <div className="space-y-2">
                              <p className="text-white font-bold leading-snug">{ex.task}</p>
                              {ex.hint && (
                                <p className="text-[10px] text-white/20 uppercase tracking-[0.2em]">
                                  Tip: {ex.hint}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Code Column */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <Code2 className="w-5 h-5 text-white/50" />
                      <h3 className="text-sm font-black text-white uppercase tracking-tight">Código Fuente</h3>
                    </div>
                    <div className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-br from-sky-500/20 to-blue-500/20 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                      <div className="relative p-8 rounded-[2.5rem] bg-[#0a0a0a] border border-white/5 font-mono text-sm leading-relaxed overflow-x-auto shadow-2xl">
                        <pre className="text-sky-300">
                          <code>{selectedLesson?.code}</code>
                        </pre>
                      </div>
                    </div>

                    {/* Mastery Level Badge */}
                    <div className="p-8 rounded-[2rem] cinematic-glass flex items-center gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-yellow-500" />
                      </div>
                      <div>
                        <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-1">Mastery Status</div>
                        <div className="text-lg font-black text-white uppercase tracking-widest">
                          {selectedLesson?.difficulty || 'Nivel Master'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VS Code Master Tool Section */}
        <div className="relative group mt-32 max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-sky-600 blur-[120px] opacity-10 group-hover:opacity-20 transition-all duration-1000" />
          <div className="relative p-12 md:p-20 rounded-[4rem] bg-[#050505] border border-white/5 text-center shadow-2xl overflow-hidden group/card">
            <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-sky-500 via-blue-500 to-transparent opacity-50" />

            <div className="max-w-2xl mx-auto">
              <div className="mb-12 inline-flex p-8 rounded-[3rem] bg-white/5 border border-white/10 group-hover/card:scale-110 transition-transform duration-700">
                <Windows className="w-20 h-20 text-sky-500 drop-shadow-[0_0_20px_rgba(142,45,226,0.5)]" />
              </div>

              <h3 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">
                TOOLS <span className="crystal-text">PRO</span>
              </h3>

              <p className="text-xl text-gray-400 mb-12 leading-relaxed font-medium">
                Descarga <span className="text-white font-bold">Visual Studio Code</span> optimizado y comienza a construir la web del mañana.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a
                  href="https://code.visualstudio.com/sha/download?build=stable&os=win32-x64-user"
                  className="group/btn relative px-14 py-6 bg-white text-black rounded-[2.5rem] font-black text-xl transition-all hover:scale-105 active:scale-95 shadow-[0_20px_60px_rgba(255,255,255,0.1)] overflow-hidden"
                >
                  <span className="relative z-10">DESCARGAR PARA WINDOWS</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-500 opacity-0 group-hover/btn:opacity-10 transition-opacity" />
                </a>
              </div>

              <div className="mt-12 flex items-center justify-center gap-8 border-t border-white/5 pt-12">
                {[
                  { label: 'Stable Build', icon: Sparkles },
                  { label: '64-bit Edition', icon: Target },
                  { label: 'Master Config', icon: Code2 }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-sky-400" />
                    <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
