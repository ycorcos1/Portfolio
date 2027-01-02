import React, { lazy, Suspense, useRef, useState } from "react";
const Lab = lazy(() => import("./Lab"));
export default function SecretTitle() {
  const modal = useRef(null);
  const [visible, setVisible] = useState(false);
  function close() {
    modal.current.close();
  }
  return (
    <>
      <h1 aria-label="Yahav Corcos">
        Yahav Corcos
        <button
          className="secret-dot"
          aria-label="Secret arcade"
          aria-haspopup="dialog"
          onClick={() => {
            setVisible(true);
            modal.current.showModal();
          }}
        >
          .
        </button>
      </h1>
      <dialog
        className="lab-dialog"
        aria-label="Secret arcade"
        ref={modal}
        onClose={() => setVisible(false)}
      >
        {visible && (
          <Suspense
            fallback={
              <button className="action" onClick={close}>
                Close
              </button>
            }
          >
            <Lab exit={close} />
          </Suspense>
        )}
      </dialog>
    </>
  );
}
