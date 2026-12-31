const express = require("express");
const http = require("http");
const os = require("os");
const path = require("path");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = Number(process.env.PORT || 0);
const rooms = new Map();
const bank = [
["En quelle année YouTube a-t-il été créé ?","2005",["2002","2005","2008","2010"],"YouTube"],
["Quel réseau social s'appelait auparavant Musical.ly ?","TikTok",["Instagram","TikTok","Snapchat","Twitch"],"TikTok"],
["En quelle année Instagram a-t-il été lancé ?","2010",["2008","2010","2012","2015"],"Instagram"],
["Qui a créé Facebook ?","Mark Zuckerberg",["Bill Gates","Mark Zuckerberg","Steve Jobs","Jack Dorsey"],"Facebook"],
["Comment s'appelle le format vidéo court de YouTube ?","Shorts",["Reels","Shorts","Stories","Clips"],"YouTube"],
["Que signifie « DM » ?","Message privé",["Donnée mobile","Message privé","Mode direct","Document média"],"Culture web"],
["Quel site est connu pour ses pages modifiables par les internautes ?","Wikipédia",["Netflix","Wikipédia","Spotify","Vinted"],"Internet"],
["Quel réseau est historiquement associé au hashtag ?","Twitter",["Twitter","WhatsApp","YouTube","Discord"],"X / Twitter"],
["Quel service est connu pour le streaming de jeux vidéo ?","Twitch",["Twitch","Dropbox","Shazam","Waze"],"Internet"],
["Que désigne un mème Internet ?","Un contenu humoristique repris et partagé",["Un antivirus","Un contenu humoristique repris et partagé","Un mot de passe","Un navigateur"],"Culture web"],
["Quel navigateur est développé par Google ?","Chrome",["Firefox","Safari","Chrome","Edge"],"Internet"],
["En quelle année Twitter a-t-il été lancé ?","2006",["2004","2006","2009","2011"],"X / Twitter"],
["Quelle entreprise possède Instagram ?","Meta",["Google","Meta","Microsoft","Amazon"],"Instagram"],
["Quel réseau social utilise principalement des épingles visuelles ?","Pinterest",["Pinterest","Discord","X","Twitch"],"Internet"],
["Comment appelle-t-on une vidéo qui se propage très rapidement ?","Virale",["Privée","Virale","Brouillon","Archivées"],"Culture web"],
["Quel outil permet de discuter dans des serveurs thématiques ?","Discord",["Discord","Excel","Maps","Photos"],"Internet"],
["Que signifie « POV » dans une vidéo ?","Point de vue",["Photo officielle","Point de vue","Page ouverte","Partage original"],"Culture web"],
["Quel réseau social est connu pour ses vidéos éphémères et ses filtres ?","Snapchat",["LinkedIn","Snapchat","Pinterest","Reddit"],"Snapchat"],
["Comment appelle-t-on le texte qui accompagne une publication ?","Légende",["Filtre","Légende","Profil","Lien"],"Culture web"],
["Quel service appartient à Google et permet de regarder des vidéos ?","YouTube",["YouTube","Twitch","Dailymotion","Vimeo"],"YouTube"],
["Que signifie « abonnés » sur un réseau social ?","Personnes qui suivent un compte",["Comptes bloqués","Personnes qui suivent un compte","Messages supprimés","Publications aimées"],"Culture web"],
["Quel est le rôle d'un algorithme de recommandation ?","Proposer du contenu susceptible d'intéresser",["Réparer l'écran","Proposer du contenu susceptible d'intéresser","Créer un mot de passe","Éteindre le téléphone"],"Internet"],
["Quel service de microblogging a remplacé le nom Twitter ?","X",["Threads","X","Mastodon","Tumblr"],"X / Twitter"],
["Quel réseau social est associé au bouton « J'aime » et aux pages ?","Facebook",["Facebook","Twitch","Reddit","BeReal"],"Facebook"],
["Comment appelle-t-on une personne qui crée du contenu en ligne ?","Créateur ou créatrice de contenu",["Modérateur uniquement","Créateur ou créatrice de contenu","Abonné fantôme","Développeur système"],"Culture web"],
["Que veut dire « spoiler » ?","Révéler un élément important d'une histoire",["Faire une capture","Révéler un élément important d'une histoire","Changer de pseudo","Bloquer un compte"],"Culture web"],
["Quel format Instagram permet de publier des vidéos courtes ?","Reels",["Shorts","Reels","Pins","Spaces"],"Instagram"],
["À quoi sert un mot-dièse ou hashtag ?","Regrouper des publications par thème",["Chiffrer un compte","Regrouper des publications par thème","Supprimer les pubs","Changer la police"],"Culture web"],
["Quel service permet de publier des messages courts et des fils de discussion ?","X",["X","Netflix","Spotify","Canva"],"X / Twitter"],
["Quel site est surtout connu pour ses vidéos en direct et ses replays de jeux ?","Twitch",["Twitch","Pinterest","Vinted","Doctolib"],"Twitch"],
["Que signifie « liker » une publication ?","Indiquer qu'on l'apprécie",["La télécharger","Indiquer qu'on l'apprécie","La signaler automatiquement","La masquer"],"Culture web"],
["Quel réseau social est connu pour son format « BeReal » quotidien ?","BeReal",["BeReal","LinkedIn","Reddit","Tumblr"],"Internet"],
["Quel est le nom d'une page personnelle sur un réseau social ?","Profil",["Serveur","Profil","Hashtag","Filtre"],"Culture web"],
["Que faut-il faire face à un lien suspect reçu par message ?","Éviter de cliquer et vérifier la source",["Cliquer vite","Éviter de cliquer et vérifier la source","Le transférer à tous","Donner son mot de passe"],"Sécurité web"],
["Quel service de partage de vidéos appartient à ByteDance ?","TikTok",["TikTok","YouTube","Vimeo","Dailymotion"],"TikTok"],
["Comment appelle-t-on une discussion publique composée de plusieurs messages liés ?","Fil",["Story","Fil","Bio","Reel"],"X / Twitter"],
["Quel réseau social professionnel permet de publier un parcours professionnel ?","LinkedIn",["Instagram","LinkedIn","Snapchat","Twitch"],"Internet"],
["Que signifie « FAQ » ?","Foire aux questions",["Fichier audio qualité","Foire aux questions","Format à quatre cases","Fil d'actualité quotidien"],"Internet"],
["Quel élément protège l'accès à un compte ?","Mot de passe",["Hashtag","Mot de passe","Filtre","Emoji"],"Sécurité web"],
["Comment appelle-t-on le fait de mentionner un compte avec @ ?","Taguer",["Taguer","Streamer","Scroller","Liker"],"Culture web"]
];
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
app.use(express.static(path.join(__dirname, "www")));
app.get("/health", (_req, res) => res.json({ ok: true, rooms: rooms.size }));
app.get("/lan", (_req, res) => {
  const addresses = [];
  for (const list of Object.values(os.networkInterfaces())) for (const item of list || []) {
    if (item.family === "IPv4" && !item.internal) addresses.push(item.address);
  }
  res.json({ addresses, port: server.address()?.port || PORT });
});
function publicPlayers(room) {
  return [...room.players.values()].map(p => ({ name: p.name, score: p.score, finished: p.finished }))
    .sort((a, b) => b.score - a.score);
}
function sendPlayers(code) { const room = rooms.get(code); if (room) io.to(code).emit("players-update", publicPlayers(room)); }
function openQuestion(code) {
  const room = rooms.get(code);
  if (!room || room.status !== "playing") return;
  if (room.currentIndex >= room.questions.length) {
    room.status = "finished";
    io.to(code).emit("game-over", { leaderboard: publicPlayers(room) });
    return;
  }
  room.responses = new Map();
  const q = room.questions[room.currentIndex];
  io.to(code).emit("question-open", { index: room.currentIndex, question: q[0], options: q[2], category: q[3], duration: 15 });
  clearTimeout(room.questionTimer);
  room.questionTimer = setTimeout(() => revealQuestion(code), 15000);
}
function revealQuestion(code) {
  const room = rooms.get(code);
  if (!room || room.status !== "playing" || !room.responses) return;
  clearTimeout(room.questionTimer);
  const q = room.questions[room.currentIndex];
  const answers = [...room.players.entries()].map(([id, p]) => {
    const answer = room.responses.has(id) ? room.responses.get(id) : null;
    const correct = answer === q[1];
    if (correct) p.score++;
    return { name: p.name, answer, correct, answered: room.responses.has(id) };
  });
  io.to(code).emit("question-results", { index: room.currentIndex, correctAnswer: q[1], answers, leaderboard: publicPlayers(room) });
  clearTimeout(room.revealTimer);
  room.revealTimer = setTimeout(() => {
    room.currentIndex++;
    openQuestion(code);
  }, 4500);
}
io.on("connection", socket => {
  socket.on("create-room", ({ name }) => {
    let code;
    do { code = Math.random().toString(36).slice(2, 8).toUpperCase(); } while (rooms.has(code));
    const questions = shuffle(bank).slice(0, 10);
    const room = { host: socket.id, status: "waiting", questions, players: new Map(), currentIndex: 0, responses: new Map(), questionTimer: null, revealTimer: null };
    rooms.set(code, room); socket.join(code); socket.data.room = code;
    socket.emit("room-created", { code, questions, players: publicPlayers(room) }); sendPlayers(code);
  });
  socket.on("join-room", ({ name, code }) => {
    code = String(code || "").toUpperCase();
    const room = rooms.get(code);
    if (!room || room.status !== "waiting") { socket.emit("room-error", "Code invalide ou partie déjà commencée."); return; }
    if (room.players.size >= 20) { socket.emit("room-error", "Ce salon est complet (20 joueurs maximum)."); return; }
    room.players.set(socket.id, { name: String(name || "Joueur").slice(0, 18), score: 0, index: 0, finished: false });
    socket.join(code); socket.data.room = code;
    socket.emit("room-joined", { code, questions: room.questions, players: publicPlayers(room) }); sendPlayers(code);
  });
  socket.on("start-room", ({ code }) => {
    const room = rooms.get(code);
    if (!room || room.host !== socket.id || room.status !== "waiting") return;
    room.status = "playing"; room.currentIndex = 0; io.to(code).emit("game-started", { questions: room.questions }); openQuestion(code);
  });
  socket.on("restart-room", ({ code }) => {
    const room = rooms.get(code);
    if (!room || room.host !== socket.id) return;
    clearTimeout(room.questionTimer); clearTimeout(room.revealTimer);
    room.questions = shuffle(bank).slice(0, 10);
    room.currentIndex = 0; room.responses = new Map();
    room.status = "playing";
    for (const player of room.players.values()) {
      player.score = 0;
      player.index = 0;
      player.finished = false;
    }
    io.to(code).emit("game-started", { questions: room.questions });
    sendPlayers(code); openQuestion(code);
  });
  socket.on("answer", ({ code, answer, questionIndex }) => {
    const room = rooms.get(code), p = room && room.players.get(socket.id);
    if (!room || room.status !== "playing" || !p || questionIndex !== room.currentIndex || room.responses.has(socket.id)) return;
    room.responses.set(socket.id, answer == null ? null : String(answer));
    if (room.responses.size >= room.players.size) revealQuestion(code);
  });
  socket.on("finished", ({ code }) => {
    const room = rooms.get(code), p = room && room.players.get(socket.id);
    if (!room || !p) return;
    p.finished = true;
    const leaderboard = publicPlayers(room);
    io.to(code).emit("player-finished", { leaderboard }); io.to(code).emit("leaderboard", leaderboard);
  });
  socket.on("leave-room", () => leave(socket));
  socket.on("disconnect", () => leave(socket));
});
function leave(socket) {
  const code = socket.data.room;
  if (!code) return;
  const room = rooms.get(code); socket.data.room = null; socket.leave(code);
  if (!room) return;
  room.players.delete(socket.id);
  if (room.players.size === 0) { rooms.delete(code); return; }
  if (room.host === socket.id) room.host = room.players.keys().next().value;
  sendPlayers(code);
}
function start() {
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(PORT, "0.0.0.0", () => { server.removeListener("error", reject); resolve(server.address()); });
  });
}
function stop() { return new Promise(resolve => server.listening ? server.close(resolve) : resolve()); }
module.exports = { start, stop };
