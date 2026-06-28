import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getSingleNote } from "../services/noteService";

function Flashcards() {

    const { id } = useParams();

    const [note, setNote] = useState(null);

    const [current, setCurrent] = useState(0);

    const [showAnswer, setShowAnswer] = useState(false);

    useEffect(() => {
        loadNote();
    }, []);

    const loadNote = async () => {

        try {

            const res = await getSingleNote(id);

            setNote(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    if (!note) {

        return (
            <div className="text-white">
                Loading...
            </div>
        );

    }

    const flashcards = note.flashcards;

    const card = flashcards[current];

    return (

        <div className="max-w-4xl mx-auto">

            <h1 className="text-4xl font-bold text-white mb-10">

                Flashcards

            </h1>

            <div
                onClick={() => setShowAnswer(!showAnswer)}
                className="cursor-pointer bg-[#111827] rounded-2xl p-12 min-h-[300px] flex items-center justify-center border border-gray-700"
            >

                <div className="text-center">

                    <h2 className="text-cyan-400 text-xl mb-6">

                        {showAnswer ? "Answer" : "Question"}

                    </h2>

                    <p className="text-white text-3xl">

                        {
                            showAnswer
                                ? card.answer
                                : card.question
                        }

                    </p>

                </div>

            </div>

            <div className="flex justify-between mt-10">

                <button

                    disabled={current === 0}

                    onClick={() => {

                        setCurrent(current - 1);

                        setShowAnswer(false);

                    }}

                    className="bg-gray-700 px-6 py-3 rounded-lg disabled:opacity-40"

                >

                    Previous

                </button>

                <p className="text-gray-400">

                    {current + 1}

                    /

                    {flashcards.length}

                </p>

                <button

                    disabled={
                        current === flashcards.length - 1
                    }

                    onClick={() => {

                        setCurrent(current + 1);

                        setShowAnswer(false);

                    }}

                    className="bg-cyan-500 px-6 py-3 rounded-lg disabled:opacity-40"

                >

                    Next

                </button>

            </div>

        </div>

    );

}

export default Flashcards;