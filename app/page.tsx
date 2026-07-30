import Image from "next/image";
import Producto from "./components/Producto";

export default function Home() {
  return (
    <main className="min-h-screen bg-pink-50">


      {/* Portada */}
      <section className="bg-gradient-to-b from-pink-200 to-pink-50 py-16">

        <div className="max-w-6xl mx-auto px-6 text-center">


          <div className="flex justify-center mb-6">

            <Image
              src="/images/logo.jpeg"
              alt="Deliciuss Frutilandia"
              width={220}
              height={220}
              className="rounded-full shadow-xl"
            />

          </div>



          <h1 className="text-5xl md:text-7xl font-extrabold text-pink-700">

            Deliciuss Frutilandia 🍓

          </h1>



          <p className="mt-6 text-xl text-gray-800 font-medium">

            Amor en cada bocado ❤️

          </p>



          <p className="mt-4 max-w-2xl mx-auto text-gray-700">

            Disfruta waffles y frutillas con crema preparados al momento,
            con Nutella, salsas y tus toppings favoritos.

          </p>




          <div className="flex justify-center gap-4 mt-8">


            <a
              href="#productos"
              className="rounded-full bg-pink-600 px-8 py-4 text-lg font-bold text-white shadow-lg hover:bg-pink-700"
            >

              Ver productos 🍓

            </a>




            <a
              href="#pedido"
              className="rounded-full bg-green-600 px-8 py-4 text-lg font-bold text-white shadow-lg hover:bg-green-700"
            >

              Pedir ahora 💬

            </a>


          </div>



        </div>

      </section>





      {/* Productos */}

      <section
        id="productos"
        className="max-w-6xl mx-auto py-16 px-6"
      >


        <h2 className="text-4xl font-bold text-center text-pink-700 mb-12">

          Nuestros Productos 🍓

        </h2>




        <div className="grid gap-8 md:grid-cols-2">





          <div className="rounded-3xl bg-white p-6 shadow-lg hover:scale-105 transition">


            <Image
              src="/images/waffles.jpeg"
              alt="Waffle especial"
              width={400}
              height={300}
              className="rounded-3xl"
            />


            <h3 className="mt-5 text-2xl font-bold">

              🧇 Waffle Especial

            </h3>


            <p className="mt-3 text-gray-600">

              Waffle con Nutella o salsa, crema, frutas a elección y 2 toppings incluidos.

            </p>


            <p className="mt-5 text-2xl font-bold text-pink-600">

              $4.500

            </p>


          </div>







          <div className="rounded-3xl bg-white p-6 shadow-lg hover:scale-105 transition">


            <Image
              src="/images/frutillas.jpeg"
              alt="Frutillas con crema"
              width={400}
              height={300}
              className="rounded-3xl"
            />


            <h3 className="mt-5 text-2xl font-bold">

              🍓 Frutillas con crema

            </h3>



            <p className="mt-3 text-gray-600">

              Tamaños chico, mediano y grande con Nutella o salsa, además de toppings incluidos.

            </p>



            <p className="mt-5 text-2xl font-bold text-pink-600">

              Desde $2.000

            </p>



          </div>



        </div>


      </section>

      {/* Toppings */}

      <section className="bg-white py-16">

        <div className="max-w-6xl mx-auto px-6">


          <h2 className="text-4xl font-bold text-center text-pink-700 mb-10">

            Elige tus toppings favoritos 🍫✨

          </h2>



          <p className="text-center text-gray-600 mb-10">

            Todos nuestros productos incluyen 2 toppings a elección.

          </p>




          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">


            {[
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

            ].map((topping) => (


              <div
                key={topping}
                className="bg-pink-50 rounded-2xl p-4 text-center shadow hover:scale-105 transition"
              >

                <p className="font-bold text-gray-800">

                  {topping}

                </p>


              </div>


            ))}


          </div>


        </div>

      </section>

      {/* Salsas */}

      <section className="bg-pink-50 py-16">

        <div className="max-w-6xl mx-auto px-6">


          <h2 className="text-4xl font-bold text-center text-pink-700 mb-10">

            Salsas disponibles 🍯✨

          </h2>



          <p className="text-center text-gray-600 mb-10">

            Elige tu combinación favorita para acompañar nuestros postres.

          </p>




          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">


            {[
              "🍓 Frambuesa",
              "🍫 Chocolate",
              "🥛 Leche condensada",
              "🍯 Manjar",
              "🍮 Caramelo"

            ].map((salsa) => (


              <div
                key={salsa}
                className="bg-white rounded-2xl p-5 text-center shadow-lg hover:scale-105 transition"
              >


                <p className="text-lg font-bold text-gray-800">

                  {salsa}

                </p>


              </div>


            ))}


          </div>


        </div>

      </section>


      {/* Cómo comprar */}

      <section className="bg-white py-16">

        <div className="max-w-5xl mx-auto px-6">


          <h2 className="text-4xl font-bold text-center text-pink-700 mb-10">

            ¿Cómo comprar? 🍓

          </h2>



          <div className="grid md:grid-cols-4 gap-6">


            <div className="bg-pink-50 p-6 rounded-3xl text-center shadow">

              <h3 className="text-2xl">
                1️⃣
              </h3>

              <p className="font-bold mt-3">
                Elige tu producto
              </p>

              <p className="text-gray-600 mt-2">
                Selecciona waffle o frutillas con crema.
              </p>

            </div>



            <div className="bg-pink-50 p-6 rounded-3xl text-center shadow">

              <h3 className="text-2xl">
                2️⃣
              </h3>

              <p className="font-bold mt-3">
                Personaliza
              </p>

              <p className="text-gray-600 mt-2">
                Agrega salsas, frutas y toppings.
              </p>

            </div>




            <div className="bg-pink-50 p-6 rounded-3xl text-center shadow">

              <h3 className="text-2xl">
                3️⃣
              </h3>

              <p className="font-bold mt-3">
                Completa tus datos
              </p>

              <p className="text-gray-600 mt-2">
                Indica retiro o despacho.
              </p>

            </div>




            <div className="bg-pink-50 p-6 rounded-3xl text-center shadow">

              <h3 className="text-2xl">
                4️⃣
              </h3>

              <p className="font-bold mt-3">
                Confirma por WhatsApp
              </p>

              <p className="text-gray-600 mt-2">
                Recibe la confirmación de tu pedido.
              </p>

            </div>


          </div>


        </div>

      </section>

      {/* Constructor */}

      <section
        id="pedido"
        className="max-w-4xl mx-auto px-6 py-16"
      >

        <Producto />

      </section>



      {/* Información del negocio */}

      <section className="bg-pink-100 py-12">

        <div className="max-w-4xl mx-auto px-6 text-center">


          <h2 className="text-3xl font-bold text-pink-700">

            Información 🍓

          </h2>


          <div className="mt-6 space-y-3 text-gray-800">


            <p>
              🕒 Horario de atención:
            </p>


            <p className="font-bold">
              Lunes a Domingo
              <br />
              18:00 - 22:00 hrs
            </p>


            <div className="flex flex-col md:flex-row justify-center gap-4 mt-5">


              <a
                href="https://www.instagram.com/deliciuss.frutilandiaa_/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition"
              >
                📸 Instagram
              </a>



              <a
                href="https://www.tiktok.com/@deliciusss.frutilandia_"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition"
              >
                🎵 TikTok
              </a>


            </div>


          </div>


        </div>

      </section>


      {/* Footer */}

      <section className="bg-pink-600 py-10 text-center text-white">


        <h2 className="text-3xl font-bold">

          Gracias por elegir Deliciuss Frutilandia 🍓

        </h2>



        <p className="mt-3">

          Pedidos personalizados por WhatsApp 💬

        </p>


      </section>



    </main>
  );
}