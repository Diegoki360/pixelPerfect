function Navbar({ darkMode, setDarkMode }) {

    return (
        <header className="bg-primary dark:bg-gray-950 text-white p-4 flex flex-wrap justify-between items-center gap-4">
            <h1 className="text-2xl font-bold">
                Game Vault
            </h1>

            <nav className="flex gap-4 items-center">

                <a href="#inicio">Inicio</a>

                <a href="#catalogo">Juegos</a>

                <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="bg-gray-800 p-2 rounded-lg"
                    aria-label="Cambiar tema"
                >
                    {darkMode ? "☀️" : "🌙"}
                </button>

            </nav>

        </header>
    )
}

export default Navbar