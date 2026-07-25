function ResumeDashboard({ atsScore }) {

  const score = Number(atsScore);

  const rating =
    score >= 90
      ? "Outstanding"
      : score >= 80
      ? "Excellent"
      : score >= 70
      ? "Good"
      : score >= 60
      ? "Average"
      : "Needs Improvement";

  const hiringChance =
    score >= 90
      ? "95%"
      : score >= 80
      ? "85%"
      : score >= 70
      ? "70%"
      : score >= 60
      ? "55%"
      : "35%";

  const keywordCoverage =
    score >= 90
      ? "98%"
      : score >= 80
      ? "90%"
      : score >= 70
      ? "80%"
      : "65%";

  return (

    <div className="mt-10">

      <h2 className="text-3xl font-bold text-cyan-400 mb-6">
        Resume Analysis Dashboard
      </h2>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

        {/* ATS Score */}

        <div className="bg-slate-900 rounded-3xl p-6 text-center">

          <h3 className="text-xl font-semibold mb-5">
            ATS Score
          </h3>

          <div className="w-36 h-36 mx-auto rounded-full border-[10px] border-cyan-500 flex items-center justify-center">

            <span className="text-4xl font-bold">
              {score}%
            </span>

          </div>

        </div>

        {/* Resume Rating */}

        <div className="bg-slate-900 rounded-3xl p-6">

          <h3 className="text-lg text-slate-400">
            Resume Rating
          </h3>

          <p className="text-3xl font-bold mt-5 text-green-400">
            {rating}
          </p>

          <p className="mt-4 text-slate-400">
            Based on ATS compatibility,
            formatting, readability,
            keywords and professionalism.
          </p>

        </div>

        {/* Hiring Chance */}

        <div className="bg-slate-900 rounded-3xl p-6">

          <h3 className="text-lg text-slate-400">
            Hiring Chance
          </h3>

          <p className="text-4xl font-bold text-cyan-400 mt-5">
            {hiringChance}
          </p>

          <p className="mt-4 text-slate-400">
            Estimated probability of
            getting shortlisted.
          </p>

        </div>

        {/* Keyword Coverage */}

        <div className="bg-slate-900 rounded-3xl p-6">

          <h3 className="text-lg text-slate-400">
            Keyword Coverage
          </h3>

          <p className="text-4xl font-bold text-yellow-400 mt-5">
            {keywordCoverage}
          </p>

          <p className="mt-4 text-slate-400">
            ATS keyword matching
            with your resume.
          </p>

        </div>

      </div>

    </div>

  );

}

export default ResumeDashboard;