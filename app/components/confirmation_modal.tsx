import { useEffect, useRef } from "react";

interface Props {
  id: string;
  loading?: boolean;
  onSave: () => void;
}

export function ConfirmationModal({ id, loading = false, onSave }: Props) {
  const modalRef = useRef<React.ElementRef<"s-modal"> | null>(null);

  useEffect(() => {
    const modal = modalRef.current;

    if (!modal) return;

    const handleShow = (event: Event) => {
      const target = event.currentTarget as HTMLElement;
      console.log("Modal shown", target.id);
    };

    const handleHide = (event: Event) => {
      const target = event.currentTarget as HTMLElement;
      console.log("Modal hidden", target.id);
    };

    modal.addEventListener("show", handleShow);
    modal.addEventListener("hide", handleHide);

    return () => {
      modal.removeEventListener("show", handleShow);
      modal.removeEventListener("hide", handleHide);
    };
  }, []);

  return (
    <s-modal ref={modalRef} id={id} heading="Operation confirmation">
      <s-stack gap="small">
        <s-banner
          tone="warning"
          heading="This operation will update product data directly on Shopify."
        >
          Please review all settings and preview the changes carefully before
          running the operation.
        </s-banner>

        <s-stack gap="small">
          <s-heading>Important</s-heading>
          <s-unordered-list>
            <s-list-item>
              <s-text>
                Ensure that the preview reflects the correct changes
              </s-text>
            </s-list-item>
            <s-list-item>
              <s-text>
                Avoid making manual product updates while the operation is
                running
              </s-text>
            </s-list-item>
            <s-list-item>
              <s-text>
                If the operation does not execute correctly, contact support
                before reverting any changes
              </s-text>
            </s-list-item>
          </s-unordered-list>
        </s-stack>
      </s-stack>

      <s-button slot="secondary-actions" commandFor={id} command="--hide">
        Cancel
      </s-button>

      <s-button
        slot="primary-action"
        variant="primary"
        loading={loading}
        disabled={loading}
        onClick={onSave}
      >
        Save
      </s-button>
    </s-modal>
  );
}
