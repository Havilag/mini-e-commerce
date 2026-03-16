// requerimientos:

// [x] Mostrar productos
// [x] Añadir al carrito
// [x] Mostrar carrito
// [x] Eliminar del carrito
// [x] Limpiar todo el ccarrito
// [x] Resumen de las compras
// [x] comprar



const productos = [
    {id: 1, name: "Laptop", price: 2300},
    {id: 2, name: "Mouse", price: 25},
    {id: 3, name: "Keyboard", price: 100 },
    {id: 4, name: "Monitor", price: 2700},
];

let cart = [];


function showProduct(){
    console.log("----Productos disponibles----");
    productos.forEach(productos => console.log(`${productos.id} - ${productos.name} - ${productos.price}`))
}

function addToCart(){
    const productoId = Number(prompt("Ingrese el ID del producto: "));
    const product = productos.find(product => product.id == productoId );

    if(!product){
        console.log("--- Producto no encontrado ---")
        return;
    }

    cart = [...cart, product];
    console.log(product.name + " ha sido agregado al carrito");
}

function showCart(){
    console.log("--- Tu carrito ---");

    if(cart.length == 0){
        console.log("-----Tu carrito esta vacio -----");
        return;
    }

    let total = 0;

    cart.forEach((product => {
        console.log(`${product.id} - ${product.name} - $${product.price}`);
        total = total + product.price;
    }));
    console.log("Total: ", total);
}

function removeFromCart(){
    console.log("--- Eliminar elemento del carrito ----");
    const removeproduct = Number(prompt("Ingrese el ID del producto que desea eliminar: "));


    const existe = cart.some(i => i.id == removeproduct);

    if(!existe){
        console.log("--- Error: El ID " + removeproduct + " no está en el carrito ---");
        return;
    }
    cart = cart.filter(item => item.id !== removeproduct);
    console.log("Producto eliminado con éxito");
    // console.log(cart);
    
    showCart();

}

function checkout(){
    console.log(" --- Realizar Compra ---");

    if(cart.length == 0){
        console.log("No hay elementos en el carrito");
        return;
    }
    console.log(" --- Resumen de Compra ---");
    showCart()

    const confirmacion = prompt("Desea proceder con la compra (si/no): ");
    if(confirmacion.toLowerCase() == "si"){
        cart = [];
        console.log("Compra realizada con exito");
    }
    else{
        console.log("Comprar cancelada");
    }
}

function startStore() {
    let running = true;

    while(running){
        const option = prompt(`
            1 - Ver productos
            2 - Agregar producto
            3 - Ver carrito
            4 - Eliminar el producto
            5 - Comprar
            6 - Salir del programa
            `);
        switch (option){
            case "1":
                showProduct();
                break;

            case "2":
                addToCart();
                break;
            
            case "3":
                showCart();
                break;
            
            case "4":
                removeFromCart();
                break;

            case "5":
                checkout();
                break;

            case "6":
                running = false;
                console.log("Gracias por comprar");
                break;

        }

        
    }
}
