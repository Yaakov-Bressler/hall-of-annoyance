// Shared nav + registry. Nothing here (or anywhere on this site) collects or sends data.
window.ANNOY = [
 ["password","The Password Oracle","Each letter is judged. Individually. Harshly."],
 ["delete-account","The Delete Switch","A yes/no toggle that's actually a sliding-block puzzle."],
 ["flag","Draw Your Country","Country picker? Just draw the flag."],
 ["pi-birthday","Birthday in Pi","Find your birthday somewhere inside the digits of π."],
 ["phone","Phone Calculator","Enter your phone number with arithmetic only."],
 ["success","Fatal Success","Your browser ran into a success and needs to celebrate."],
 ["runaway","The Shy Button","The submit button really doesn't want to be clicked."],
 ["cookies","Cookie Hydra","Decline one cookie banner, two more appear."],
 ["fake-close","Find the Real ✕","Twelve close buttons. One works. Maybe."],
 ["volume","Volume Catapult","Set the volume by launching a ball. Physics!"],
 ["captcha","Existential CAPTCHA","Prove you're human by answering unanswerable questions."],
 ["date","Day-by-Day Date Picker","Pick your birthday starting from January 1st, year 1."],
 ["scroll","Terms of Molasses","Scroll to the bottom to agree. Scrolling is… different here."],
 ["name","Alphabet Slot Machine","Type your name with a one-armed bandit."],
 ["loading","The Loading Bar of Doubt","It loads only while you encourage it."],
 ["newsletter","Guilt-Trip Newsletter","The 'No thanks' button has feelings."],
 ["chatbot","Helpful Hank","A support chat widget that will not leave you alone."],
 ["checkbox","The Unchecking Checkbox","'I agree' gets bored and unchecks itself."],
 ["unsubscribe","Unsubscribe Labyrinth","Double negatives all the way down."],
 ["email-slider","Email by Slider","Type your email one character at a time with a slider."]
];
(function(){
  const here = document.body.dataset.page;
  if(!here) return;
  const i = ANNOY.findIndex(a=>a[0]===here);
  const nxt = ANNOY[(i+1)%ANNOY.length], prv = ANNOY[(i-1+ANNOY.length)%ANNOY.length];
  const bar = document.createElement('div');
  bar.className='topbar';
  bar.innerHTML = `<a href="../index.html">🏠 Hall of Annoyance</a><span class="n">Exhibit ${i+1} of ${ANNOY.length}</span><span><a href="${prv[0]}.html">← prev</a> &nbsp; <a href="${nxt[0]}.html">next →</a></span>`;
  document.body.prepend(bar);
  document.title = ANNOY[i][1] + " · Hall of Annoyance";
})();
// tiny helpers
window.$ = s=>document.querySelector(s);
window.rnd = (a,b)=>Math.floor(Math.random()*(b-a+1))+a;
window.say = (el,txt,cls)=>{el.textContent=txt;el.className='msg '+(cls||'');};
