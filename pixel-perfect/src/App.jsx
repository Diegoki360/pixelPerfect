import { useState } from "react"
import Navbar from "./components/NavBar"
import VideojuegoCard from "./components/VideojuegoCard"

import tienda from "./tienda.webp"
import mario from "./mario.webp"
import zelda from "./zelda.jpg"
import metroid from "./metroid.jpg"

const juegos = [
    {
        id: 1,
        nombre: "Zelda: Breath of the Wild",
        plataforma: "Nintendo Switch",
        precio: 49.99,
        imagen: zelda
    },
    {
        id: 2,
        nombre: "Super Mario Odyssey",
        plataforma: "Nintendo Switch",
        precio: 39.99,
        imagen: mario
    },
    {
        id: 3,
        nombre: "Metroid Dread",
        plataforma: "Nintendo Switch",
        precio: 44.99,
        imagen: metroid
    }
]

function App() {

    const [darkMode, setDarkMode] = useState(false)

    return (
        <div className={darkMode ? "dark" : ""}>

            <div className="bg-gray-100 dark:bg-gray-950 text-black dark:text-white min-h-screen">

                <Navbar
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                />

                <main>

                    <section
                        id="inicio"
                        className="flex flex-col md:flex-row items-center gap-8 p-8 bg-gray-900 text-white"
                    >

                        <div className="w-full md:w-1/2 animate-entrada">

                            <h2 className="text-3xl md:text-5xl font-bold">
                                Tu próxima aventura empieza aquí
                            </h2>

                            <p className="mt-4 text-gray-300">
                                Descubre nuestra selección de videojuegos físicos.
                            </p>

                            <a
                                href="#catalogo"
                                className="inline-block mt-6 bg-primary px-6 py-3 rounded-lg hover:bg-red-800 transition-colors"
                            >
                                Explorar catálogo
                            </a>

                        </div>

                        <img
                            src={tienda}
                            alt="Tienda de videojuegos"
                            className="w-full md:w-1/2 rounded-lg"
                        />

                    </section>

                    <section id="catalogo" className="p-8">

                        <h2 className="text-3xl font-bold mb-6">
                            Juegos destacados
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                            {juegos.map(juego => (
                                <VideojuegoCard
                                    key={juego.id}
                                    juego={juego}
                                />
                            ))}

                        </div>

                    </section>

                </main>

                <footer className="bg-gray-900 text-white p-6 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="font-bold text-xl">
                        Game Vault
                    </p>

                    <p className="text-gray-400 text-sm">
                        © 2026 Game Vault. Todos los derechos reservados.
                    </p>

                    <a href="#inicio" className="hover:text-secondary">
                        Volver arriba
                    </a>

                </footer>

            </div>

        </div>
    )
}

export default App