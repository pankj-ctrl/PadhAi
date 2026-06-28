import { useState } from "react";

import { uploadPDF } from "../services/pdfService";

function PDFSummary() {

    const [file, setFile] = useState();

    const [summary, setSummary] = useState("");

    const submit = async () => {

        const res = await uploadPDF(file);

        setSummary(res.summary);

    };

    return (

        <div>

            <input

                type="file"

                accept=".pdf"

                onChange={(e)=>

                    setFile(e.target.files[0])

                }

            />

            <button

                onClick={submit}

            >

                Upload PDF

            </button>

            <pre>

                {summary}

            </pre>

        </div>

    );

}

export default PDFSummary;