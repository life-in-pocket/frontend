

function CardShell({ children, onFormOpen }: { children: React.ReactNode; onFormOpen: () => void }) {
    return (
        <article onClick={onFormOpen} className="flex h-auto min-h-56 w-full flex-row items-center gap-6 rounded-2xl border-4 border-accent bg-sidebar p-6 shadow-lg">
            {children}
        </article>
    )
}

export default CardShell