import RouteBoundary from "./RouteBoundary";
import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
const Lab = lazy(() => import("./Lab"));
export default function SecretTitle() {
  const pressed = useRef(false);
  useEffect(() => {
    const reset = () => {
      pressed.current = false;
    };
    document.addEventListener("pointerdown", reset, true);
    return () => document.removeEventListener("pointerdown", reset, true);
  }, []);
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
          onPointerDown={() => {
            pressed.current = true;
          }}
          onPointerLeave={() => {
            pressed.current = false;
          }}
          onPointerCancel={() => {
            pressed.current = false;
          }}
          onClick={(event) => {
            // A portrait gesture can move this button under the released finger.
            if (event.detail !== 0 && !pressed.current) return;
            pressed.current = false;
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
          <RouteBoundary
            fallback={
              <div role="alert">
                <p>This feature couldn’t load. Reload the page to try again.</p>
                <button onClick={close}>Close</button>
              </div>
            }
          >
            <Suspense
              fallback={
                <button className="action" onClick={close}>
                  Close
                </button>
              }
            >
              <Lab exit={close} />
            </Suspense>
          </RouteBoundary>
        )}
      </dialog>
    </>
  );
}
