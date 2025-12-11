import React, { useMemo } from "react";

function Section({ section }) {
  const { title, items } = useMemo(() => {
    const title = section.heading || section.header || "";
    const items = section.bullets || section.points || [];
    return { title, items };
  }, [section]);

  if (!items.length) return null;

  return (
    <div className="mt-6">
      {title ? (
        <h3 className="text-base font-semibold text-white">{title}</h3>
      ) : null}
      <ul className="mt-2 space-y-2 text-text/90 list-disc pl-5">
        {items.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

export default Section;
