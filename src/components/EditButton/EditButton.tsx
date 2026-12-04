interface EditButtonProps {
  isEditing: boolean;
  onToggle: () => void;
  className?: string;
}

function EditButton({ isEditing, onToggle, className = "" }: EditButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isEditing ? "Stop editing" : "Enable editing"}
      aria-pressed={isEditing}
      className={`cursor-pointer rounded-lg p-2 transition-colors hover:text-blue-600 ${
        isEditing ? "text-gray-500" : "text-gray-100"
      } ${className}`}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    </button>
  );
}

export default EditButton;
