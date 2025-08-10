class Alumno{
    constructor(nombre, apellido, calificacion){
        this.nombre = nombre;
        this.apellido = apellido;
        this.calificacion = calificacion;
        this.estado = this.calificacion >= 60 ? "Aprobado": "Reprobado"
    }
}

function CrearEstudiante(){
    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const cali = document.getElementById("cal").value;

    let alu1 = new Alumno(nombre, apellido, cali);
    return alu1;
}


function agregarATabla(Alumno){
    let tabla = document.querySelector("#tabla tbody");

    let fila = document.createElement("tr");
    
    let col1 = document.createElement("th");
    let col2 = document.createElement("th");
    let col3 = document.createElement("th");
    let col4 = document.createElement("th");
    let col5 = document.createElement("th");

    let nFilas = tabla.rows.length;

    col1.textContent = nFilas+1;
    col2.textContent = Alumno.nombre;
    col3.textContent = Alumno.apellido;
    col4.textContent = Alumno.calificacion;
    col5.textContent = Alumno.estado;

    fila.appendChild(col1);
    fila.appendChild(col2);
    fila.appendChild(col3);
    fila.appendChild(col4);
    fila.appendChild(col5);

    tabla.appendChild(fila);
}

function guardarLocalStorage(alumno){
    let alumnos = JSON.parse(localStorage.getItem("alumnos") || "[]");
    alumnos.push(alumno);
    localStorage.setItem("alumnos", JSON.stringify(alumnos));
}

function cargarLocalStorage(){
    let alumnos = JSON.parse(localStorage.getItem("alumnos") || "[]");
    if(alumnos.length >0){
        for(let alumno of alumnos){
            agregarATabla(alumno);
        }
    }
}

function controlador(){
    event.preventDefault(); 
    let alumno = CrearEstudiante();
    agregarATabla(alumno);
    guardarLocalStorage(alumno)
}

document.getElementById("btnAgregar").addEventListener("click", controlador)