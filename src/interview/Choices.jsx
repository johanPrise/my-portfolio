import { useId } from 'react'

/** Une question et ses réponses, dont une seule est choisie. options : [{ value, label }] */
const Choices = ({ title, options, value, onChange }) => {
    const titleId = useId()

    return (
        <>
            <h4 id={titleId}>{title}</h4>
            <div className="interview-choices" role="group" aria-labelledby={titleId}>
                {options.map((option) => (
                    <button
                        type="button"
                        key={option.value}
                        aria-pressed={option.value === value}
                        onClick={() => onChange(option.value)}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
        </>
    )
}

export default Choices
