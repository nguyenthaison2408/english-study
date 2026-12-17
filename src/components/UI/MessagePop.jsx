import { useEffect, useState } from "react";
import "./MessagePop.scss";

// Keep the entry on the message itself so later replies never replay old bubbles.
export default function MessagePop({
  as: Tag = "article",
  children,
  className = "",
  animate = true,
  seen,
  messageKey,
  origin = "left",
  ...props
}) {
  const [fresh] = useState(() => animate && (!seen || !seen.has(messageKey)));
  useEffect(() => {
    seen?.add(messageKey);
  }, [seen, messageKey]);
  return (
    <Tag
      {...props}
      className={`${className}${fresh ? " message-pop" : ""}`}
      style={{ transformOrigin: `bottom ${origin}` }}
    >
      {children}
    </Tag>
  );
}
