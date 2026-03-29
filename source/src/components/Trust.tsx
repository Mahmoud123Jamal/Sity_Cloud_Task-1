import { Users, Star } from "lucide-react";

export default function Trust() {
  return (
    <section className="py-20 px-4 text-center bg-gray-50">
      <div className="grid md:grid-cols-3 gap-10">
        <div>
          <Users className="w-10 h-10 mx-auto text-blue-600 mb-2" />
          <h3 className="text-4xl font-bold">5000+</h3>
          <p className="text-gray-500">عميل</p>
        </div>
        <div>
          <Star className="w-10 h-10 mx-auto text-yellow-400 mb-2" />
          <h3 className="text-4xl font-bold">4.9</h3>
          <p className="text-gray-500">تقييم</p>
        </div>
        <div>
          <p className="italic bg-white p-6 rounded-xl shadow">
            "أفضل متجر إلكترونيات تعاملت معه!"
          </p>
        </div>
      </div>
    </section>
  );
}
