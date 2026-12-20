import { Check, Copy, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import useCopy from '#hooks/useCopy.js'

const FEEDBACK = {
    idle: { Icon: Copy, label: 'safari.copy' },
    copied: { Icon: Check, label: 'safari.copied' },
    failed: { Icon: X, label: 'safari.copyFailed' },
}

/** Sans lien, le bouton est grisé. */
const CopyLinkButton = ({ link }) => {
    const { t } = useTranslation()
    const { status, copy } = useCopy()
    const { Icon, label } = FEEDBACK[status]

    return (
        <button type="button" onClick={() => copy(link)} disabled={!link} aria-label={t(label)} title={t(label)}>
            <Icon aria-hidden="true" />
        </button>
    )
}

export default CopyLinkButton
