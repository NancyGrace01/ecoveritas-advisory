import { useTranslation } from 'react-i18next'

export default function LanguageToggle() {
  const { i18n } = useTranslation()
  const toggle = () => i18n.changeLanguage(i18n.language === 'en' ? 'ar' : 'en')
  const isAr = i18n.language === 'ar'
  return (
    <button onClick={toggle} style={{display: 'flex', alignItems: 'center', gap: 4,
      backgroundColor: '#1A1A24', border: '1px solid #1E1E2E',
      borderRadius: 8, padding: '6px 12px', cursor: 'pointer',
      fontSize: 13, fontWeight: 700,}}>
      <span style={{color: !isAr ? '#2ECC71' : '#8892A4'}}>EN</span>
      <span style={{color: '#1E1E2E', margin: '0 2px'}}>|</span>
      <span style={{color: isAr ? '#2ECC71' : '#8892A4'}}>AR</span>
    </button>
  )
}
