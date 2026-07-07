import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { TextStyle } from '@tiptap/extension-text-style'
import { Color } from '@tiptap/extension-color'
import TextAlign from '@tiptap/extension-text-align'
import { Link } from '@tiptap/extension-link'
import { FontFamily } from '@tiptap/extension-font-family'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import { useState, useCallback } from 'react'
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough,
  List, ListOrdered, AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Link as LinkIcon, Table as TableIcon, Undo, Redo, Type,
  Heading1, Heading2, Palette, Trash2, Plus, Minus
} from 'lucide-react'

// Accent color is passed in so Ecoveritas (emerald) and EcoStart-up (teal) can theme independently
export default function RichTextEditor({
  content = '',
  onChange,
  placeholder = 'Start typing...',
  accent = 'emerald',
  minHeight = '140px',
}) {
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [showLinkInput, setShowLinkInput] = useState(false)
  const [linkUrl, setLinkUrl] = useState('')

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Underline,
      TextStyle,
      Color,
      FontFamily,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Link.configure({ openOnClick: false, autolink: true }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: 'focus:outline-none',
      },
    },
  })

  const setLink = useCallback(() => {
    if (!linkUrl) {
      editor?.chain().focus().unsetLink().run()
    } else {
      editor?.chain().focus().extendMarkRange('link').setLink({ href: linkUrl }).run()
    }
    setShowLinkInput(false)
    setLinkUrl('')
  }, [editor, linkUrl])

  if (!editor) return null

  const COLORS = ['#0F172A', '#DC2626', '#EA580C', '#CA8A04', '#16A34A', '#0D9488', '#2563EB', '#7C3AED', '#DB2777']

  const ToolbarBtn = ({ onClick, active, children, title }) => (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`p-1.5 rounded-md transition-colors ${
        active ? `bg-${accent}-100 text-${accent}-700` : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
      }`}
    >
      {children}
    </button>
  )

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      {/* Toolbar */}
      <div className="flex items-center gap-0.5 flex-wrap p-1.5 border-b border-gray-100 bg-gray-50/80">
        {/* Undo/Redo */}
        <ToolbarBtn onClick={() => editor.chain().focus().undo().run()} title="Undo">
          <Undo className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().redo().run()} title="Redo">
          <Redo className="w-4 h-4" />
        </ToolbarBtn>

        <div className="w-px h-5 bg-gray-200 mx-1" />

        {/* Headings */}
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          active={editor.isActive('heading', { level: 1 })}
          title="Heading 1"
        >
          <Heading1 className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          active={editor.isActive('heading', { level: 2 })}
          title="Heading 2"
        >
          <Heading2 className="w-4 h-4" />
        </ToolbarBtn>

        <div className="w-px h-5 bg-gray-200 mx-1" />

        {/* Bold / Italic / Underline / Strike */}
        <ToolbarBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} title="Bold">
          <Bold className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} title="Italic">
          <Italic className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive('underline')} title="Underline">
          <UnderlineIcon className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive('strike')} title="Strikethrough">
          <Strikethrough className="w-4 h-4" />
        </ToolbarBtn>

        <div className="w-px h-5 bg-gray-200 mx-1" />

        {/* Text color */}
        <div className="relative">
          <ToolbarBtn onClick={() => setShowColorPicker(v => !v)} title="Text color">
            <Palette className="w-4 h-4" />
          </ToolbarBtn>
          {showColorPicker && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg p-2 flex gap-1 z-20">
              {COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => { editor.chain().focus().setColor(c).run(); setShowColorPicker(false) }}
                  className="w-6 h-6 rounded-full border border-gray-200 hover:scale-110 transition-transform"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="w-px h-5 bg-gray-200 mx-1" />

        {/* Alignment */}
        <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('left').run()} active={editor.isActive({ textAlign: 'left' })} title="Align left">
          <AlignLeft className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('center').run()} active={editor.isActive({ textAlign: 'center' })} title="Align center">
          <AlignCenter className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('right').run()} active={editor.isActive({ textAlign: 'right' })} title="Align right">
          <AlignRight className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('justify').run()} active={editor.isActive({ textAlign: 'justify' })} title="Justify">
          <AlignJustify className="w-4 h-4" />
        </ToolbarBtn>

        <div className="w-px h-5 bg-gray-200 mx-1" />

        {/* Lists */}
        <ToolbarBtn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} title="Bullet list">
          <List className="w-4 h-4" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} title="Numbered list">
          <ListOrdered className="w-4 h-4" />
        </ToolbarBtn>

        <div className="w-px h-5 bg-gray-200 mx-1" />

        {/* Link */}
        <div className="relative">
          <ToolbarBtn onClick={() => setShowLinkInput(v => !v)} active={editor.isActive('link')} title="Insert link">
            <LinkIcon className="w-4 h-4" />
          </ToolbarBtn>
          {showLinkInput && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg p-2 flex gap-2 z-20 w-64">
              <input
                type="text"
                value={linkUrl}
                onChange={e => setLinkUrl(e.target.value)}
                placeholder="https://example.com"
                className="flex-1 text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none"
                onKeyDown={e => e.key === 'Enter' && setLink()}
              />
              <button type="button" onClick={setLink} className={`text-xs font-semibold text-${accent}-600`}>Apply</button>
            </div>
          )}
        </div>

        {/* Table */}
        <ToolbarBtn onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} title="Insert table">
          <TableIcon className="w-4 h-4" />
        </ToolbarBtn>

        {editor.isActive('table') && (
          <>
            <div className="w-px h-5 bg-gray-200 mx-1" />
            <ToolbarBtn onClick={() => editor.chain().focus().addColumnAfter().run()} title="Add column">
              <Plus className="w-3.5 h-3.5" />
            </ToolbarBtn>
            <ToolbarBtn onClick={() => editor.chain().focus().deleteColumn().run()} title="Delete column">
              <Minus className="w-3.5 h-3.5" />
            </ToolbarBtn>
            <ToolbarBtn onClick={() => editor.chain().focus().deleteTable().run()} title="Delete table">
              <Trash2 className="w-3.5 h-3.5 text-red-500" />
            </ToolbarBtn>
          </>
        )}
      </div>

      {/* Editable area */}
      <style>{`
        .tiptap-prose ul { list-style-type: disc !important; padding-left: 1.5rem !important; margin: 0.5rem 0 !important; }
        .tiptap-prose ol { list-style-type: decimal !important; padding-left: 1.5rem !important; margin: 0.5rem 0 !important; }
        .tiptap-prose li { display: list-item !important; margin: 0.2rem 0 !important; }
        .tiptap-prose li p { margin: 0 !important; }
        .tiptap-prose h1 { font-size: 1.4rem !important; font-weight: 700 !important; margin: 0.75rem 0 0.4rem !important; color: #1e293b !important; }
        .tiptap-prose h2 { font-size: 1.15rem !important; font-weight: 600 !important; margin: 0.6rem 0 0.3rem !important; color: #334155 !important; }
        .tiptap-prose p { margin: 0.25rem 0 !important; }
        .tiptap-prose table { border-collapse: collapse !important; width: 100% !important; margin: 0.75rem 0 !important; }
        .tiptap-prose td, .tiptap-prose th { border: 1.5px solid #cbd5e1 !important; padding: 0.45rem 0.7rem !important; text-align: left !important; vertical-align: top !important; min-width: 60px !important; }
        .tiptap-prose th { background-color: #f1f5f9 !important; font-weight: 600 !important; color: #1e293b !important; }
        .tiptap-prose tr:nth-child(even) td { background-color: #f8fafc !important; }
        .tiptap-prose a { color: #0FA3B1 !important; text-decoration: underline !important; }
        .tiptap-prose strong { font-weight: 700 !important; }
        .tiptap-prose em { font-style: italic !important; }
        .tiptap-prose s { text-decoration: line-through !important; }
      `}</style>
      <div className="px-4 py-3 relative" style={{ minHeight }}>
        {editor.isEmpty && (
          <p className="text-gray-300 text-sm absolute top-3 left-4 right-4 pointer-events-none select-none">{placeholder}</p>
        )}
        <div className="tiptap-prose text-sm text-slate-700 leading-relaxed">
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  )
}
