import { useNavigate } from 'react-router-dom'
import { Lock, ArrowRight } from 'lucide-react'

export default function AuthGate({ toolName = 'this tool' }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="w-8 h-8 text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Login Required</h2>
        <p className="text-gray-500 mb-8">
          You need an account to access <strong>{toolName}</strong>. 
          Create a free account to unlock all tools and save your results.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => navigate('/register')}
            className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
            Create Free Account <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => navigate('/login')}
            className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-slate-800 font-semibold px-6 py-3 rounded-xl border border-gray-200 transition-colors">
            Sign In
          </button>
        </div>
      </div>
    </div>
  )
}