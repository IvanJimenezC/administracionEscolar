import { Alumno } from "./dto/alumno";
import { Direccion } from "./dto/direccion";
import { Grupo } from "./dto/grupo";
import { Materia } from "./dto/materia";
import { Ejercicios } from "./ejercicios";
import { Grado } from "./enum/grado-enum";
import { NombreMaterias } from "./enum/materias-enum";
import { Perro } from "./perro";

// console.log('Hello world');

// const fizz = new Ejercicios();
// fizz.fizzBuzz();

// const anagrama = new Ejercicios();
//anagrama.anagrama("cacao", "aereo");
// console.log(anagrama.anagrama("silent", "listen"));
// console.log(anagrama.anagrama("Halo", "Hola"));
// console.log(anagrama.anagrama("cacao", "canao"));



var grupo1 = new Grupo('001', 5, Grado.PRIMERO, "A");
var grupo2 = new Grupo('002', 5, Grado.PRIMERO, "B");
var grupo3 = new Grupo('003', 5, Grado.PRIMERO, "C");

// var grupo4 = new Grupo('001', 5, Grado.SEGUNDO, "A");


let nacimiento = new Date('1984-03-15');

var a1 = new Alumno('001', 'Ivan', 'Cortes', nacimiento);
var a2 = new Alumno('002', 'Juan', 'Correa', nacimiento);
var a3 = new Alumno('003', 'Rosa', 'Ramirez', nacimiento);
var a4 = new Alumno('004', 'Liliana', 'Rosas', nacimiento);

var a5 = new Alumno('005', 'Javier', 'Pasos', nacimiento);
var a6 = new Alumno('006', 'Ernesto', 'Elvampiro', nacimiento);
var a7 = new Alumno('007', 'Armenia', 'Collado', nacimiento);
var a8 = new Alumno('008', 'Juan', 'Osorio', nacimiento);

var a9 = new Alumno('009', 'Carlos', 'Tacho', nacimiento);
var a10 = new Alumno('010', 'Maria', 'Santos', nacimiento);
var a11 = new Alumno('011', 'Gege', 'Akutami', nacimiento);
var a12 = new Alumno('012', 'Yuji', 'Itadori', nacimiento);

var m1 = new Materia('01', NombreMaterias.ESPAÑOL, 10.0, 1);
var m2 = new Materia('02', NombreMaterias.FISICA, 9.0, 1);
var m3 = new Materia('03', NombreMaterias.HISTORIA, 10.0, 1);
var m4 = new Materia('04', NombreMaterias.MATEMATICAS, 6.02, 1);

var m5 = new Materia('01', NombreMaterias.ESPAÑOL, 8.5, 1);
var m6 = new Materia('02', NombreMaterias.FISICA, 9.0, 1);
var m7 = new Materia('03', NombreMaterias.HISTORIA, 7.0,1);
var m8 = new Materia('04', NombreMaterias.MATEMATICAS, 9.5, 1);

var m9 = new Materia('01', NombreMaterias.ESPAÑOL, 8.5, 1);
var m10 = new Materia('02', NombreMaterias.FISICA, 9.0, 1);
var m11 = new Materia('03', NombreMaterias.HISTORIA, 7.0,1);
var m12 = new Materia('04', NombreMaterias.MATEMATICAS, 6.02, 1);

var m13 = new Materia('01', NombreMaterias.ESPAÑOL, 8.5, 1);
var m14 = new Materia('02', NombreMaterias.FISICA, 9.0, 1);
var m15 = new Materia('03', NombreMaterias.HISTORIA, 7.0,1);
var m16 = new Materia('04', NombreMaterias.MATEMATICAS, 6.02, 1);

var m17 = new Materia('01', NombreMaterias.ESPAÑOL, 8.5, 1);
var m18 = new Materia('02', NombreMaterias.FISICA, 9.0, 1);
var m19 = new Materia('03', NombreMaterias.HISTORIA, 7.0,1);
var m20 = new Materia('04', NombreMaterias.MATEMATICAS, 6.02, 1);

var m21 = new Materia('01', NombreMaterias.ESPAÑOL, 8.5, 1);
var m22 = new Materia('02', NombreMaterias.FISICA, 9.0, 1);
var m23 = new Materia('03', NombreMaterias.HISTORIA, 7.0,1);
var m24 = new Materia('04', NombreMaterias.MATEMATICAS, 6.02, 1);

var m25 = new Materia('01', NombreMaterias.ESPAÑOL, 8.5, 1);
var m26 = new Materia('02', NombreMaterias.FISICA, 9.0, 1);
var m27 = new Materia('03', NombreMaterias.HISTORIA, 7.0,1);
var m28 = new Materia('04', NombreMaterias.MATEMATICAS, 6.02, 1);

var m29 = new Materia('01', NombreMaterias.ESPAÑOL, 8.5, 1);
var m30 = new Materia('02', NombreMaterias.FISICA, 9.0, 1);
var m31 = new Materia('03', NombreMaterias.HISTORIA, 7.0,1);
var m32 = new Materia('04', NombreMaterias.MATEMATICAS, 6.02, 1);

var m33 = new Materia('01', NombreMaterias.ESPAÑOL, 8.5, 1);
var m34 = new Materia('02', NombreMaterias.FISICA, 9.0, 1);
var m35 = new Materia('03', NombreMaterias.HISTORIA, 7.0,1);
var m36 = new Materia('04', NombreMaterias.MATEMATICAS, 6.02, 1);

var d1 = new Direccion("D01", "Direcccion Sur");



a1.agregarMaterias(m1);
a1.agregarMaterias(m2);
a1.agregarMaterias(m3);
a2.agregarMaterias(m4);

a2.agregarMaterias(m5);
a3.agregarMaterias(m6);
a3.agregarMaterias(m7);
a3.agregarMaterias(m8);

a4.agregarMaterias(m9);
a4.agregarMaterias(m10);
a4.agregarMaterias(m11);
a4.agregarMaterias(m12);


a5.agregarMaterias(m13);
a5.agregarMaterias(m14);
a5.agregarMaterias(m15);
a5.agregarMaterias(m16);

a6.agregarMaterias(m17);
a6.agregarMaterias(m18);
a6.agregarMaterias(m19);
a6.agregarMaterias(m20);

a7.agregarMaterias(m21);
a7.agregarMaterias(m22);
a7.agregarMaterias(m23);
a7.agregarMaterias(m24);

a8.agregarMaterias(m25);
a8.agregarMaterias(m26);
a8.agregarMaterias(m27);
a8.agregarMaterias(m28);

a9.agregarMaterias(m29);
a9.agregarMaterias(m30);
a9.agregarMaterias(m31);
a9.agregarMaterias(m32);

a10.agregarMaterias(m33);
a10.agregarMaterias(m34);
a10.agregarMaterias(m35);
a10.agregarMaterias(m36);



grupo1.inscribirAlumnos(a1);
grupo1.inscribirAlumnos(a2);
grupo1.inscribirAlumnos(a3);
grupo1.inscribirAlumnos(a4);


grupo2.inscribirAlumnos(a5);
grupo2.inscribirAlumnos(a6);
grupo2.inscribirAlumnos(a7);
grupo2.inscribirAlumnos(a8);

grupo3.inscribirAlumnos(a9);
grupo3.inscribirAlumnos(a10);



d1.agregarGrupo(grupo1);
d1.agregarGrupo(grupo2);
d1.agregarGrupo(grupo3);



// grupo1.listarAlumnos();

// grupo1.buscarAlumno('003');
// grupo1.buscarPos('002');
// grupo1.actualizarAlumno('002', a4);
// grupo1.bajaAlumno('0010');

// grupo1.listarAlumnos();

/*
console.log(
    'Datos del grupo: ' +
    'Clave: ' + grupo1.getClaveGrupo() + '\n' +
    'Horas a la semana: ' + grupo1.getHorasTotales() + '\n' 
    //TODO: PORQUE SE MUESTRA PRIMERO ESTA INFO??
    + 'Alumnos: ' + grupo1.mostrarAlumnos() 
);
*/


// console.log('Alumnos: ' + grupo1.mostrarAlumnos());
// a1.listarMaterias();
// a1.promedioPorGrado(2);
// a1.promedioGeneral();
// grupo1.mejorPromedioGeneral();
// grupo1.mejorPromedioPorGrado(1);

console.table(d1.promedioPorGrupo());
// console.log(grupo3.mostrarAlumnos());





