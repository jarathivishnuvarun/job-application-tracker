
import { useEffect, useRef } from "react";
import { Trash2, AlertTriangle, X } from "lucide-react";

export default function ConfirmDialog({
  isOpen,
  job,
  onConfirm,
  onCancel,
  isDeleting = false,
}) {
  const dialogRef = useRef(null);
  const cancelButtonRef = useRef(null);

  // Manage focus and prevent background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const previousElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    cancelButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;

      if (previousElement?.isConnected) {
        previousElement.focus();
      }
    };
  }, [isOpen]);

  // Handle Escape and keyboard focus
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isDeleting) {
        e.preventDefault();
        onCancel();
      }

      if (e.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll(
          "button:not([disabled])"
        );

        if (!buttons?.length) {
          e.preventDefault();
          dialogRef.current?.focus();
          return;
        }

        const firstButton = buttons[0];
        const lastButton = buttons[buttons.length - 1];

        if (!dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          firstButton.focus();
        } else if (
          e.shiftKey &&
          document.activeElement === firstButton
        ) {
          e.preventDefault();
          lastButton.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === lastButton
        ) {
          e.preventDefault();
          firstButton.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isDeleting, onCancel]);

  if (!isOpen || !job) return null;

  return (
    <div
      className="modal-overlay"
      onClick={() => {
        if (!isDeleting) onCancel();
      }}
    >
      <div
        className="confirm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-message"
        aria-busy={isDeleting}
        tabIndex={-1}
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="dialog-close"
          onClick={onCancel}
          disabled={isDeleting}
          aria-label="Close dialog"
        >
          <X size={20} />
        </button>

        <div className="dialog-icon">
          <AlertTriangle size={32} />
        </div>

        <h2
          id="confirm-dialog-title"
          className="dialog-title"
        >
          Delete Application?
        </h2>

        <p
          id="confirm-dialog-message"
          className="dialog-message"
        >
          Are you sure you want to delete the application for{" "}
          <strong>{job.company}</strong>?
        </p>

        <p className="dialog-warning">
          This action cannot be undone.
        </p>

        <div className="dialog-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isDeleting}
            ref={cancelButtonRef}
          >
            Cancel
          </button>

          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            <Trash2 size={16} />

            {isDeleting
              ? "Deleting..."
              : "Delete Application"}
          </button>
        </div>
      </div>
    </div>
  );
}
