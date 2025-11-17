import { Quotes } from "../data/quotes";

export default function QuotesPage() {
  return (
    <div className="p-6 space-y-4 pb-24">
      <h1 className="text-2xl font-bold text-gray-800 mb-3">
        Kumpulan Quotes ✨
      </h1>

      {Quotes.map((q) => (
        <div 
          key={q.id} 
          className="bg-white p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition"
        >
          <p className="italic text-gray-800 text-lg">
            "{q.text}"
          </p>
          <p className="text-sm text-gray-500 mt-2">
            – {q.author}
          </p>
        </div>
      ))}
    </div>
  );
}
