export default function HomePage() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">
        Selamat Datang 👋
      </h1>
      <p className="text-gray-600 leading-relaxed">
        Temukan berbagai kutipan inspiratif yang bisa bikin harimu lebih produktif.
      </p>

      <div className="mt-6 bg-gradient-to-r from-blue-500 to-indigo-500 
        text-white p-5 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold">
          “Konsistensi kecil mengalahkan niat besar.”
        </h2>
        <p className="mt-2 text-sm opacity-80">
          – Daily Quotes
        </p>
      </div>
    </div>
  );
}
