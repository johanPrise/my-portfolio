import { Download, ExternalLink, FileText } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { RESUME_URL } from '#constants/index.js'

const ResumePage = ({ onDownload }) => {
    const { t } = useTranslation()

    return (
        <>
            <p className="mobile-page-intro">{t('mobile.resumeDescription')}</p>
            <div className="mobile-group">
                <a className="mobile-row" href={RESUME_URL} target="_blank" rel="noreferrer">
                    <FileText aria-hidden="true" size={22} />
                    <span>{t('mobile.openResume')}</span>
                    <ExternalLink aria-hidden="true" size={16} />
                </a>
                <a className="mobile-row" href={RESUME_URL} download="Johan_Priso_CV.pdf" onClick={onDownload}>
                    <Download aria-hidden="true" size={22} />
                    <span>{t('mobile.downloadResume')}</span>
                </a>
            </div>
        </>
    )
}

export default ResumePage
