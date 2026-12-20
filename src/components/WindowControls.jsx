import React from 'react'
import PropTypes from 'prop-types'
import useWindowStore from "#store/window.js";

const WindowControls = ({target}) => {
    const { closeWindow } = useWindowStore();
    return (
        <div id="window-controls">
            <button
                className={"close"}
                onClick={() => closeWindow(target)}
                aria-label="Fermer la fenêtre"
            />
            <button
                className={"minimize"}
                disabled
                aria-label="Minimiser la fenêtre"
            />
            <button
                className={"maximize"}
                disabled
                aria-label="Agrandir la fenêtre"
            />
        </div>

    )
}

WindowControls.propTypes = {
    target: PropTypes.string.isRequired
}

export default WindowControls
