function StatCard({

    title,

    value,

    color,

    icon,

}) {

    return (

        <div
            className="bg-[#111827] rounded-2xl p-6 border border-gray-800 hover:border-cyan-500 transition"
        >

            <div className="flex justify-between items-center">

                <div>

                    <p className="text-gray-400">

                        {title}

                    </p>

                    <h2 className="text-4xl font-bold mt-2 text-white">

                        {value}

                    </h2>

                </div>

                <div className={color}>

                    {icon}

                </div>

            </div>

        </div>

    );

}

export default StatCard;