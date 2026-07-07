import { useState, useRef, useCallback } from 'react'
import { Upload, X, FileText, Image as ImageIcon, File, Paperclip, Loader } from 'lucide-react'
import api from '../../utils/api'

const FILE_ICONS = {
  pdf: FileText,
  doc: FileText, docx: FileText,
  png: ImageIcon, jpg: ImageIcon, jpeg: ImageIcon, svg: ImageIcon, webp: ImageIcon,
  default: File,
}

function getIcon(filename) {
  const ext = filename.split('.').pop().toLowerCase()
  return FILE_ICONS[ext] || FILE_ICONS.default
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/**
 * FileUpload — reusable attachment widget.
 *
 * mode="logo"   → single image, shows preview circle/square (for Pitch Deck branding etc.)
 * mode="panel"  → multi-file attachments list, drag & drop (canvas/tool level "Attachments" section)
 * mode="inline" → compact paperclip icon next to a single field, opens small file picker
 */
export default function FileUpload({
  mode = 'panel',
  accent = 'emerald',
  files = [],
  onFilesChange,
  uploadUrl = '/uploads/',
  accept,
  maxSizeMB = 10,
  label = 'Attachments',
}) {
  const inputRef = useRef()
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const handleFiles = useCallback(async (fileList) => {
    setError('')
    const arr = Array.from(fileList)
    for (const file of arr) {
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`"${file.name}" exceeds ${maxSizeMB}MB limit.`)
        continue
      }
      setUploading(true)
      try {
        const formData = new FormData()
        formData.append('file', file)
        const res = await api.post(uploadUrl, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        onFilesChange?.([...files, res.data])
      } catch (e) {
        setError(`Failed to upload "${file.name}". Please try again.`)
      } finally {
        setUploading(false)
      }
    }
  }, [files, onFilesChange, uploadUrl, maxSizeMB])

  const handleDrop = e => {
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files)
  }

  const removeFile = (id) => {
    onFilesChange?.(files.filter(f => f.id !== id))
  }

  // ── LOGO MODE ──────────────────────────────────────────────────────────────
  if (mode === 'logo') {
    const current = files[0]
    return (
      <div>
        {label && <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>}
        <div className="flex items-center gap-4">
          <div
            onClick={() => inputRef.current?.click()}
            className={`w-20 h-20 rounded-2xl border-2 border-dashed flex items-center justify-center cursor-pointer overflow-hidden shrink-0 transition-colors ${
              dragOver ? `border-${accent}-400 bg-${accent}-50` : 'border-gray-200 hover:border-gray-300 bg-gray-50'
            }`}
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            {current ? (
              <img src={current.url} alt="Logo" className="w-full h-full object-cover" />
            ) : uploading ? (
              <Loader className={`w-5 h-5 text-${accent}-400 animate-spin`} />
            ) : (
              <Upload className="w-6 h-6 text-gray-300" />
            )}
          </div>
          <div className="flex-1">
            <p className="text-sm text-slate-600 font-medium">{current ? current.name : 'Upload your logo'}</p>
            <p className="text-xs text-gray-400 mb-2">PNG, JPG or SVG — max {maxSizeMB}MB</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className={`text-xs font-semibold text-${accent}-600 hover:underline`}
              >
                {current ? 'Replace' : 'Choose file'}
              </button>
              {current && (
                <button type="button" onClick={() => removeFile(current.id)} className="text-xs font-semibold text-red-500 hover:underline">
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept || 'image/*'}
          className="hidden"
          onChange={e => e.target.files?.length && handleFiles(e.target.files)}
        />
        {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
      </div>
    )
  }

  // ── INLINE MODE (compact paperclip next to a field) ─────────────────────────
  if (mode === 'inline') {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          title="Attach a file to this field"
          className={`p-1.5 rounded-lg text-gray-400 hover:text-${accent}-600 hover:bg-${accent}-50 transition-colors`}
        >
          {uploading ? <Loader className="w-3.5 h-3.5 animate-spin" /> : <Paperclip className="w-3.5 h-3.5" />}
        </button>
        {files.length > 0 && (
          <span className={`text-xs font-medium text-${accent}-600 bg-${accent}-50 px-1.5 py-0.5 rounded-full`}>
            {files.length}
          </span>
        )}
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={accept}
          className="hidden"
          onChange={e => e.target.files?.length && handleFiles(e.target.files)}
        />
        {/* Small dropdown list of attached files for this field */}
        {files.length > 0 && (
          <div className="flex flex-wrap gap-1 ml-1">
            {files.map(f => {
              const Icon = getIcon(f.name)
              return (
                <span key={f.id} className="flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-full px-2 py-0.5 text-xs text-gray-600">
                  <Icon className="w-3 h-3" />
                  <span className="truncate max-w-20">{f.name}</span>
                  <button type="button" onClick={() => removeFile(f.id)} className="text-gray-400 hover:text-red-500">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  // ── PANEL MODE (full Attachments section) ───────────────────────────────────
  return (
    <div>
      {label && (
        <div className="flex items-center gap-2 mb-3">
          <Paperclip className="w-4 h-4 text-gray-400" />
          <h3 className="text-sm font-bold text-slate-800">{label}</h3>
          {files.length > 0 && <span className="text-xs text-gray-400">({files.length})</span>}
        </div>
      )}

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-colors ${
          dragOver ? `border-${accent}-400 bg-${accent}-50` : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
        }`}
      >
        {uploading ? (
          <Loader className={`w-6 h-6 text-${accent}-400 animate-spin mx-auto mb-2`} />
        ) : (
          <Upload className="w-6 h-6 text-gray-300 mx-auto mb-2" />
        )}
        <p className="text-sm font-medium text-slate-600">
          {uploading ? 'Uploading...' : 'Drop files here or click to upload'}
        </p>
        <p className="text-xs text-gray-400 mt-1">Supporting documents, images, or logos — max {maxSizeMB}MB each</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={accept}
          className="hidden"
          onChange={e => e.target.files?.length && handleFiles(e.target.files)}
        />
      </div>

      {error && <p className="text-xs text-red-500 mt-2">{error}</p>}

      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map(f => {
            const Icon = getIcon(f.name)
            return (
              <li key={f.id} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-3 py-2.5">
                <div className={`w-8 h-8 rounded-lg bg-${accent}-50 flex items-center justify-center shrink-0`}>
                  <Icon className={`w-4 h-4 text-${accent}-600`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700 font-medium truncate">{f.name}</p>
                  <p className="text-xs text-gray-400">{formatSize(f.size || 0)}</p>
                </div>
                <a href={f.url} target="_blank" rel="noreferrer" className={`text-xs font-semibold text-${accent}-600 hover:underline shrink-0`}>
                  View
                </a>
                <button type="button" onClick={() => removeFile(f.id)} className="text-gray-300 hover:text-red-500 shrink-0">
                  <X className="w-4 h-4" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
