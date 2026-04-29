import { clients } from '../data/mock';

function ClientLogo({ client }) {
  if (client.name === 'Reliance') {
    return (
      <div className="rounded-xl border border-slate-200 px-5 py-3 text-center">
        <p className="text-lg font-semibold" style={{ color: client.color }}>
          {client.name}
        </p>
        <p className="text-xs text-slate-500">{client.subtitle}</p>
      </div>
    );
  }

  if (client.name === 'Bayer') {
    return (
      <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-transparent bg-gradient-to-r from-green-500 to-blue-500 p-[2px]">
        <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-xs font-bold text-slate-700">BAYER</div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 px-7 py-4 text-center">
      <p
        className={`text-2xl font-bold ${
          client.name === 'IBM' ? 'tracking-[0.4em]' : client.name === 'ADP' ? 'tracking-wide' : 'tracking-normal'
        }`}
        style={{ color: client.color }}
      >
        {client.name}
      </p>
    </div>
  );
}

export default function Clients() {
  return (
    <section id="clients" className="section-wrap py-20">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-textDark md:text-5xl">
          Our Proven <span className="text-primary">Partnerships</span>
        </h2>
        <p className="mt-3 text-lg text-textGray">
          Successful Collaborations With the <span className="text-primary">Industry&apos;s Best</span>
        </p>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-7 md:gap-10">
        {clients.map((client) => (
          <ClientLogo client={client} key={client.name} />
        ))}
      </div>
    </section>
  );
}
