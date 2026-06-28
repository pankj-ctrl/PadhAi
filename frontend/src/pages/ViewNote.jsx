import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Brain } from "lucide-react";

import { getSingleNote } from "../services/noteService";

import NoteHeader from "../components/notes/NoteHeader";
import NoteToolbar from "../components/notes/NoteToolbar";
import NoteContent from "../components/notes/NoteContent";

function ViewNote() {

    const { id } = useParams();

    const [note, setNote] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        loadNote();

    }, [id]);

    const loadNote = async () => {

        try {

            setLoading(true);

            const res = await getSingleNote(id);

            setNote(res.data);

        } catch (err) {

            console.log(err);

            setError("Unable to load note.");

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="min-h-[80vh] flex items-center justify-center">

                <div className="text-center">

                    <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

                    <p className="text-gray-400 mt-5">

                        Loading Notes...

                    </p>

                </div>

            </div>

        );

    }

    if (error) {

        return (

            <div className="min-h-[80vh] flex items-center justify-center">

                <div className="bg-[#111827] border border-red-500 rounded-2xl p-10 text-center">

                    <h2 className="text-3xl font-bold text-red-400">

                        Oops!

                    </h2>

                    <p className="text-gray-300 mt-4">

                        {error}

                    </p>

                    <Link

                        to="/dashboard/notes"

                        className="inline-block mt-8 bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl"

                    >

                        Back to Notes

                    </Link>

                </div>

            </div>

        );

    }

    return (

        <div className="max-w-6xl mx-auto px-6 py-10">

            {/* Back */}

            <Link

                to="/dashboard/notes"

                className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8"

            >

                <ArrowLeft size={18} />

                Back to Notes

            </Link>

            {/* Header */}

            <NoteHeader note={note} />

            {/* Toolbar */}

            <NoteToolbar

                content={note.shortNotes}

            />

            {/* Content */}

            <NoteContent

                content={note.shortNotes}

            />

            {/* Flashcards */}

            <div className="mt-10">

                <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl p-8 flex flex-col lg:flex-row justify-between items-center">

                    <div>

                        <h2 className="text-3xl font-bold text-white">

                            Ready to Practice?

                        </h2>

                        <p className="text-cyan-100 mt-3">

                            Improve your memory using AI generated flashcards.

                        </p>

                    </div>

                    <Link

                        to={`/dashboard/flashcards/${note._id}`}

                        className="mt-6 lg:mt-0 bg-white text-cyan-700 font-bold px-8 py-4 rounded-xl hover:scale-105 transition flex items-center gap-3"

                    >

                        <Brain size={20} />

                        Practice Flashcards

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default ViewNote;