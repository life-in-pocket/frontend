import BlockForm from "../../components/BlockForm/BlockForm"

interface CreateBookFormProps {
    onSave: () => void
}
function CreateBookForm({onSave}: CreateBookFormProps) {
    return (
        <>
            <BlockForm onClose={onClose} onSubmit={handleSubmit} title="Create New Block" buttons buttonName="Cancel">

            </BlockForm>
        </>
    )
}

export default CreateBookForm