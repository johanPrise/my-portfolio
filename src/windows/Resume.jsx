import React from 'react'
import {WindowControls} from "#components/index.js";
import {RESUME_URL} from "#constants/index.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {Download} from "lucide-react";
import {Document, Page, pdfjs} from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Configuration du worker PDF.js
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const Resume = () => {
    return (
        <>
        <div className="window-header">
            <WindowControls target={"resume"} />
            <h2>Resume.pdf</h2>

            <a href={RESUME_URL}
               download
               className={"cursor-pointer"}
               title={"Download resume"} >
            <Download />
            </a>
        </div>

            <Document file={RESUME_URL}>
                <Page pageNumber={1}
                      renderTextLayer
                      renderAnnotationLayer />
            </Document>
        </>
    )
}

const ResumeWindow = WindowWrapper(Resume, "resume");
export default ResumeWindow
