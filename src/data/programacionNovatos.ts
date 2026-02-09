// ============================================
// PROGRAMACIÓN PARA NOVATOS
// Curso completo de HTML, CSS y JavaScript
// ============================================

export interface Lesson {
  id: string;
  title: string;
  description: string;
  language: 'html' | 'css' | 'javascript';
  difficulty: 'principiante' | 'intermedio' | 'avanzado';
  theory: string;
  code: string;
  exercises: { task: string; hint?: string }[];
}

export const lessons: Lesson[] = [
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
<ul> - Lista desordenada (viñetas)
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
  // CSS LESSONS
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
  // JAVASCRIPT LESSONS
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
