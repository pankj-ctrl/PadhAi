import {
    Calendar,
    BookOpen,
    Clock,
} from "lucide-react";

function NoteHeader({ note }) {

    const words =
        note?.shortNotes?.split(/\s+/).length || 0;

    const readTime = Math.max(
        1,
        Math.ceil(words / 200)
    );

    return (

        <div className="mb-10">

            <h1 className="text-5xl font-extrabold text-white leading-tight">

                {note.topicName}

            </h1>

            <div className="flex flex-wrap gap-6 mt-6 text-gray-400">

                <div className="flex items-center gap-2">

                    <Calendar size={18} />

                    <span>

                        {new Date(
                            note.createdAt
                        ).toLocaleDateString()}

                    </span>

                </div>

                <div className="flex items-center gap-2">

                    <BookOpen size={18} />

                    <span>

                        Study Notes

                    </span>

                </div>

                <div className="flex items-center gap-2">

                    <Clock size={18} />

                    <span>

                        {readTime} min read

                    </span>

                </div>

            </div>

        </div>

    );

}

export default NoteHeader;