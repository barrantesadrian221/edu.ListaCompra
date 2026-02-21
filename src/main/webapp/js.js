/**
 * 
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
		resultado = this.Coste * this.Cantidad;
		return resultado;

	}



}

let Id = math.random(1, 500);
class carrito {

	constructor() {
		this.Id = Id
		let listaProductos = [];


	}

	agregarProducto(Nombre, Coste) {


	}
	calcularTotal() {
		let totalCarrito = 0;

		for (let i = 0; i < this.listaProductos.length; i++) {
			totalCarrito += this.listaProductos[i].obtenerTotal();
		}


	}
escribirCarrito(){
	
}
}