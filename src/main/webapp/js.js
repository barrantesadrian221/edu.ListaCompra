/**
 * CODIGO DE LOGICA DE LISTA DE LA COMPRA
 * El paso extra no ha sido realizado 
 * AVISO: Algunos metodos complejos buscados y estudiados por inteligencia artificial (Mayormente en guardarMemoria y cargar)
 * junto a complejidad de css(como th,td,#total-final y .tabla1 > div) meramente por estetica
 */




class producto {
	constructor(Nombre, Coste) {
		this.Nombre = Nombre;
		this.Cantidad = 1;
		this.Coste = Coste;
	}

	aumentarCantidad() {
		this.Cantidad++;
	}

	obtenerTotal() {
		return this.Coste * this.Cantidad;
	}
}

class carrito {
	constructor() {
		this.Id = Math.floor(Math.random() * 500) + 1;
		this.listaProductos = [];
	}

	agregarProducto(Nombre, Coste) {
		let productoExistente = this.listaProductos.find(p => p.Nombre === Nombre);

		if (!productoExistente) {
			let nuevoProducto = new producto(Nombre, Coste);
			this.listaProductos.push(nuevoProducto);
		} else {
			productoExistente.aumentarCantidad();
		}

		this.guardarEnMemoria();
		this.escribirCarrito();
	}

	calcularTotal() {
		let totalCarrito = 0;
		for (let i = 0; i < this.listaProductos.length; i++) {
			totalCarrito += this.listaProductos[i].obtenerTotal();
		}
		return totalCarrito;
	}

	escribirCarrito() {
		let tabla = document.getElementById("cuerpo-tabla");
		tabla.innerHTML = "";

		this.listaProductos.forEach(producto => {
			let fila = document.createElement("tr");

			let celda1 = document.createElement("td");
			let celda2 = document.createElement("td");
			let celda3 = document.createElement("td");
			let celda4 = document.createElement("td");

			celda1.textContent = producto.Nombre;
			celda2.textContent = producto.Cantidad;
			celda3.textContent = producto.obtenerTotal().toFixed(2) + "€";
			celda4.textContent = "-";

			fila.appendChild(celda1);
			fila.appendChild(celda2);
			fila.appendChild(celda3);
			fila.appendChild(celda4);

			tabla.appendChild(fila);
		});

		let TotalFinal = document.getElementById("total-final");
			TotalFinal.textContent = this.calcularTotal().toFixed(2) + "€";

	}

	guardarEnMemoria() {
		localStorage.setItem("carrito_compra", JSON.stringify(this.listaProductos));
	}

	cargarDeMemoria() {
		let datos = localStorage.getItem("carrito_compra");
		if (datos) {
			let listaTemporal = JSON.parse(datos);
			this.listaProductos = listaTemporal.map(obj => {
				let p = new producto(obj.Nombre, obj.Coste);
				p.Cantidad = obj.Cantidad;
				return p;
			});
			this.escribirCarrito();
		}
	}
}

let miCarrito = new carrito();
miCarrito.cargarDeMemoria();

const productosArray = [
	["Manzana", 0.50],
	["Leche", 1.20],
	["Pan", 0.20],
	["Cafe", 3.40]
];

let botones = [
	document.getElementById("b_manzana"),
	document.getElementById("b_leche"),
	document.getElementById("b_pan"),
	document.getElementById("b_cafe")
];

for (let i = 0; i < botones.length; i++) {
	if (botones[i]) {
		botones[i].dataset.nombre = productosArray[i][0];
		botones[i].dataset.coste = productosArray[i][1];

		botones[i].addEventListener('click', (e) => {
			let nombreProducto = e.target.dataset.nombre;
			let costeProducto = Number(e.target.dataset.coste);
			miCarrito.agregarProducto(nombreProducto, costeProducto);
		});
	}
}