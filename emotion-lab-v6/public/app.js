async function loadStories(){

const res = await fetch("/api/stories")

const data = await res.json()

let html=""

data.forEach(s=>{

html+=`
<div class="card">

<h3>${s.title}</h3>

<p>${s.content}</p>

<button onclick="vote(${s.id},'beta')">
💔 舔狗 ${s.beta_votes}
</button>

<button onclick="vote(${s.id},'based')">
👍 感人 ${s.based_votes}
</button>

</div>
`

})

document.getElementById("stories").innerHTML=html

}

async function vote(id,type){

await fetch("/api/vote",{

method:"POST",
headers:{'Content-Type':'application/json'},
body:JSON.stringify({id,type})

})

loadStories()

}

loadStories()