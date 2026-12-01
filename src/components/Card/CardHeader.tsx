function CardHeader({ title, className }: { title: string; className?: string }) {

    return (
        <>
            <h2 className={className || "text-2xl font-semibold leading-tight sm:text-3xl"}>{title}</h2>
        </>
    )
}

export default CardHeader