import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';

const Modal = () => {
  const { modals, closeModal } = useUIStore();

  useEffect(() => {
    // Prevent body scroll when modal is open
    if (modals.some(m => m.isOpen)) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [modals]);

  return (
    <>
      {modals.map((modal) => (
        modal.isOpen && (
          <div
            key={modal.id}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => closeModal(modal.id)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" />

            {/* Modal Content */}
            <div
              className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto transform transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              {modal.title && (
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900">{modal.title}</h3>
                  <button
                    onClick={() => closeModal(modal.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              )}

              {/* Content */}
              <div className="p-6">
                {modal.content}
              </div>
            </div>
          </div>
        )
      ))}
    </>
  );
};

export default Modal;
