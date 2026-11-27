function CardBody({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-w-0 flex-1 flex-col gap-4">
            {children}
        </div>
    )
}

export default CardBody