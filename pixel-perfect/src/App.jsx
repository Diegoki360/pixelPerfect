import Navbar from "./components/Navbar"

function App() {
    return (
        <div className="bg-gray-100 min-h-screen">

            <Navbar />

            <main>
                <section id="inicio">
                    <h2>Tu próxima aventura empieza aquí</h2>
                    <p>Descubre nuestra selección de videojuegos físicos.</p>
                    <a href="#catalogo">Explorar catálogo</a>
                </section>

                <section id="catalogo">
                    <h2>Juegos destacados</h2>
                </section>
            </main>

            <footer>
                <p>© 2026 Game Vault</p>
            </footer>

        </div>
    )
}

export default App