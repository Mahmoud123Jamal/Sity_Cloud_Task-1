export default function Footer() {
 const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-950 text-white text-center py-6">
      <h3 className="font-bold text-lg">غرابه للإلكترونيات</h3>
      <p className="text-sm opacity-70">© {currentYear} جميع الحقوق محفوظة</p>
    </footer>
  );
}
