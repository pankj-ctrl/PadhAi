
import { useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

function GenerateNotes() {

    const [topicName, setTopicName] = useState("");

    const [loading, setLoading] = useState(false);

    const [notes, setNotes] = useState(null);

    const generate = async () => {

        if (!topicName.trim()) {
            return toast.error("Enter Topic Name");
        }

        try {

            setLoading(true);

            const res = await API.post("/notes/generate", {
                topicName,
            });

            setNotes(res.data.data);

            toast.success("Notes Generated");

        } catch (err) {

            toast.error(
                err.response?.data?.message || "Generation Failed"
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="space-y-8">

            <div className="bg-[#111827] rounded-2xl p-8">

                <h1 className="text-3xl font-bold">
                    Generate AI Notes
                </h1>

                <p className="text-gray-400 mt-2">
                    Enter any topic and let AI prepare complete study material.
                </p>

                <div className="flex gap-4 mt-8">

                    <input
                        value={topicName}
                        onChange={(e)=>setTopicName(e.target.value)}
                        placeholder="Example : Operating System"
                        className="flex-1 rounded-xl bg-[#1F2937] p-4 outline-none border border-gray-700"
                    />

                    <button
                        onClick={generate}
                        disabled={loading}
                        className="bg-cyan-500 hover:bg-cyan-600 px-8 rounded-xl"
                    >
                        {
                            loading
                            ?
                            "Generating..."
                            :
                            "Generate"
                        }
                    </button>

                </div>

            </div>

            {
                notes && (

                    <>

                        <div className="bg-[#111827] rounded-2xl p-8">

                            <h2 className="text-2xl font-bold mb-5">
                                📘 Short Notes
                            </h2>

                            <div className="whitespace-pre-wrap text-gray-300">

                                {notes.shortNotes}

                            </div>

                        </div>

                        <div className="bg-[#111827] rounded-2xl p-8">

                            <h2 className="text-2xl font-bold mb-5">
                                🧠 Flashcards
                            </h2>

                            <div className="grid md:grid-cols-2 gap-5">

                                {
                                    notes.flashcards.map((item,index)=>(

                                        <div
                                            key={index}
                                            className="rounded-xl bg-[#1F2937] p-5"
                                        >

                                            <h3 className="font-bold text-cyan-400">

                                                {item.question}

                                            </h3>

                                            <p className="mt-3">

                                                {item.answer}

                                            </p>

                                        </div>

                                    ))
                                }

                            </div>

                        </div>

                        <div className="bg-[#111827] rounded-2xl p-8">

                            <h2 className="text-2xl font-bold mb-5">
                                ⚡ Chit Notes
                            </h2>

                            <ul className="space-y-3">

                                {
                                    notes.chitNotes.map((item,index)=>(

                                        <li
                                            key={index}
                                            className="bg-[#1F2937] rounded-lg p-4"
                                        >

                                            • {item}

                                        </li>

                                    ))
                                }

                            </ul>

                        </div>

                    </>

                )
            }

        </div>

    );

}

export default GenerateNotes;

