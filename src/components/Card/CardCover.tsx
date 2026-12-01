

function CardCover({ image, title }: { image: string; title: string }) {

    return (
        <img
            src={image}
            alt={`Cover of ${title}`}
            className="h-auto w-32 shrink-0 rounded-xl object-cover sm:w-40"
        />
    )
}

export default CardCover