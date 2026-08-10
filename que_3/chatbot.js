const answers = {
  hello :"Hello User",
  course:"Node.js programming",
  college:"VNSGU",
  bye:"Good Bye"
};
function reply(question){
  question = question.toLowerCase();

  return answers[question] || "Sorry, i don't know answer";
}

module.exports = reply;