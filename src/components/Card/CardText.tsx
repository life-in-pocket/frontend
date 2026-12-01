function CardText({ description }: { description: string }) {

    return (
        <>
            <p className="text-xl text-light/80">{description}</p>
        </>
    )
}

export default CardText