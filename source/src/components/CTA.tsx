import { Tag } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 text-center bg-linear-to-r from-blue-900 via-blue-700 to-cyan-600 text-white">
      <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
        <Tag className="w-6 h-6" />
        خصومات تصل إلى 50%
      </h2>
      <button className="bg-cyan-400 text-black px-6 py-3 rounded-full hover:bg-cyan-300 hover:scale-105 transition cursor-pointer mt-4">
        تصفّح المنتجات
      </button>
    </section>
  );
}
