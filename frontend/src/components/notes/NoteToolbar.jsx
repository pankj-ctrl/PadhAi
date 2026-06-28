import {
    Copy,
    Printer,
    Download,
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import toast from "react-hot-toast";

function NoteToolbar({ content }) {

    const copyNotes = async () => {

        await navigator.clipboard.writeText(content);

        toast.success("Copied");

    };

    const printNotes = () => {

        window.print();

    };

    const downloadPDF = async () => {

        try {

            const element = document.getElementById("note-content");

            if (!element) {

                toast.error("Notes not found");

                return;

            }

            toast.loading("Generating PDF...", {
                id: "pdf",
            });

            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                backgroundColor: "#111827",
                foreignObjectRendering: true,
            });

            const imgData = canvas.toDataURL("image/png");

            const pdf = new jsPDF("p", "mm", "a4");

            const pdfWidth = pdf.internal.pageSize.getWidth();

            const pageHeight = pdf.internal.pageSize.getHeight();

            const imgWidth = pdfWidth;

            const imgHeight =
                (canvas.height * imgWidth) / canvas.width;

            let heightLeft = imgHeight;

            let position = 0;

            pdf.addImage(

                imgData,

                "PNG",

                0,

                position,

                imgWidth,

                imgHeight

            );

            heightLeft -= pageHeight;

            while (heightLeft > 0) {

                position = heightLeft - imgHeight;

                pdf.addPage();

                pdf.addImage(

                    imgData,

                    "PNG",

                    0,

                    position,

                    imgWidth,

                    imgHeight

                );

                heightLeft -= pageHeight;

            }

            pdf.save("PadhAI-Notes.pdf");

            toast.success("PDF Downloaded!", {

                id: "pdf",

            });

        }

        catch (err) {

            console.log(err);

            toast.error("Failed to generate PDF", {

                id: "pdf",

            });

        }


    };

    return (

        <div className="flex flex-wrap gap-4 mb-8">

            <button

                onClick={copyNotes}

                className="bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl flex items-center gap-2"

            >

                <Copy size={18} />

                Copy

            </button>

            <button

                onClick={printNotes}

                className="bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl flex items-center gap-2"

            >

                <Printer size={18} />

                Print

            </button>

            <button

                onClick={downloadPDF}

                className="bg-purple-500 hover:bg-purple-600 px-5 py-3 rounded-xl flex items-center gap-2"

            >

                <Download size={18} />

                PDF

            </button>

        </div>

    );

}

export default NoteToolbar;