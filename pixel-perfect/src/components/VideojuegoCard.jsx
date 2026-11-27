function VideojuegoCard({ juego }) {

    return (
        <article className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden animate-entrada">

            <img
                src={juego.imagen}
                alt={juego.nombre}
                className="w-full h-64 object-cover"
            />

            <div className="p-4">

                <h3 className="text-xl font-bold">
                    {juego.nombre}
                </h3>

                <p className="text-gray-500 dark:text-gray-300">
                    {juego.plataforma}
                </p>

                <p className="text-primary dark:text-secondary font-bold mt-2">
                    {juego.precio} €
                </p>

            </div>

        </article>
    )
}

export default VideojuegoCard