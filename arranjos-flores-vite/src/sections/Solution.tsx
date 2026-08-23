export function Solution() {
  return (
    <section className="py-12 bg-[#FFF8E8]">
      <div className="max-w-lg mx-auto px-5 text-center">
        <h2 data-reveal className="font-montserrat font-black text-2xl sm:text-3xl text-[#132238] uppercase leading-tight mb-2.5">
          VOCÊ NÃO PRECISA INVENTAR UM ARRANJO NOVO PARA CADA CLIENTE
        </h2>
        <p data-reveal className="text-gray-600 text-sm leading-relaxed mb-4" style={{ '--reveal-delay': '90ms' } as React.CSSProperties}>
          O que você precisa é de uma seleção de modelos que possa repetir, adaptar e
          apresentar com preços claros.
        </p>
        <p data-reveal className="text-gray-600 text-sm leading-relaxed mb-6" style={{ '--reveal-delay': '140ms' } as React.CSSProperties}>
          Com o pacote, você escolhe quais arranjos deseja oferecer, organiza os custos e
          utiliza mensagens prontas para apresentar opções de forma mais profissional.
        </p>
        <div data-reveal="image" className="bg-[#153D2C] text-white font-black text-sm sm:text-base uppercase py-4 px-6 rounded-[14px] tracking-wide" style={{ '--reveal-delay': '190ms' } as React.CSSProperties}>
          PARE DE ENVIAR FOTOS SOLTAS E COMECE A APRESENTAR PRODUTOS.
        </div>
      </div>
    </section>
  );
}
