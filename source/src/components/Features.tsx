import { Truck, CreditCard, RefreshCw } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Truck className="w-12 h-12 mx-auto mb-4 text-blue-600" />,
      text: "توصيل سريع",
    },
    {
      icon: <CreditCard className="w-12 h-12 mx-auto mb-4 text-blue-600" />,
      text: "دفع آمن",
    },
    {
      icon: <RefreshCw className="w-12 h-12 mx-auto mb-4 text-blue-600" />,
      text: "استرجاع سهل",
    },
  ];

  return (
    <section className="py-20 px-4 text-center bg-gray-50">
      <h2 className="text-3xl font-bold mb-12">لماذا نحن؟</h2>
      <div className="grid md:grid-cols-3 gap-8 ">
        {features.map((f, i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer"
          >
            {f.icon}
            <p className="text-lg font-semibold">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
