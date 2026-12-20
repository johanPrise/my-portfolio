/** Bouton rond en verre. Les autres propriétés vont au <button>. */
const RoundButton = ({ label, children, ...buttonProps }) => (
    <button type="button" className="mobile-glass mobile-round-button" aria-label={label} {...buttonProps}>
        {children}
    </button>
)

export default RoundButton
