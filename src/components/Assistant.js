import React, { lazy, Suspense, useState, useRef } from "react";
const Guide = lazy(() => import("./Guide"));
export default function Assistant() {
  const dialog = useRef(null);
  const [opened, setOpened] = useState(false);
  return (
    <>
      <button
        className="ask-launch"
        aria-label="Ask Yahav AI"
        aria-haspopup="dialog"
        onClick={() => {
          setOpened(true);
          dialog.current.showModal();
        }}
      >
        <span aria-hidden="true">✦</span> <b>Ask Yahav AI</b>
      </button>
      <dialog
        ref={dialog}
        className="guide"
        aria-label="Ask Yahav AI"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="guide-body">
          {opened && (
            <Suspense fallback={<button onClick={() => dialog.current.close()}>Close</button>}>
              <Guide close={() => dialog.current.close()} />
            </Suspense>
          )}
        </div>
      </dialog>
    </>
  );
}
