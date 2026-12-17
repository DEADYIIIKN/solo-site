import type { ReactNode } from "react";

export function VerticalServiceLink({ children }: { children: ReactNode }) {
  return (
    <a className="home-service-link" href="/services/vertical-video">
      {children}
    </a>
  );
}

export function ServicePointText({ text }: { text: string }) {
  const label = "рекламные ролики";
  const index = text.indexOf(label);
  if (index < 0) return <>{text}</>;

  return (
    <>
      {text.slice(0, index)}
      <a className="home-service-link" href="/services/reklamnye-roliki">
        {label}
      </a>
      {text.slice(index + label.length)}
    </>
  );
}
