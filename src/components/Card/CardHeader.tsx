function CardHeader({ title }: { title: string }) {

    return (
        <>
            <h2 className="text-2xl font-semibold leading-tight sm:text-3xl">{title}</h2>
        </>
    )
}

export default CardHeader