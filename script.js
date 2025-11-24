// ejercicio 3
const ex3=()=> {
    boton.addEventListener ("click",() => {
        document.getElementsByTagName("p")[0].textContent= "Texto cambiado";
    });
}
// ejercicio 4
const ex4=()=> {
    let cambiado = false;
    const p = document.getElementsByTagName("p")[0];
    if (cambiado) {
        p.textContent = "Texto original";
    } else {
        p.textContent = "Texto cambiado";
    }
    cambiado = !cambiado;
}
// ejercicio 5
const ex5=()=> {
    boton.addEventListener ("click",() => {
        document.body.classList.toggle("oscuro");
    });
}
// ejercicio 6
const ex6=()=> {
    const menos = document.getElementById("menos");
    const mas = document.getElementById("mas");
    const contador = document.getElementById("contador");
    const mensaje = document.getElementById("mensaje");

    let valor = 0;
    mas.addEventListener("click", () => {
        valor++;
        contador.textContent = valor;
        mensaje.textContent = ""; 
    });
    menos.addEventListener("click", () => {
        if (valor > 0) {
            valor--;
            contador.textContent = valor;
            mensaje.textContent = "";
        } else {
            mensaje.textContent = "No puede bajar de 0";
        }
    });
}
// ejercicio 7
const ex7=()=> {
    const input = document.getElementById("texto");
    const agregar = document.getElementById("agregar");
    const borrar = document.getElementById("borrar");
    const lista = document.getElementById("lista");

    agregar.addEventListener("click", () => {
        const texto = input.value.trim();
        if (texto === "") return; 
        const li = document.createElement("li");
        li.textContent = texto;
        lista.appendChild(li);
        input.value = ""; 
    });

    borrar.addEventListener("click", () => {
        const ultimo = lista.lastElementChild;
        if (ultimo) {
            ultimo.remove();
        }
    });
}
// ejercicio 8
const ex8=()=> {
    const form = document.getElementById("formulario");
    const nombre = document.getElementById("nombre");
    const correo = document.getElementById("correo");

    const errNombre = document.getElementById("error-nombre");
    const errCorreo = document.getElementById("error-correo");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); 
        errNombre.innerHTML = "";
        errCorreo.innerHTML = "";

        let valido = true;

        if (nombre.value.trim() === "") {
            const span = document.createElement("span");
            span.textContent = "El nombre no puede estar vacío.";
            span.style.color = "red";
            errNombre.appendChild(span);
            valido = false;
        }
        if (correo.value.trim() === "") {
            const span = document.createElement("span");
            span.textContent = "El correo no puede estar vacío.";
            span.style.color = "red";
            errCorreo.appendChild(span);
            valido = false;
        }
        if (valido) {
            alert("Formulario válido");
        }
    });
}
// ejercicio 9
const ex9=()=> {
    const grande = document.getElementById("imagen-grande");
    const miniaturas = document.querySelectorAll(".thumb");

    miniaturas.forEach(img => {
        img.addEventListener("click", () => {
            grande.src = img.src;       
            grande.alt = img.alt || ""; 
        });
    });
}
// ejercicio 10
const ex10=()=> {
    const productos = [
        { nombre: "Laptop", precio: 3500 },
        { nombre: "Mouse", precio: 80 },
    ];
    const boton = document.getElementById("generar");
    const contenedor = document.getElementById("tabla-container");

    boton.addEventListener("click", () => {
        contenedor.innerHTML = ""; 
        const tabla = document.createElement("table");
        tabla.border = "1";

        const thead = document.createElement("thead");
        const filaHead = document.createElement("tr");
        ["Nombre", "Precio"].forEach(titulo => {
            const th = document.createElement("th");
            th.textContent = titulo;
            filaHead.appendChild(th);
        });
        thead.appendChild(filaHead);
        tabla.appendChild(thead);
        const tbody = document.createElement("tbody");

        productos.forEach(prod => {
            const tr = document.createElement("tr");
            const tdNombre = document.createElement("td");
            tdNombre.textContent = prod.nombre;
            const tdPrecio = document.createElement("td");
            tdPrecio.textContent = prod.precio;
            tr.appendChild(tdNombre);
            tr.appendChild(tdPrecio);
            tbody.appendChild(tr);
        });
        tabla.appendChild(tbody);
        contenedor.appendChild(tabla);
    });
}
// ejercicio 11
const ex11=()=> {
    document.getElementById("lista").addEventListener("click",(elemento)=> {
        if (elemento.tagName==="LI") {
            elemento.targetremove();
        }
    });
}
// ejercicio 12
const ex12=()=> {
    mover.addEventListener("click", () => {
        cuadro.classList.add("mover");
    });
    reset.addEventListener("click", () => {
        cuadro.classList.remove("mover");
    });
}
// ejercicio 13
const ex13=()=> {
    const form = document.querySelector("#form");
    const nombreInput = document.querySelector("#nombre");
    const edadInput = document.querySelector("#edad");
    const tbody = document.querySelector("#tbody");
    let editando = null; 
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = nombreInput.value.trim();
        const edad = edadInput.value.trim();
        if (!nombre || !edad) return;
            if (editando) {
                editando.querySelector(".td-nombre").textContent = nombre;
                editando.querySelector(".td-edad").textContent = edad;
                editando = null;
            } else {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td class="td-nombre">${nombre}</td>
                    <td class="td-edad">${edad}</td>
                    <td>
                    <button class="editar">Editar</button>
                    <button class="eliminar">Eliminar</button>
                    </td>
                `;
                tbody.appendChild(tr);
            }
            form.reset();
        });
        tbody.addEventListener("click", (e) => {
        const btn = e.target;
        if (btn.classList.contains("eliminar")) {
            btn.closest("tr").remove();
        }
        if (btn.classList.contains("editar")) {
            const fila = btn.closest("tr");
            const nombre = fila.querySelector(".td-nombre").textContent;
            const edad = fila.querySelector(".td-edad").textContent;
            nombreInput.value = nombre;
            edadInput.value = edad;
            editando = fila; 
        }
    });
}
// ejercicio 14
const ex14=()=> {
    const persona = {nombre:"Antonio", edad:16,ciudad:"Arequipa"};
    const jsonPersona = JSON.stringify(persona);
    console.log(jsonPersona);
}
// ejercicio 15
const ex15=()=> {
    const cadena = '{"nombre":"Deyla","edad":20,"ciudad":"Lima"}';
    const objeto = JSON.parse(cadena);
    document.getElementById("info").textContent = objeto.nombre;
}
// ejercicio 16
const ex16=()=> {
    const productos=[
        {nombre:"chocolate", precio:4.50},
        {nombre:"pan", precio:3.50},
        {nombre:"mermelada", precio:5.30},
    ];
    const jsonProductos = JSON.stringify(productos);
    const objeto = JSON.parse(jsonProductos);
    const ul = document.createElement("ul");
    productosObj.forEach(p => {
        const li = document.createElement("li");
        li.textContent = p.nombre;
        ul.appendChild(li);
    });
    document.body.appendChild(ul);
}
// ejercicio 17 
const ex17=()=> {
    const usuario = {nombre:"Antonio",correo:"aMalque@gmail.com",rol:"administrador"};
    const jsonUsuario = JSON.stringify(usuario);
    localStorage.setItem("usuario",jsonUsuario);
    const datos = JSON.parse(localStorage.getItem("usuario"));
    const p = document.createElement("p");
    document.createElement("p").textContent = `Usuario: ${datos.nombre}, Correo: ${datos.correo}, Rol: ${datos.rol}`;
    document.body.appendChild(p);
}
// ejercicio 18
const ex18=()=> {
    const libros = [
        {nombre:"Cien años de soledad",autor:"Gabriel Garcia Marquez"},
        {nombre:"El principito",autor:"Saint-Exupery"},
        {nombre:"Conversacion en la catedral",autor:"Mario Vargas Llosa"},
    ]
    const jsonLibros = JSON.stringify(libros);
    const listaLibros = JSON.parse(jsonLibros);
    const tabla = document.createElement("table");
    tabla.border = "1";
    const header = document.createElement("tr");
    header.innerHTML = "<th>Título</th><th>Autor</th>";
    tabla.appendChild(header);
    listaLibros.forEach(libro => {
        const fila = document.createElement("tr");
        fila.innerHTML = `<td>${libro.titulo}</td><td>${libro.autor}</td>`;
        tabla.appendChild(fila);
    });
    document.body.appendChild(tabla);
}
// ejercicio 19
const ex19=()=> {
    const jsonPersona = `{"nombre": "Lucía","edad": 20,"ciudad": "Lima"}`;
    const persona = JSON.parse(jsonPersona);
    persona.edad = 21;
    const jsonActualizado = JSON.stringify(persona);
    console.log(jsonActualizado);
}
// ejercicio 20
const ex20=()=> {
    const boton = document.getElementById("guardar");
    boton.addEventListener("click", () => {
        const nombre = document.getElementById("nombre").value;
        const usuario = { nombre: nombre };
        const jsonUsuario = JSON.stringify(usuario);
        console.log(jsonUsuario);
    });
}
// ejercicio 21
const ex21=()=> {
    const jsonTareas = `[
        { "titulo": "Comprar pan", "completada": true },
        { "titulo": "Hacer tarea", "completada": false },
        { "titulo": "Lavar ropa", "completada": true }
    ]`;
    const tareas = JSON.parse(jsonTareas);
    const cont = document.getElementById("tareas");
    const ul = document.createElement("ul");
    tareas.forEach(t => {
        const li = document.createElement("li");
        li.textContent = t.titulo;
        if (t.completada) {
            li.style.color = "green";
        } else {
            li.style.color = "red";
        }
        ul.appendChild(li);
    });
    cont.appendChild(ul);
}
// ejercicio 22
const ex22=()=> {
    const guardado = localStorage.getItem("perfil");
    if (guardado) {
        mostrarPerfil(JSON.parse(guardado));
    }
    const form = document.getElementById("perfilForm");
    form.addEventListener("submit", (e) => {
    e.preventDefault();
    const perfil = {
        nombre: document.getElementById("nombre").value,
        edad: document.getElementById("edad").value,
        pais: document.getElementById("pais").value
    };
    localStorage.setItem("perfil", JSON.stringify(perfil));
    mostrarPerfil(perfil); 
    });
    function mostrarPerfil(perfil) {
        const div = document.getElementById("perfilGuardado");
    div.innerHTML = `
        <h3>Perfil guardado</h3>
        <p><strong>Nombre:</strong> ${perfil.nombre}</p>
        <p><strong>Edad:</strong> ${perfil.edad}</p>
        <p><strong>País:</strong> ${perfil.pais}</p>
    `;
    }
}