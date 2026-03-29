import { ShoppingCart } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center bg-linear-to-br from-slate-950 via-blue-900 to-cyan-700 text-white px-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 opacity-0 animate-[fadeIn_1s_ease-in-out_forwards]">
        متجر غرابه للإلكترونيات
      </h1>
      <p className="text-lg md:text-xl mb-6 text-gray-300 animate-bounce mt-3.5">
        أحدث الأجهزة بأفضل الأسعار
      </p>
      <button className="bg-cyan-400 text-black px-6 py-3 rounded-full hover:bg-cyan-300 hover:scale-105 transition flex items-center gap-2 cursor-pointer">
        <ShoppingCart className="w-5 h-5 animate-bounce" />
        تسوّق الآن
      </button>
    </section>
  );
}
