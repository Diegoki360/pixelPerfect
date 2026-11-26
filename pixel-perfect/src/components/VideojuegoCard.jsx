function VideojuegoCard({ juego }) {
    return (
        <article className="bg-white rounded-lg shadow-md overflow-hidden">

            <img
                src={juego.imagen}
                alt={juego.nombre}
                className="w-full h-64 object-cover"
            />

            <div className="p-4">
                <h3 className="text-xl font-bold">
                    {juego.nombre}
                </h3>

                <p className="text-gray-500">
                    {juego.plataforma}
                </p>

                <p className="text-primary font-bold mt-2">
                    {juego.precio} €
                </p>
            </div>

        </article>
    )
}

export default VideojuegoCard