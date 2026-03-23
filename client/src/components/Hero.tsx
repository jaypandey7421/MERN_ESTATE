import { useState } from "react";
import { useNavigate } from "react-router";

export default function Hero() {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const urlParams = new URLSearchParams(window.location.search);
        urlParams.set('searchTerm', searchTerm);
        const searchQuery = urlParams.toString();
        navigate(`/search?${searchQuery}`);
    };

    return (
        <section className="w-full">
            <div className="w-full h-[520px] bg-[url('https://images.unsplash.com/photo-1449844908441-8829872d2607?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHw2fHxob21lfGVufDB8MHx8fDE3MTA0MDE1NDZ8MA&ixlib=rb-4.0.3&q=80&w=1080')] bg-cover bg-no-repeat bg-center flex flex-col justify-center items-center ">
                <div>
                    <h1
                        className="text-white text-center xl:text-5xl lg:text-4xl md:text-4xl sm:text-3xl :text-xl font-semibold bg-gray-600/40  rounded-sm">
                        Discover Your New Home
                    </h1>
                </div>
                <div className="w-full mx-auto">
                    <form onSubmit={handleSubmit}>
                        <div className="xl:w-1/2 lg:w-[60%] sm:w-[70%] w-[90%] mx-auto flex gap-2 md:mt-6 mt-4 mx-4">
                            <input
                                type="text"
                                className="border border-gray-400 w-full p-2 rounded-md text-xl pl-2 bg-white"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search..." />
                            <button type="submit" className="px-[10px] bg-blue-500 text-lg text-white rounded-md font-semibold cursor-pointer">
                                Search
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}