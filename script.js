const socket = io("http://localhost:5000");
const API = "http://localhost:5000/api/polls";

async function loadPoll() {
  try {
    const res = await fetch(API);
    const polls = await res.json();

    if (!polls.length) return;

    const poll = polls[0];

    document.getElementById("poll").innerHTML = `
      <h2>${poll.question}</h2>
      ${poll.options.map((opt, i) => `
        <button onclick="vote('${poll._id}', ${i})">
          ${opt.text} — ${opt.votes}
        </button>
      `).join("")}
    `;
  } catch (err) {
    console.log("Error loading poll:", err);
  }
}

async function vote(id, index) {
  await fetch(`${API}/vote/${id}/${index}`, {
    method: "POST"
  });

  loadPoll();
}

// initial load
loadPoll();


socket.on("pollUpdated", (updatedPoll) => {
  loadPollFromData(updatedPoll);
});
function loadPollFromData(poll) {
  document.getElementById("poll").innerHTML = `
    <h2>${poll.question}</h2>
    ${poll.options.map((opt, i) => `
      <button onclick="vote('${poll._id}', ${i})">
        ${opt.text} — ${opt.votes}
      </button>
    `).join("")}
  `;
}
async function loadPoll() {
  const res = await fetch(API);
  const polls = await res.json();

  if (polls.length) {
    loadPollFromData(polls[0]);
  }
}