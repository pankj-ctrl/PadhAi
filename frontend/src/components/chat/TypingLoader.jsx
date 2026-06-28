function TypingLoader() {
    return (

        <div className="flex justify-start mb-4">

            <div className="bg-[#1F2937] rounded-2xl px-5 py-4">

                <div className="flex gap-2">

                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>

                    <span
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                    ></span>

                    <span
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                    ></span>

                </div>

            </div>

        </div>

    );
}

export default TypingLoader;