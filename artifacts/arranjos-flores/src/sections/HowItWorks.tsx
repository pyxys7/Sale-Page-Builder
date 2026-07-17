export function HowItWorks() {
  const receive = [
    "Finalize a compra pelo checkout seguro.",
    "Aguarde a confirmação do pagamento.",
    "Receba por e-mail o link do Google Drive.",
    "Abra ou baixe os materiais pelo celular ou computador.",
  ];

  const apply = [
    "Escolha os modelos que deseja oferecer.",
    "Organize os custos e defina seus preços.",
    "Crie opções econômica, clássica e premium.",
    "Use mensagens prontas no atendimento.",
    "Apresente seus arranjos pelo WhatsApp.",
    "Registre e organize os pedidos recebidos.",
  ];

  return (
    <section className="py-12 bg-[#F8FAFC]">
      <div className="max-w-2xl mx-auto px-5">

        <h2 className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight text-center mb-6">
          COMO VOCÊ RECEBE E COMEÇA A UTILIZAR
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* Receive */}
          <div className="bg-white rounded-[18px] p-5 border border-gray-100 shadow-sm">
            <div className="inline-block bg-[#DCEEFF] text-[#125386] font-black text-xs uppercase px-3 py-1 rounded-full mb-4">
              COMO VOCÊ RECEBE
            </div>
            <ol className="space-y-3">
              {receive.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#125386] text-white text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-gray-600 text-sm leading-snug">{item}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Apply */}
          <div className="bg-white rounded-[18px] p-5 border border-gray-100 shadow-sm">
            <div className="inline-block bg-[#d1fae5] text-[#153D2C] font-black text-xs uppercase px-3 py-1 rounded-full mb-4">
              COMO VOCÊ APLICA
            </div>
            <ol className="space-y-3">
              {apply.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#17B957] text-white text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-gray-600 text-sm leading-snug">{item}</p>
                </li>
              ))}
            </ol>
          </div>

        </div>

      </div>
    </section>
  );
}
