import FeedbackCard from "../ui/FeedbackCard";

function ResumeMissingSkills({
  missingSkills,
  setMissingSkills,
}) {

  if (!missingSkills) return null;

  return (
    <div className="bg-slate-900 rounded-3xl p-8 mt-8">

      <h2 className="text-2xl font-bold text-yellow-400 mb-6">
        🚀 Missing Skills
      </h2>

      <pre className="whitespace-pre-wrap leading-8">
        {missingSkills}
      </pre>

      {setMissingSkills && (
        <FeedbackCard
          response={missingSkills}
          onImprove={(improved) => setMissingSkills(improved)}
        />
      )}

    </div>
  );
}

export default ResumeMissingSkills;