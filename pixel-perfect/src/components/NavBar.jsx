function Navbar() {
    return (
        <header className="bg-primary text-white p-4 flex justify-between items-center">

            <h1 className="text-2xl font-bold">
                Game Vault
            </h1>

            <nav className="flex gap-4">
                <a href="#inicio">Inicio</a>
                <a href="#catalogo">Juegos</a>
            </nav>

        </header>
    )
}

export default Navbar