import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import EnquiryForm from './EnquiryForm';

/**
 * Native top-layer modal dialog opened whenever a user clicks an Enquiry option.
 * Follows modern <dialog> light-dismiss, inert handling, and scroll containment rules.
 */
const EnquiryModal = () => {
  const dialogRef = useRef(null);
  const {
    isEnquiryModalOpen,
    modalProduct,
    modalAmount,
    enquiryItems,
    closeEnquiryModal,
  } = useEnquiry();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isEnquiryModalOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => {
        const firstInput = dialog.querySelector('input[name="name"]');
        firstInput?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isEnquiryModalOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      closeEnquiryModal();
    };

    dialog.addEventListener('close', handleClose);

    // Fallback light-dismiss for browsers without native closedby="any" (e.g., Safari)
    let cleanupBackdrop = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (cleanupBackdrop) cleanupBackdrop();
    };
  }, [closeEnquiryModal]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="enquiry-dialog-title"
      className="m-auto w-[calc(100vw-2rem)] max-w-2xl max-h-[90dvh] bg-[#EEEDE7] text-[#183E33] border border-[#183E33]/25 p-0 shadow-[0_24px_60px_rgba(24,62,51,0.28)]"
    >
      <div className="border-b border-[#183E33]/20 px-6 sm:px-8 py-4 flex items-start justify-between gap-4 bg-[#F3F2EC]">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#183E33]/70 font-semibold block">
            B2B EXPORT QUOTATION
          </span>
          <h1
            id="enquiry-dialog-title"
            className="font-serif text-2xl sm:text-[28px] text-[#183E33] font-normal mt-0.5 leading-tight"
          >
            Medicine Enquiry
          </h1>
        </div>

        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close enquiry dialog"
          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#183E33]/25 hover:border-[#183E33] hover:bg-[#183E33]/5 text-[#183E33] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183E33]"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="px-6 sm:px-8 py-5 overflow-y-auto max-h-[calc(90dvh-84px)]">
        <EnquiryForm
          headingId="enquiry-dialog-title"
          selectedProduct={modalProduct}
          initialAmount={modalAmount}
          enquiryItems={enquiryItems}
          compact
        />
      </div>
    </dialog>
  );
};

export default EnquiryModal;
