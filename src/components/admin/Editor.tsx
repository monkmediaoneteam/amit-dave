"use client";

import { Children, memo, type ReactElement, type ReactNode, useCallback, useEffect, useState, useTransition } from "react";
import { resetDoc, saveDoc, uploadImage } from "@/app/admin/actions";
import { blank, type Schema, STATUSES } from "@/lib/schema";

/**
 * One generic editor for every content document. It walks the document's
 * schema: text becomes inputs, status tags become a select, pictures get an
 * upload button, lists can be added to, reordered and trimmed.
 */

type Path = (string | number)[];
type Json = unknown;

const LABELS: Record<string, string> = {
  src: "Picture",
  image: "Picture",
  alt: "Picture description (for screen readers)",
  position: "Focus point (e.g. center, right center, 70% 30%)",
  ratio: "Shape (width / height)",
  brief: "What this picture should show",
  status: "Status",
  yearStatus: "Status of the year",
  glossStatus: "Status of the explanation",
  note: "Note: what needs confirming",
  fallback: "Wording for the live site while this is CONFIRM",
  href: "Link",
  url: "Link",
  n: "Number",
  org: "Organisation",
  orgId: "Organisation id",
  cta: "Button",
  sub: "Supporting line",
  consentOnFile: "Consent on file (required before it is shown)",
  evidenceUrl: "Evidence link",
};
const LONG = new Set(["text", "body", "line", "note", "fallback", "summary", "quote", "standfirst", "description", "gloss", "caption", "footnote"]);

const humanize = (k: string) =>
  LABELS[k] ??
  k
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/ ([A-Z])/g, (_, c: string) => ` ${c.toLowerCase()}`);

function setAt(root: Json, path: Path, value: Json): Json {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(root)) {
    const copy = root.slice();
    copy[head as number] = setAt(copy[head as number], rest, value);
    return copy;
  }
  const obj = (root ?? {}) as Record<string, Json>;
  return { ...obj, [head]: setAt(obj[head as string], rest, value) };
}

/** A short title for a list entry, taken from its most descriptive field. */
function entryTitle(v: Json, i: number): string {
  if (typeof v === "string") return v || `Entry ${i + 1}`;
  if (v && typeof v === "object") {
    const o = v as Record<string, Json>;
    for (const k of ["title", "heading", "label", "name", "role", "outlet", "headline", "figure", "group", "text", "quote"]) {
      if (typeof o[k] === "string" && o[k]) return (o[k] as string).replaceAll("**", "").slice(0, 70);
    }
  }
  return `Entry ${i + 1}`;
}

/** Shrinks a large photo in the browser before upload, so pages stay fast and uploads stay small. */
async function prepare(file: File): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size < 900_000) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.86));
    return blob && blob.type === "image/webp" ? blob : file;
  } catch {
    return file;
  }
}

function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <div className="ad-image">
      {value ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" />
      ) : (
        <span className="ad-image-empty">No picture yet</span>
      )}
      <div className="ad-image-side">
        <label className="ad-btn">
          {busy ? "Uploading…" : value ? "Replace picture" : "Upload picture"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            disabled={busy}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              setBusy(true);
              setError("");
              const body = new FormData();
              body.append("file", await prepare(file), "upload");
              const res = await uploadImage(body).catch(() => ({ ok: false as const, message: "The upload failed." }));
              setBusy(false);
              if (res.ok) onChange(res.url);
              else setError(res.message);
            }}
          />
        </label>
        {value ? (
          <button type="button" className="ad-link" onClick={() => onChange("")}>
            Remove
          </button>
        ) : null}
        <input
          className="ad-input"
          aria-label="Picture address"
          placeholder="or a path, e.g. /images/campus.jpg"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {error ? <p className="ad-error">{error}</p> : null}
      </div>
    </div>
  );
}

function FieldImpl({
  schema,
  value,
  name,
  path,
  set,
}: {
  schema: Schema;
  value: Json;
  name: string;
  path: Path;
  set: (path: Path, v: Json) => void;
}): ReactElement {
  const id = `f-${path.join("-")}`;
  const label = humanize(name);

  if (schema.t === "string") {
    const v = typeof value === "string" ? value : "";
    if (name === "src" || name === "image") {
      return (
        <div className="ad-field">
          <span className="ad-label">{label}</span>
          <ImageField value={v} onChange={(x) => set(path, x)} />
        </div>
      );
    }
    if (schema.options) {
      const isStatus = schema.options === STATUSES || schema.options.includes("CONFIRM");
      return (
        <div className="ad-field" data-narrow="">
          <label className="ad-label" htmlFor={id}>
            {label}
          </label>
          <select id={id} className="ad-input" data-status={isStatus ? v : undefined} value={v} onChange={(e) => set(path, e.target.value)}>
            {schema.options.map((o) => (
              <option key={o} value={o}>
                {isStatus ? { VERIFIED: "VERIFIED (shown)", CLIENT: "CLIENT (shown)", CONFIRM: "CONFIRM (hidden on live site)" }[o] : o}
              </option>
            ))}
          </select>
        </div>
      );
    }
    const long = LONG.has(name) || v.length > 70;
    return (
      <div className="ad-field">
        <label className="ad-label" htmlFor={id}>
          {label}
        </label>
        {long ? (
          <textarea id={id} className="ad-input" rows={Math.min(8, Math.max(2, Math.ceil(v.length / 90)))} value={v} onChange={(e) => set(path, e.target.value)} />
        ) : (
          <input id={id} className="ad-input" value={v} onChange={(e) => set(path, e.target.value)} />
        )}
      </div>
    );
  }

  if (schema.t === "boolean") {
    return (
      <label className="ad-check">
        <input type="checkbox" checked={value === true} onChange={(e) => set(path, e.target.checked)} /> {label}
      </label>
    );
  }

  if (schema.t === "number") {
    return (
      <div className="ad-field" data-narrow="">
        <label className="ad-label" htmlFor={id}>
          {label}
        </label>
        <input id={id} type="number" className="ad-input" value={typeof value === "number" ? value : 0} onChange={(e) => set(path, Number(e.target.value) || 0)} />
      </div>
    );
  }

  if (schema.t === "array") {
    const items = Array.isArray(value) ? value : [];
    const el = schema.el;
    const move = (i: number, by: number) => {
      const j = i + by;
      if (j < 0 || j >= items.length) return;
      const copy = items.slice();
      [copy[i], copy[j]] = [copy[j], copy[i]];
      set(path, copy);
    };
    const tools = (i: number) => (
      <span className="ad-tools">
        <button type="button" className="ad-icon" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)}>
          ↑
        </button>
        <button type="button" className="ad-icon" aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)}>
          ↓
        </button>
        <button type="button" className="ad-icon" data-danger="" aria-label="Remove" onClick={() => set(path, items.filter((_, k) => k !== i))}>
          ×
        </button>
      </span>
    );
    return (
      <fieldset className="ad-list">
        <legend>
          {label} <small>({items.length})</small>
        </legend>
        {items.map((item, i) =>
          el && el.t === "object" ? (
            <Lazy key={i} className="ad-entry">
              <summary>
                <span>{entryTitle(item, i)}</span>
                {typeof (item as Record<string, Json>)?.status === "string" ? (
                  <em data-status={(item as Record<string, string>).status}>{(item as Record<string, string>).status}</em>
                ) : null}
                {tools(i)}
              </summary>
              <div className="ad-entry-body">
                <Field schema={el} value={item} name="" path={[...path, i]} set={set} />
              </div>
            </Lazy>
          ) : (
            <div key={i} className="ad-row">
              <input className="ad-input" aria-label={`${label} ${i + 1}`} value={typeof item === "string" ? item : ""} onChange={(e) => set([...path, i], e.target.value)} />
              {tools(i)}
            </div>
          ),
        )}
        {el ? (
          <button type="button" className="ad-btn" data-quiet="" onClick={() => set(path, [...items, blank(el)])}>
            + Add
          </button>
        ) : null}
      </fieldset>
    );
  }

  // object
  const obj = (value ?? {}) as Record<string, Json>;
  const fields = Object.entries(schema.keys).map(([k, s]) => (
    <Field key={k} schema={s} value={obj[k]} name={k} path={[...path, k]} set={set} />
  ));
  if (!name) return <div className="ad-grid">{fields}</div>;
  return (
    <fieldset className="ad-group">
      <legend>{label}</legend>
      <div className="ad-grid">{fields}</div>
    </fieldset>
  );
}

/** Only the fields whose value changed re-render: setAt copies just the edited branch. */
const Field = memo(FieldImpl);

/**
 * A <details> that builds its body the first time it is opened. A closed section
 * costs nothing, so typing stays instant even in the biggest documents.
 */
function Lazy({ className, open, children }: { className: string; open?: boolean; children: ReactNode }) {
  const [opened, setOpened] = useState(Boolean(open));
  const [summary, ...body] = Children.toArray(children);
  return (
    <details
      className={className}
      open={open}
      onToggle={(e) => {
        if ((e.currentTarget as HTMLDetailsElement).open) setOpened(true);
      }}
    >
      {summary}
      {opened ? body : null}
    </details>
  );
}

export function Editor({
  docKey,
  schema,
  initial,
  viewPath,
  canSave,
}: {
  docKey: string;
  schema: Schema;
  initial: Json;
  viewPath: string;
  canSave: boolean;
}) {
  const [value, setValue] = useState<Json>(initial);
  const [dirty, setDirty] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = useCallback((path: Path, v: Json) => {
    setValue((root: Json) => setAt(root, path, v));
    setDirty(true);
    setNote(null);
  }, []);

  if (schema.t !== "object") return null;
  const obj = value as Record<string, Json>;

  return (
    <form
      className="ad-editor"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const res = await saveDoc(docKey, JSON.stringify(value)).catch(() => ({ ok: false as const, message: "The save did not go through. Check your connection." }));
          setNote({ ok: res.ok, text: res.message ?? "" });
          if (res.ok) setDirty(false);
        });
      }}
    >
      {Object.entries(schema.keys).map(([k, s], i) => (
        <Lazy key={k} className="ad-section" open={i === 0}>
          <summary>{humanize(k)}</summary>
          <div className="ad-section-body">
            {s.t === "object" ? (
              <Field schema={s} value={obj[k]} name="" path={[k]} set={set} />
            ) : (
              <Field schema={s} value={obj[k]} name={k} path={[k]} set={set} />
            )}
          </div>
        </Lazy>
      ))}

      <div className="ad-bar">
        <button type="submit" className="ad-btn" data-primary="" disabled={pending || !dirty || !canSave}>
          {pending ? "Saving…" : "Save changes"}
        </button>
        <a className="ad-link" href={viewPath} target="_blank" rel="noopener noreferrer">
          View page
        </a>
        <span className="ad-note" role="status" data-ok={note ? String(note.ok) : undefined}>
          {note ? note.text : dirty ? "Unsaved changes" : ""}
        </span>
        <button
          type="button"
          className="ad-link"
          data-danger=""
          disabled={pending || !canSave}
          onClick={() => {
            if (!window.confirm("Discard every saved change in this section and go back to the original content?")) return;
            start(async () => {
              const res = await resetDoc(docKey);
              if (res.ok) window.location.reload();
              else setNote({ ok: false, text: res.message });
            });
          }}
        >
          Restore original
        </button>
      </div>
    </form>
  );
}
