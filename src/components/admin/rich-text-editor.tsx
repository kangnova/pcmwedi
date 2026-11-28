"use client";

import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";

export default function RichTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const [linkUrl, setLinkUrl] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({ openOnClick: false, autolink: true }),
    ],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class: "min-h-[220px] px-3 py-2.5 text-sm leading-relaxed text-zinc-800",
      },
    },
  });

  if (!editor) return null;

  const btn = (active: boolean) =>
    `rounded-md px-2 py-1 text-sm font-semibold transition-colors ${
      active ? "bg-brand text-white" : "text-zinc-600 hover:bg-brand-mint"
    }`;

  function setLink() {
    const url = window.prompt("Alamat tautan (mis. https://...)", linkUrl);
    if (url === null) return;
    if (url === "") {
      editor!.chain().focus().unsetLink().run();
      return;
    }
    editor!.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    setLinkUrl(url);
  }

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 focus-within:border-brand">
      <div className="flex flex-wrap items-center gap-0.5 border-b border-zinc-100 bg-zinc-50 px-2 py-1.5">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={btn(editor.isActive("bold"))}
          title="Tebal"
        >
          <b>B</b>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={btn(editor.isActive("italic"))}
          title="Miring"
        >
          <i>I</i>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={btn(editor.isActive("underline"))}
          title="Garis bawah"
        >
          <u>U</u>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={btn(editor.isActive("strike"))}
          title="Coret"
        >
          <s>S</s>
        </button>

        <span className="mx-1 h-5 w-px bg-zinc-200" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={btn(editor.isActive("heading", { level: 2 }))}
          title="Sub judul"
        >
          H2
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={btn(editor.isActive("heading", { level: 3 }))}
          title="Sub judul kecil"
        >
          H3
        </button>

        <span className="mx-1 h-5 w-px bg-zinc-200" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={btn(editor.isActive("bulletList"))}
          title="Daftar poin"
        >
          •&nbsp;List
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={btn(editor.isActive("orderedList"))}
          title="Daftar nomor"
        >
          1.&nbsp;List
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={btn(editor.isActive("blockquote"))}
          title="Kutipan"
        >
          ❝
        </button>
        <button type="button" onClick={setLink} className={btn(editor.isActive("link"))} title="Tautan">
          🔗
        </button>

        <span className="mx-1 h-5 w-px bg-zinc-200" />

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          className={btn(false)}
          title="Urungkan"
        >
          ↺
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          className={btn(false)}
          title="Ulangi"
        >
          ↻
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
          className={btn(false)}
          title="Bersihkan format"
        >
          ✕
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
