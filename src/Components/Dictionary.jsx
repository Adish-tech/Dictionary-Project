import { SiDictionarydotcom } from "react-icons/si";
import { FaSearch } from "react-icons/fa";
import { useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

function Dictionary() {


    const [loading, setLoading] = useState(false);
    const [dictionary, setDictionary] = useState("");
    const [errors, setErrors] = useState("");
    const [dicData, setData] = useState(null);

    const fetchDetail = async () => {

        if (dictionary.trim().length === 0) {
            setErrors("Please Enter Word");
            return;
        }

        setLoading(true);
        setErrors("");
        setData(null);

        try {


            const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${dictionary}`)
            const data = await res.json();

            if (!res.ok) {
                throw new Error("Word not found");
            }

            console.log(data);
            console.log(res);
            setData(data[0]);


        } catch (error) {
            console.log(error);
            setErrors("Word Not Found");
        }
        finally {
            setLoading(false);
        }
    }





    return (
        <div className="min-h-screen flex justify-center items-center bg-sky-300 p-5">
            <div className="w-full max-w-2xl  bg-white/80 rounded-xl shadow-2xl border border-white backdrop-blur-2xl">
                <h1 className="p-8 font-bold text-3xl text-blue-500 font-serif flex justify-center items-center gap-3">
                    <SiDictionarydotcom className="text-sky-600" size={35} />
                    Dictionary App</h1>

                <div className="flex flex-col md:flex-row gap-4 ml-4 mr-4 mb-2">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Enter Any Word..." className="w-full border-2 border-sky-300 py-3 pl-10 pr-4 rounded-xl font-medium outline-none focus:border-sky-600 transition-all duration-300 overflow-hidden"
                            value={dictionary}
                            onChange={(e) => setDictionary(e.target.value)} />
                    </div>

                    <button className="bg-blue-600 p-3 font-semibold text-white rounded-xl cursor-pointer px-8"
                        onClick={fetchDetail}
                        disabled={loading}>
                        {
                            loading ? (<AiOutlineLoading3Quarters className="animate-spin text-white/70" />

                            ) :
                                (
                                    "Search"
                                )}
                    </button>
                </div>

                {errors && (
                    <div className="mt-6 bg-red-100 border border-red-300 rounded-3xl p-4 text-center text-red-700 font-semibold">
                        {errors}
                    </div>
                )}

                {
                    loading && (
                        <div className="text-center mt-8">
                            <AiOutlineLoading3Quarters className="animate-spin text-sky-600 mx-auto" />
                            <p className="text-sky-600 animate-pulse mt-3 font-semibold">Fetching Word Details..</p>
                        </div>
                    )
                }


                {
                    dicData && (
                        <>
                        <div className="ml-4 mr-4 mt-10 bg-gray-300 p-5 rounded-2xl shadow-xl flex justify-between">
                            <div>
                                <p className="text-blue-600 font-bold text-3xl capitalize">{dicData.word}</p>
                            <p className="font-medium text-xs">{dicData.phonetics[1].text}</p>
                            </div>
                            
                            <button onClick={() => {
                                const audioData = dicData.phonetics.find((item) => item.audio);

                                if(audioData){
                                    const audio =new Audio(audioData.audio);
                                    audio.play();
                                }
                            }} className="cursor-pointer"
                            >
                                🔊
                            </button>
                        </div>

                        <div className="ml-4 mr-4 mt-5 bg-gray-300 p-5 rounded-2xl shadow-xl flex justify-between">
                            <p className="capitalize font-medium text-lg">parts of speech:</p>
                            <p className="font-semibold text-blue-600">{dicData.meanings[0].partOfSpeech}</p>
                        </div>

                        <div className="ml-4 mr-4 mt-5 bg-gray-300 p-5 rounded-2xl shadow-xl flex justify-between gap-3">
                            <p className="capitalize font-medium text-lg">meanings:</p>
                            <p className="font-semibold text-blue-600">{dicData.meanings[0].definitions[0].definition}</p>
                        </div>

                        <div className="ml-4 mr-4 mt-5 bg-gray-300 p-5 rounded-2xl shadow-xl flex justify-between gap-3 mb-4">
                            <p className="capitalize font-medium text-lg">Example:</p>
                            <p className="font-semibold text-blue-600">{dicData.meanings[0].definitions[0].example || "example Not Found"}</p>
                        </div>



                        
                        </>
                        

                        




                    )
                }




            </div>
        </div>
    )
}

export default Dictionary;