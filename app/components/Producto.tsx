"use client";

import { useState } from "react";

export default function Producto() {

    const frutas = [
        "Kiwi",
        "Frutilla",
        "Durazno",
        "Plátano"
    ];


    const toppings = [
        "Mini marshmallows",
        "Chips",
        "Chocolate Verona blanco",
        "Chipsitas de colores y chocolate",
        "Almendras confitadas",
        "Coco rallado",
        "Oreo",
        "Crapulitos",
        "Chubi",
        "Gusanitos ácidos"
    ];


    const salsas = [
        "Frambuesa",
        "Chocolate",
        "Leche condensada",
        "Manjar",
        "Caramelo"
    ];



    // PRODUCTO

    const [producto, setProducto] =
        useState("Waffle");



    // WAFFLE

    const [baseWaffle, setBaseWaffle] =
        useState("Nutella");

    const [salsaBaseWaffle, setSalsaBaseWaffle] =
        useState("");

    const [salsaArribaWaffle, setSalsaArribaWaffle] =
        useState("");



    // FRUTILLAS

    const [vaso, setVaso] =
        useState("Chico");

    const [baseFrutilla, setBaseFrutilla] =
        useState("Nutella");

    const [salsaAlrededor, setSalsaAlrededor] =
        useState("");

    const [salsaArribaFrutilla, setSalsaArribaFrutilla] =
        useState("");



    // EXTRAS

    const [frutasSeleccionadas, setFrutasSeleccionadas] =
        useState<string[]>([]);


    const [toppingsSeleccionados, setToppingsSeleccionados] =
        useState<string[]>([]);



    // CARRITO

    const [carrito, setCarrito] =
        useState<any[]>([]);



    // ENTREGA

    const [tipoEntrega, setTipoEntrega] =
        useState("Retiro");


    const [comuna, setComuna] =
        useState("San Bernardo");

    const [nombreCliente, setNombreCliente] =
        useState("");

    const [direccion, setDireccion] =
        useState("");

    const [telefono, setTelefono] =
        useState("");



    const preciosDelivery: any = {

        "San Bernardo": 2000,

        "El Bosque": 3000,

        "La Cisterna": 3000,

        "La Pintana": 3000,

        "Calera de Tango": 3000,

        "Otra comuna": 0

    };



    const costoDelivery =
        tipoEntrega === "Despacho"
            ? preciosDelivery[comuna]
            : 0;
    function seleccionarFruta(fruta: string) {

        if (frutasSeleccionadas.includes(fruta)) {

            setFrutasSeleccionadas(
                frutasSeleccionadas.filter(
                    f => f !== fruta
                )
            );

        } else if (frutasSeleccionadas.length < 2) {

            setFrutasSeleccionadas([
                ...frutasSeleccionadas,
                fruta
            ]);

        }

    }





    function seleccionarTopping(topping: string) {

        if (toppingsSeleccionados.includes(topping)) {

            setToppingsSeleccionados(
                toppingsSeleccionados.filter(
                    t => t !== topping
                )
            );

        } else if (toppingsSeleccionados.length < 2) {

            setToppingsSeleccionados([
                ...toppingsSeleccionados,
                topping
            ]);

        }

    }





    function precioFrutillas() {


        if (vaso === "Chico")
            return baseFrutilla === "Nutella" ? 3000 : 2000;


        if (vaso === "Mediano")
            return baseFrutilla === "Nutella" ? 4000 : 3000;


        return baseFrutilla === "Nutella" ? 5000 : 4000;

    }


    function eliminarProducto(index: number) {

        setCarrito(
            carrito.filter((_, i) => i !== index)
        );

    }


    function vaciarCarrito() {

        setCarrito([]);

    }



    function agregarCarrito() {



        if (toppingsSeleccionados.length !== 2) {

            alert("Debes seleccionar 2 toppings");

            return;

        }




        let pedido;



        if (producto === "Waffle") {


            pedido = {

                nombre: "🧇 Waffle Especial",

                precio: 4500,


                detalle:
                    `Base: ${baseWaffle}
${baseWaffle === "Salsa" ? "Salsa base: " + salsaBaseWaffle : ""}
Salsa arriba: ${salsaArribaWaffle}
Crema incluida
Frutas: ${frutasSeleccionadas.join(", ")}
Toppings: ${toppingsSeleccionados.join(", ")}`

            };



        } else {


            pedido = {


                nombre: `🍓 Frutillas con crema ${vaso}`,


                precio: precioFrutillas(),


                detalle:
                    `Base: ${baseFrutilla}
${baseFrutilla === "Salsa" ? "Salsa alrededor: " + salsaAlrededor : ""}
Salsa arriba: ${salsaArribaFrutilla}
Toppings: ${toppingsSeleccionados.join(", ")}`


            };


        }



        setCarrito([

            ...carrito,

            pedido

        ]);

        setFrutasSeleccionadas([]);
        setToppingsSeleccionados([]);

        setSalsaBaseWaffle("");
        setSalsaArribaWaffle("");

        setSalsaAlrededor("");
        setSalsaArribaFrutilla("");


    }






    const subtotal = carrito.reduce(

        (sum, item) => sum + Number(item.precio),

        0

    );



    const total = Number(subtotal) + Number(costoDelivery);





    const mensaje = carrito.map(item =>

        `🍓 PRODUCTO:
${item.nombre}

📝 Detalle:
${item.detalle}

💰 Precio:
$${item.precio}`

    ).join("\n\n");
    return (

        <div className="bg-white p-6 rounded-3xl shadow-lg text-black">

            <h1 className="text-3xl font-bold text-pink-700">
                Arma tu pedido 🍓
            </h1>


            <select
                className="border p-3 rounded-xl w-full mt-5 bg-white"
                value={producto}
                onChange={(e) => setProducto(e.target.value)}
            >

                <option value="Waffle">
                    🧇 Waffle
                </option>

                <option value="Frutillas con crema">
                    🍓 Frutillas con crema
                </option>

            </select>





            {producto === "Waffle" && (

                <>

                    <h3 className="font-bold mt-5">
                        Base del waffle
                    </h3>


                    <div className="grid grid-cols-2 gap-3">

                        {["Nutella", "Salsa"].map(item => (

                            <button
                                key={item}
                                onClick={() => setBaseWaffle(item)}
                                className={`border p-3 rounded-xl ${baseWaffle === item
                                    ? "bg-pink-600 text-white"
                                    : "bg-white"
                                    }`}
                            >

                                {item}

                            </button>

                        ))}

                    </div>




                    {baseWaffle === "Salsa" && (

                        <select
                            className="border p-3 rounded-xl w-full mt-4 bg-white"
                            value={salsaBaseWaffle}
                            onChange={(e) => setSalsaBaseWaffle(e.target.value)}
                        >

                            <option value="">
                                Salsa base
                            </option>

                            {salsas.map(s => (

                                <option
                                    key={s}
                                    value={s}
                                >
                                    {s}
                                </option>

                            ))}

                        </select>

                    )}





                    <h3 className="font-bold mt-5">
                        Salsa arriba del waffle 🍯
                    </h3>


                    <select
                        className="border p-3 rounded-xl w-full bg-white"
                        value={salsaArribaWaffle}
                        onChange={(e) => setSalsaArribaWaffle(e.target.value)}
                    >

                        <option value="">
                            Selecciona salsa
                        </option>


                        {salsas.map(s => (

                            <option
                                key={s}
                                value={s}
                            >
                                {s}
                            </option>

                        ))}

                    </select>





                    <h3 className="font-bold mt-5">
                        Frutas (elige 2)
                    </h3>


                    <div className="grid grid-cols-2 gap-2">

                        {frutas.map(fruta => (

                            <button
                                key={fruta}
                                onClick={() => seleccionarFruta(fruta)}
                                className={`border p-2 rounded-xl ${frutasSeleccionadas.includes(fruta)
                                    ? "bg-pink-600 text-white"
                                    : "bg-white"
                                    }`}
                            >

                                {fruta}

                            </button>

                        ))}

                    </div>


                </>

            )}







            {producto === "Frutillas con crema" && (

                <>


                    <h3 className="font-bold mt-5">
                        Tamaño del vaso
                    </h3>


                    <div className="grid grid-cols-3 gap-2">

                        {["Chico", "Mediano", "Grande"].map(t => (

                            <button
                                key={t}
                                onClick={() => setVaso(t)}
                                className={`border p-2 rounded-xl ${vaso === t
                                    ? "bg-pink-600 text-white"
                                    : "bg-white"
                                    }`}
                            >

                                {t}

                            </button>

                        ))}

                    </div>





                    <h3 className="font-bold mt-5">
                        Base
                    </h3>


                    <div className="grid grid-cols-2 gap-3">

                        {["Nutella", "Salsa"].map(b => (

                            <button
                                key={b}
                                onClick={() => setBaseFrutilla(b)}
                                className={`border p-3 rounded-xl ${baseFrutilla === b
                                    ? "bg-pink-600 text-white"
                                    : "bg-white"
                                    }`}
                            >

                                {b}

                            </button>

                        ))}

                    </div>





                    {baseFrutilla === "Salsa" && (

                        <select
                            className="border p-3 rounded-xl w-full mt-4 bg-white"
                            value={salsaAlrededor}
                            onChange={(e) => setSalsaAlrededor(e.target.value)}
                        >

                            <option value="">
                                Salsa alrededor
                            </option>


                            {salsas.map(s => (

                                <option
                                    key={s}
                                    value={s}
                                >
                                    {s}
                                </option>

                            ))}

                        </select>

                    )}






                    <h3 className="font-bold mt-5">
                        Salsa arriba del vaso 🍯
                    </h3>


                    <select
                        className="border p-3 rounded-xl w-full bg-white"
                        value={salsaArribaFrutilla}
                        onChange={(e) => setSalsaArribaFrutilla(e.target.value)}
                    >

                        <option value="">
                            Selecciona salsa
                        </option>


                        {salsas.map(s => (

                            <option
                                key={s}
                                value={s}
                            >
                                {s}
                            </option>

                        ))}

                    </select>


                </>

            )}






            <h3 className="font-bold mt-5">
                Toppings (elige 2)
            </h3>


            <div className="grid grid-cols-2 gap-2">

                {toppings.map(t => (

                    <button
                        key={t}
                        onClick={() => seleccionarTopping(t)}
                        className={`border p-2 rounded-xl text-sm ${toppingsSeleccionados.includes(t)
                            ? "bg-pink-600 text-white"
                            : "bg-white"
                            }`}
                    >

                        {t}

                    </button>

                ))}

            </div>





            <h3 className="font-bold mt-6">
                Método de entrega 🚚
            </h3>


            <div className="grid grid-cols-2 gap-3">

                <button
                    onClick={() => setTipoEntrega("Retiro")}
                    className={`border p-3 rounded-xl ${tipoEntrega === "Retiro"
                        ? "bg-pink-600 text-white"
                        : "bg-white"
                        }`}
                >

                    🏠 Retiro

                </button>


                <button
                    onClick={() => setTipoEntrega("Despacho")}
                    className={`border p-3 rounded-xl ${tipoEntrega === "Despacho"
                        ? "bg-pink-600 text-white"
                        : "bg-white"
                        }`}
                >

                    🚚 Despacho

                </button>

            </div>





            {tipoEntrega === "Despacho" && (

                <select
                    className="border p-3 rounded-xl w-full mt-4 bg-white"
                    value={comuna}
                    onChange={(e) => setComuna(e.target.value)}
                >

                    {Object.keys(preciosDelivery).map(c => (

                        <option
                            key={c}
                            value={c}
                        >
                            {c} - ${preciosDelivery[c]}
                        </option>

                    ))}

                </select>


            )}
            {tipoEntrega === "Despacho" && (

                <>

                    <input
                        className="border p-3 rounded-xl w-full mt-3 bg-white"
                        placeholder="Nombre del cliente"
                        value={nombreCliente}
                        onChange={(e) => setNombreCliente(e.target.value)}
                    />


                    <input
                        className="border p-3 rounded-xl w-full mt-3 bg-white"
                        placeholder="Dirección de entrega"
                        value={direccion}
                        onChange={(e) => setDireccion(e.target.value)}
                    />


                    <input
                        className="border p-3 rounded-xl w-full mt-3 bg-white"
                        placeholder="Teléfono de contacto"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                    />

                </>

            )}



            <button
                onClick={agregarCarrito}
                className="mt-6 w-full bg-green-600 text-white p-4 rounded-full font-bold"
            >

                Agregar al carrito 🛒

            </button>






            <h2 className="text-2xl font-bold mt-8">
                Carrito
            </h2>



            {carrito.map((item, index) => (

                <div
                    key={index}
                    className="border rounded-2xl p-4 mt-4 bg-pink-50"
                >

                    <h3 className="text-xl font-bold text-pink-700">
                        {item.nombre}
                    </h3>


                    <p className="whitespace-pre-line text-gray-700 mt-3">
                        {item.detalle}
                    </p>



                    <div className="flex justify-between items-center mt-4">


                        <span className="font-bold text-xl">
                            ${item.precio}
                        </span>



                        <button
                            onClick={() => eliminarProducto(index)}
                            className="bg-red-500 text-white px-4 py-2 rounded-full"
                        >

                            ❌ Eliminar

                        </button>


                    </div>


                </div>

            ))}

            {carrito.length > 0 && (

                <button
                    onClick={vaciarCarrito}
                    className="mt-5 w-full bg-gray-800 text-white p-3 rounded-full font-bold"
                >

                    🗑️ Vaciar carrito

                </button>

            )}


            <h2 className="text-xl font-bold mt-5">
                Total productos: ${subtotal}
            </h2>


            <h2 className="text-xl font-bold">
                Delivery: ${costoDelivery}
            </h2>


            <h2 className="text-2xl font-bold">
                Total final: ${total}
            </h2>





            <a
                href={`https://wa.me/56973208359?text=${encodeURIComponent(
                    `🍓 DELICIUSS FRUTILANDIA

🛒 PEDIDO:

${mensaje}

━━━━━━━━━━━━━━

🚚 ENTREGA:
${tipoEntrega}

${tipoEntrega === "Despacho"
                        ?
                        `👤 CLIENTE:

Nombre:
${nombreCliente}

📍 DIRECCIÓN:
${direccion}

🏙️ COMUNA:
${comuna}

📞 TELÉFONO:
${telefono}

🚚 DELIVERY:
$${costoDelivery}`
                        :
                        `🏠 Retiro en local`
                    }

━━━━━━━━━━━━━━

💰 TOTAL FINAL:
$${total}

Gracias por preferir Deliciuss Frutilandia 🍓❤️`
                )}`}
                target="_blank"
                className="block text-center mt-5 bg-green-600 text-white p-4 rounded-full font-bold"
            >
                Enviar pedido WhatsApp 📲
            </a>
        </div>

    );

}