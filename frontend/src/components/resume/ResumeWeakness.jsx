function ResumeWeakness({ weaknesses }) {

  if (!weaknesses) return null;

  return (

    <div className="bg-slate-900 rounded-3xl p-8 mt-8 shadow-lg">

      <h2 className="text-3xl font-bold text-red-400 mb-6">
        ❌ Resume Weaknesses
      </h2>

      <p className="text-slate-400 mb-6">
        AI identified the following areas that can be improved.
      </p>

      <div className="bg-slate-800 rounded-2xl p-6">

        <pre className="whitespace-pre-wrap leading-8 text-slate-200">
          {weaknesses}
        </pre>

      </div>

    </div>

  );

}

export default ResumeWeakness;