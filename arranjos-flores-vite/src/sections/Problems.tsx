export function Problems() {
  const pains = [
    "Não sabe quais modelos colocar no catálogo.",
    "Cobra no achismo e descobre tarde que perdeu.",
    "Manda foto solta no WhatsApp e o cliente some.",
    "A data chega. Você ainda não tá pronta.",
  ];

  return (
    <section className="py-10 bg-[#F8FAFC]">
      <div className="max-w-2xl mx-auto px-5">
        <h2 data-reveal className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight text-center mb-6">
          ISSO É VOCÊ?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {pains.map((text, i) => (
            <div key={i} data-reveal="card" className="bg-white rounded-[14px] px-5 py-4 border border-gray-100 shadow-sm flex items-start gap-3">
              <span className="text-[#E5252A] font-black text-lg leading-none mt-0.5 flex-shrink-0">✗</span>
              <p className="text-[#132238] font-semibold text-sm leading-snug">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
