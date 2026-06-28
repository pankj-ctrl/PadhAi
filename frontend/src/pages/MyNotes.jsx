
import { useEffect, useState } from "react";
import { Trash2, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
    getMyNotes,
    deleteNote,
} from "../services/noteService";

function MyNotes() {

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadNotes();
    }, []);

    const loadNotes = async () => {

        try {

            const res = await getMyNotes();

            setNotes(res.data);

        } catch (error) {

            toast.error("Failed to load notes");

        } finally {

            setLoading(false);

        }

    };

    const handleDelete = async (id) => {

        const ok = window.confirm(
            "Delete this note?"
        );

        if (!ok) return;

        try {

            await deleteNote(id);

            toast.success("Note Deleted Successfully");

            loadNotes();

        } catch (error) {

            toast.error("Delete Failed");

        }

    };

    if (loading) {

        return (
            <div className="flex justify-center items-center h-[70vh] text-white text-xl">
                Loading...
            </div>
        );

    }

    return (

        <div>

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-3xl font-bold text-white">
                    My Notes
                </h1>

                <p className="text-gray-400">
                    Total Notes : {notes.length}
                </p>

            </div>

            {notes.length === 0 ? (

                <div className="bg-[#111827] rounded-xl p-10 text-center text-gray-400">
                    No Notes Found
                </div>

            ) : (

                <div className="grid gap-5">

                    {notes.map((note) => (

                        <div
                            key={note._id}
                            className="bg-[#111827] border border-gray-800 rounded-xl p-6 hover:border-cyan-500 transition"
                        >

                            <div className="flex justify-between items-center">

                                <div>

                                    <h2 className="text-2xl font-semibold text-white">

                                        {note.topicName}

                                    </h2>

                                    <p className="text-gray-400 mt-2">

                                        Created :
                                        {" "}
                                        {new Date(
                                            note.createdAt
                                        ).toLocaleDateString()}

                                    </p>

                                </div>

                                <div className="flex items-center gap-4">

                                    <Link
                                        to={`/dashboard/notes/${note._id}`}
                                        className="bg-cyan-500 hover:bg-cyan-600 p-3 rounded-lg text-white"
                                    >
                                        <Eye size={20} />
                                    </Link>

                                    <button
                                        onClick={() =>
                                            handleDelete(note._id)
                                        }
                                        className="bg-red-500 hover:bg-red-600 p-3 rounded-lg text-white"
                                    >
                                        <Trash2 size={20} />
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default MyNotes;

