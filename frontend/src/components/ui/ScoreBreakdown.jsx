function Bar({title,value}){

return(

<div className="mb-6">

<div className="flex justify-between mb-2">

<p>{title}</p>

<p>{value}/10</p>

</div>

<div className="w-full bg-slate-700 rounded-full h-3">

<div

className="bg-cyan-500 h-3 rounded-full"

style={{

width:`${value*10}%`

}}

/>

</div>

</div>

)

}

function ScoreBreakdown({

communication,

technical,

confidence,

problemSolving,

}){

return(

<div className="bg-slate-900 rounded-3xl p-8 mt-8">

<h2 className="text-2xl font-bold text-cyan-400 mb-8">

AI Score Breakdown

</h2>

<Bar
title="Communication"
value={communication}
/>

<Bar
title="Technical"
value={technical}
/>

<Bar
title="Confidence"
value={confidence}
/>

<Bar
title="Problem Solving"
value={problemSolving}
/>

</div>

)

}

export default ScoreBreakdown;