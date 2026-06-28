import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link } from "react-router-dom";

import { getSingleNote } from "../services/noteService";

function ViewNote() {

    const { id } = useParams();

    const [note, setNote] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadNote();

    }, []);

    const loadNote = async () => {

        try {

            const res = await getSingleNote(id);

            setNote(res.data);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (
            <div className="text-white">
                Loading...
            </div>
        );

    }

    return (

        <div className="max-w-5xl mx-auto">

            <h1 className="text-4xl font-bold text-white">

                {note.topicName}

            </h1>

            <p className="text-gray-500 mt-2">

                {new Date(note.createdAt).toLocaleString()}

            </p>

            <div className="bg-[#111827] mt-8 rounded-xl p-8">

                <ReactMarkdown remarkPlugins={[remarkGfm]}>

                    {note.shortNotes}

                </ReactMarkdown>
                <Link
                    to={`/dashboard/flashcards/${note._id}`}
                    className="inline-block mt-8 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg"
                >
                    Practice Flashcards
                </Link>

            </div>

        </div>

    );

}

export default ViewNote;