import LeasingCalculator from "../components/LeasingCalculator";

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <section className="py-10 text-center">
        <h1 className="text-4xl font-bold mb-4">Kalkulator Leasingowy</h1>
        <p className="text-lg text-gray-600 mb-8">
          Oblicz szybko ratę leasingu i złóż zapytanie online.
        </p>
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
          <LeasingCalculator />
        </div>
      </section>
      <footer className="text-center text-sm text-gray-500 py-6">
        © {new Date().getFullYear()} EURO SPACIA TRANS Mateo Škopeć. Wszelkie prawa zastrzeżone.
      </footer>
    </main>
  );
}

