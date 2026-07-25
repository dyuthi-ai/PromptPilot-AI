import personas from "../data/personas.js";
function PersonaSelector({ selected, setSelected }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
      {personas.map((persona) => (
        <button
          key={persona.id}
          onClick={() => setSelected(persona)}
          className={`rounded-xl p-4 transition ${
            selected?.id === persona.id
              ? "bg-cyan-500 text-white"
              : "bg-slate-800 hover:bg-slate-700"
          }`}
        >
          <div className="text-3xl">{persona.icon}</div>
          <div className="mt-2 font-semibold">
            {persona.name}
          </div>
        </button>
      ))}
    </div>
  );
}

export default PersonaSelector;