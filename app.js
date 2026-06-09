const contenedor = document.getElementById('contenedorPisos');

const departamentos = {

"1001":{
nombre:"Juan Pérez",
telefono:"59171234567",
alquiler:3500,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:3816.15,
estado:"verde"
},

"1002":{
nombre:"María López",
telefono:"59171234567",
alquiler:3500,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:3816.15,
estado:"rojo"
},

"1003":{
nombre:"Carlos Silva",
telefono:"59171234567",
alquiler:3500,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:3816.15,
estado:"verde"
},

"1004":{
nombre:"Ana Martínez",
telefono:"59171234567",
alquiler:3500,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:3816.15,
estado:"rojo"
},

"901":{
nombre:"Elena Gómez",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"rojo"
},

"902":{
nombre:"Jorge Quiroga",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"rojo"
},

"903":{
nombre:"Sofía Rocha",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"rojo"
},

"904":{
nombre:"Raúl Mendoza",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"verde"
},

"801":{
nombre:"Lucía Fernández",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"verde"
},

"802":{
nombre:"Marcos Ticona",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"rojo"
},

"803":{
nombre:"Ramiro Vaca",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"verde"
},

"804":{
nombre:"Gabriel Orozco",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"verde"
},

"701":{
nombre:"Patricia Soto",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"rojo"
},

"702":{
nombre:"Daniela Alarcón",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"verde"
},

"703":{
nombre:"Hugo Benítez",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"verde"
},

"704":{
nombre:"Clara Méndez",
telefono:"59171234567",
alquiler:2200,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2516.15,
estado:"verde"
},

"601":{
nombre:"Ricardo Flores",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"verde"
},

"602":{
nombre:"Sonia Vargas",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"rojo"
},

"603":{
nombre:"Fernando Choque",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"rojo"
},

"604":{
nombre:"Beatriz Gutiérrez",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"rojo"
},

"501":{
nombre:"Mario Mamani",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"rojo"
},

"502":{
nombre:"Alicia Quispe",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"rojo"
},

"503":{
nombre:"Roberto Condori",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"verde"
},

"504":{
nombre:"Teresa Apaza",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"verde"
},

"401":{
nombre:"René Copa",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"verde"
},

"402":{
nombre:"Janet Alanoca",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"verde"
},

"403":{
nombre:"Walter Cruz",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"verde"
},

"404":{
nombre:"Rosario Tarqui",
telefono:"59171234567",
alquiler:1800,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:2116.15,
estado:"verde"
},

"301":{
nombre:"Edgar Calle",
telefono:"59171234567",
alquiler:1400,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1716.15,
estado:"verde"
},

"302":{
nombre:"Martha Machaca",
telefono:"59171234567",
alquiler:1400,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1716.15,
estado:"verde"
},

"303":{
nombre:"Wilson Limachi",
telefono:"59171234567",
alquiler:1400,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1716.15,
estado:"verde"
},

"304":{
nombre:"Silvia Poma",
telefono:"59171234567",
alquiler:1400,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1716.15,
estado:"verde"
},

"201":{
nombre:"Gonzalo Yana",
telefono:"59171234567",
alquiler:1400,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1716.15,
estado:"rojo"
},

"202":{
nombre:"Paola Canaviri",
telefono:"59171234567",
alquiler:1400,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1716.15,
estado:"rojo"
},

"203":{
nombre:"Víctor Hugo Flores",
telefono:"59171234567",
alquiler:1400,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1716.15,
estado:"rojo"
},

"204":{
nombre:"Nancy Coaquira",
telefono:"59171234567",
alquiler:1400,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1716.15,
estado:"rojo"
},

"101":{
nombre:"Javier Loza",
telefono:"59171234567",
alquiler:1000,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1316.15,
estado:"rojo"
},

"102":{
nombre:"Gladys Chambi",
telefono:"59171234567",
alquiler:1000,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1316.15,
estado:"verde"
},

"103":{
nombre:"Oscar Tintaya",
telefono:"59171234567",
alquiler:1000,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1316.15,
estado:"rojo"
},

"104":{
nombre:"Miriam Catacora",
telefono:"59171234567",
alquiler:1000,
mantenimiento:100,
limpieza:50,
seguridad:80,
agua:24.325,
electricidad:61.825,
total:1316.15,
estado:"verde"
}

};

for(let piso = 10; piso >= 1; piso--){

let divPiso = document.createElement('div');
divPiso.className = 'piso';

let fila = document.createElement('div');
fila.className = 'fila-deptos';

for(let depto = 1; depto <= 4; depto++){

let id = piso === 10
? `100${depto}`
: `${piso}0${depto}`;

let boton = document.createElement('button');

boton.innerText = id;

let estado = departamentos[id]?.estado || "verde";

boton.className = `btn-depto ${estado}`;

boton.onclick = () => mostrarDetalle(id);

fila.appendChild(boton);
}

divPiso.appendChild(fila);

contenedor.appendChild(divPiso);
}

function mostrarDetalle(id){

let data = departamentos[id];

document.getElementById('tituloDepto')
.innerText = `Depto ${id}`;

if(data){

document.getElementById('nombreInquilino')
.innerText = data.nombre;

document.getElementById('telefono')
.innerText = data.telefono;

document.getElementById('alquiler')
.innerText = `${data.alquiler} Bs.`;

document.getElementById('mantenimiento')
.innerText = `${data.mantenimiento} Bs.`;

document.getElementById('limpieza')
.innerText = `${data.limpieza} Bs.`;

document.getElementById('total')
.innerText = `${data.total} Bs.`;

}else{

document.getElementById('nombreInquilino')
.innerText = 'Sin datos';

document.getElementById('telefono')
.innerText = '-';

document.getElementById('alquiler')
.innerText = '0 Bs.';

document.getElementById('mantenimiento')
.innerText = '0 Bs.';

document.getElementById('limpieza')
.innerText = '0 Bs.';

document.getElementById('total')
.innerText = '0 Bs.';
}
}