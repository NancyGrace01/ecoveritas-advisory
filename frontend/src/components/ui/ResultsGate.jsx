import { useNavigate } from 'react-router-dom'
import { CheckCircle, ArrowRight, Star } from 'lucide-react'

export default function ResultsGate({ toolName = 'the assessment' }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-9 h-9 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Assessment Complete!</h2>
          <p className="text-gray-500 mb-6">
            Great job completing <strong>{toolName}</strong>. Create a free account to unlock your:
          </p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Full score with domain breakdown',
              'Maturity level and what it means',
              'Personalised improvement tips',
              'PDF export of your results',
              'Historical tracking of all your assessments',
            ].map(item => (
              <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                <Star className="w-4 h-4 text-emerald-500 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={() => navigate('/register')}
              className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-xl transition-colors">
              Create Free Account <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => navigate('/login')}
              className="flex-1 bg-white hover:bg-gray-50 text-slate-800 font-semibold py-3 rounded-xl border border-gray-200 transition-colors">
              Already have an account
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}