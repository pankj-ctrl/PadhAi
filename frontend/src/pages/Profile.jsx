import { useEffect, useState } from "react";

import {
    getProfile,
    updateProfile,
} from "../services/userService";

import toast from "react-hot-toast";

function Profile() {

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [xp, setXP] = useState(0);

    const [streak, setStreak] = useState(0);

    useEffect(() => {

        load();

    }, []);

    const load = async () => {

        const res = await getProfile();

        setName(res.data.name);

        setEmail(res.data.email);

        setXP(res.data.xp);

        setStreak(res.data.streak);

    };

    const save = async () => {

        await updateProfile(name);

        toast.success("Profile Updated");

    };

    return (

        <div className="max-w-xl">

            <h1 className="text-4xl font-bold text-white mb-8">

                Profile

            </h1>

            <input

                value={name}

                onChange={(e)=>setName(e.target.value)}

                className="w-full bg-[#111827] p-4 rounded-xl mb-4"

            />

            <input

                value={email}

                disabled

                className="w-full bg-[#111827] p-4 rounded-xl mb-4"

            />

            <div className="grid grid-cols-2 gap-5 mb-6">

                <div className="bg-[#111827] rounded-xl p-5">

                    XP

                    <h2>{xp}</h2>

                </div>

                <div className="bg-[#111827] rounded-xl p-5">

                    Streak

                    <h2>{streak}</h2>

                </div>

            </div>

            <button

                onClick={save}

                className="bg-cyan-500 px-6 py-3 rounded-lg"

            >

                Save

            </button>

        </div>

    );

}

export default Profile;