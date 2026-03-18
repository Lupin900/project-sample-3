function ExecuteScript(strId)
{
  switch (strId)
  {
      case "68uk0xwYblW":
        Script1();
        break;
      case "6CwyWAxZaAw":
        Script2();
        break;
      case "6fB3cOaJGpa":
        Script3();
        break;
      case "68OffonRKPc":
        Script4();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  player.once(() => {
const target = object('6lhUzeYKwFl');
const duration = 750;
const easing = 'ease-out';
const id = '6HkSsOXsOo0';
const pulseAmount = 0.07;
const delay = 4483;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script2 = function()
{
  player.once(() => {
const target = object('6YEVIwnvywa');
const duration = 750;
const easing = 'ease-out';
const id = '5VxwAOe8ls6';
const pulseAmount = 0.07;
const delay = 7535;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script3 = function()
{
  player.once(() => {
const target = object('5lEXjNnlzN2');
const duration = 750;
const easing = 'ease-out';
const id = '5XwgU4ni9k6';
const pulseAmount = 0.07;
const delay = 6131;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script4 = function()
{
  player.once(() => {
const target = object('6fAoHksCLdz');
const duration = 750;
const easing = 'ease-out';
const id = '5nGVdXQXEoj';
const pulseAmount = 0.07;
const delay = 6771;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

};
