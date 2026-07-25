function InterviewHistory({ history }) {

  if (history.length === 0) return null;

  return (

    <div className="bg-slate-900 rounded-3xl p-8 mt-8">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        Interview History
      </h2>

      {history.map((item, index) => (

        <div
          key={index}
          className="bg-slate-800 rounded-xl p-5 mb-6"
        >

          <h3 className="font-bold text-cyan-300">
            Question {index + 1}
          </h3>

          <p className="mt-3 whitespace-pre-wrap">
            {item.question}
          </p>

          <h3 className="mt-5 font-bold text-green-400">
            Your Answer
          </h3>

          <p className="whitespace-pre-wrap">
            {item.answer}
          </p>

          <h3 className="mt-5 font-bold text-yellow-400">
            AI Score
          </h3>

          <p>{item.score}/100</p>

          <h3 className="mt-5 font-bold text-pink-400">
            AI Feedback
          </h3>

          <p className="whitespace-pre-wrap">
            {item.feedback}
          </p>

        </div>

      ))}

    </div>

  );

}

export default InterviewHistory;