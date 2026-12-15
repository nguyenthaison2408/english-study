import { useEffect, useRef, useState } from "react";
import {
  Paperclip,
  Download,
  X,
  FileText,
  Image,
  LoaderCircle,
} from "lucide-react";
import {
  ACCEPTED_FILES,
  uploadAttachment,
  fetchAttachment,
  fileSize,
} from "../../services/attachmentService";

export function AttachmentPicker({
  files,
  onChange,
  scope,
  recipient,
  disabled = false,
  onBusyChange,
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const input = useRef(null);
  const select = async (e) => {
    const selected = [...e.target.files];
    e.target.value = "";
    if (!selected.length) return;
    if (files.length + selected.length > 3) {
      setError("Tối đa 3 tệp cho mỗi lần gửi.");
      return;
    }
    setPending(true);
    onBusyChange?.(true);
    setError("");
    const next = [...files];
    try {
      for (const file of selected)
        next.push(await uploadAttachment(file, scope, recipient));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Chưa tải được tệp. Hãy thử lại.",
      );
    } finally {
      onChange(next);
      setPending(false);
      onBusyChange?.(false);
    }
  };
  return (
    <div className="attachment-picker">
      <input
        ref={input}
        className="visually-hidden"
        tabIndex={-1}
        type="file"
        multiple
        accept={ACCEPTED_FILES}
        aria-label={
          scope === "chat" ? "Chọn tệp gửi trong chat" : "Chọn tệp cho bài viết"
        }
        onChange={select}
        disabled={disabled || pending || files.length >= 3}
      />
      <button
        type="button"
        className="attachment-pick"
        disabled={disabled || pending || files.length >= 3}
        onClick={() => input.current?.click()}
      >
        {pending ? <LoaderCircle size={18} /> : <Paperclip size={18} />}
        <span>{pending ? "Đang tải tệp…" : "Đính kèm tệp"}</span>
      </button>
      {scope === "post" && (
        <small>Ảnh, PDF, tài liệu hoặc audio · tối đa 3 tệp, 5 MB/tệp</small>
      )}
      <div className="attachment-selection">
        {files.map((file) => (
          <span key={file.id}>
            <FileText size={15} />
            <span title={file.name}>{file.name}</span>
            <small>{fileSize(file.size)}</small>
            <button
              type="button"
              disabled={disabled || pending}
              aria-label={"Bỏ tệp " + file.name}
              onClick={() => onChange(files.filter((f) => f.id !== file.id))}
            >
              <X size={15} />
            </button>
          </span>
        ))}
      </div>
      {error && (
        <p role="alert" className="attachment-error">
          {error}
        </p>
      )}
    </div>
  );
}
function Attachment({ file }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const { id, mime } = file;
  const image = mime?.startsWith("image/");
  useEffect(() => {
    let alive = true,
      objectUrl;
    if (image) {
      fetchAttachment({ id, mime })
        .then((blob) => {
          objectUrl = URL.createObjectURL(blob);
          if (alive) setUrl(objectUrl);
        })
        .catch(() => {
          if (alive) setError("Chưa tải được ảnh.");
        });
    }
    return () => {
      alive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [id, mime, image]);
  const download = async () => {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const blob = await fetchAttachment(file),
        href = URL.createObjectURL(blob),
        a = document.createElement("a");
      a.href = href;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(href), 1000);
    } catch {
      setError("Chưa tải được tệp. Bấm tải xuống để thử lại.");
    } finally {
      setPending(false);
    }
  };
  return (
    <div className={"attachment-card " + (image ? "is-image" : "")}>
      {image && url && <img src={url} alt={file.name} loading="lazy" />}
      <button
        type="button"
        onClick={download}
        disabled={pending}
        className="attachment-download"
        aria-label={"Tải tệp " + file.name}
      >
        {image ? <Image size={18} /> : <FileText size={19} />}
        <span>
          <strong title={file.name}>{file.name}</strong>
          <small>{fileSize(file.size)}</small>
        </span>
        {pending ? <LoaderCircle size={17} /> : <Download size={17} />}
      </button>
      {error && (
        <p role="alert" className="attachment-error">
          {error}
        </p>
      )}
    </div>
  );
}
export default function Attachments({ files = [] }) {
  return files.length ? (
    <div className="attachment-list">
      {files.map((file) => (
        <Attachment file={file} key={file.id} />
      ))}
    </div>
  ) : null;
}
