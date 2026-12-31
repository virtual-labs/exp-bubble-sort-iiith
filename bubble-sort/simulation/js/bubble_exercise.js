class Bubble_sort{
  constructor(){
    this.iterator1 = 0;
    this.iterator2 = 0;
    this.numOfCards = 6;
    this.finished = false;
    this.action = 0;
    this.fn_name = "";
    this.card;
    this.comparisons = 0;
    this.swaps = 0;
    this.operation = "";
    this.interval = 0;
    this.iterations = 0;
    this.num = [];
    this.copy_array = [];
    this.undo_array = [];
    this.undo_index = 0;
    // For each recorded step: whether it was the right Bubble Sort choice,
    // and a description used in the feedback (kept in step with undo_index).
    this.step_ok = [];
    this.step_text = [];
  };
};
let bubble_artefact = new Bubble_sort();

function main_functions()
{ 
  randomise();
  handlers();
};
document.body.onload = function() {main_functions();}
    function handlers(){
    document.getElementById("start").onclick = function() {start_sort();};
    document.getElementById("reset").onclick = function() {reload();};
    document.getElementById("undo").onclick = function() {undo();};
    // Swap, Next and Undo only work after Start.
    setEnabled(["next", "swap", "undo"], false);
    };

function setEnabled(ids, on){
  for(var k = 0; k < ids.length; k++){
    document.getElementById(ids[k]).disabled = !on;
    document.getElementById(ids[k]).style.backgroundColor = on ? "#288ec8" : "grey";
  }
};

// Remember whether the chosen step was the right Bubble Sort step.
function recordStep(ok, text){
  bubble_artefact.step_ok[bubble_artefact.undo_index] = ok;
  bubble_artefact.step_text[bubble_artefact.undo_index] = text;
};

function randomise()
{
  var classToFill = document.getElementById("cards");
    for (var i = 0; i < bubble_artefact.numOfCards; i++) {
          bubble_artefact.num[i] = Math.floor(Math.random() * 90 + 10);
          bubble_artefact.copy_array[i] = bubble_artefact.num[i];
          var temp = document.createElement("div");
          temp.className = "card";
          temp.innerHTML = bubble_artefact.num[i];
          temp.style.fontStyle = "normal";
          temp.style.color = "white";
          classToFill.appendChild(temp);
      }
};


function compare(i, j)
{
  bubble_artefact.comparisons++;
  document.getElementById("ins").innerHTML = "Number of iterations: "+bubble_artefact.iterations;
  for(var k = 0; k < bubble_artefact.numOfCards; k++)
  {
    if(k == i || k == j) { bubble_artefact.card[k].style.backgroundColor = "#a4c652"; } else { bubble_artefact.card[k].style.backgroundColor = "#288ec8"; }
  }
  if(eval(bubble_artefact.card[j].innerHTML) < eval(bubble_artefact.card[i].innerHTML))
    return true;
  else
    return false;
};



function swap(i, j)
{
  bubble_artefact.swaps++;
  var temp;
  document.getElementById("ins").innerHTML += "<p>Swapping " + bubble_artefact.card[i].innerHTML + " and " + bubble_artefact.card[j].innerHTML + "</p>";
  temp = bubble_artefact.num[j];
  bubble_artefact.num[j] = bubble_artefact.num[i];
  bubble_artefact.num[i] = temp;
  temp = eval(bubble_artefact.card[j].innerHTML);
  bubble_artefact.card[j].innerHTML = eval(bubble_artefact.card[i].innerHTML);
  bubble_artefact.card[i].innerHTML = temp;
};



function bubble()
{
  if(bubble_artefact.iterator1 < bubble_artefact.numOfCards-2)
  {
    bubble_artefact.iterator1++;
    bubble_artefact.iterator2++;
  }
  else
  {
    bubble_artefact.finished = true;
    bubble_artefact.iterations++;
    bubble_artefact.iterator1 = 0;
    bubble_artefact.iterator2 = 1;
  }
};


function check_swap(){
  var a = eval(bubble_artefact.card[bubble_artefact.iterator1].innerHTML);
  var b = eval(bubble_artefact.card[bubble_artefact.iterator2].innerHTML);
  recordStep(a > b, "you swapped " + a + " and " + b + ", which were already in order");
  swap(bubble_artefact.iterator1, bubble_artefact.iterator2);
  compare(bubble_artefact.iterator1, bubble_artefact.iterator2);
  bubble_artefact.undo_array[bubble_artefact.undo_index++] = 1;
  document.getElementById("ins").innerHTML = "Number of iterations: "+bubble_artefact.iterations;
};


function check_next(){
  var a = eval(bubble_artefact.card[bubble_artefact.iterator1].innerHTML);
  var b = eval(bubble_artefact.card[bubble_artefact.iterator2].innerHTML);
  recordStep(!(a > b), "you moved on without swapping " + a + " and " + b + ", which were out of order");
  window[bubble_artefact.fn_name]();
  compare(bubble_artefact.iterator1, bubble_artefact.iterator2);
  document.getElementById("ins").innerHTML = "Number of iterations: "+bubble_artefact.iterations;
  bubble_artefact.undo_array[bubble_artefact.undo_index++] = 2;
  if(bubble_artefact.iterations == bubble_artefact.numOfCards - 1)
  {
    document.getElementById("next").disabled = true;
    document.getElementById("swap").disabled = true;
    document.getElementById("next").style.backgroundColor = "grey";
    document.getElementById("swap").style.backgroundColor = "grey";
  }
};

function undo(){
  if(bubble_artefact.undo_index >= 1)
  {
    var top = --bubble_artefact.undo_index;
    if(top >= -1)
    {
      if(bubble_artefact.undo_array[top] == 1)
      { 
        swap(bubble_artefact.iterator1, bubble_artefact.iterator2);
        compare(bubble_artefact.iterator1, bubble_artefact.iterator2);
      }else
      {
        if(bubble_artefact.iterator1==0)
        {
          bubble_artefact.iterator1 = bubble_artefact.numOfCards-2;
          bubble_artefact.iterator2 = bubble_artefact.numOfCards-1;
          bubble_artefact.iterations--;
         document.getElementById("ins").innerHTML = "Number of iterations: "+bubble_artefact.iterations;
         if(bubble_artefact.iterations < bubble_artefact.numOfCards - 1)
          {
            document.getElementById("next").disabled = false;
            document.getElementById("swap").disabled = false;
            document.getElementById("next").style.backgroundColor = "#288ec8";
            document.getElementById("swap").style.backgroundColor = "#288ec8";
          }
        }else{
        bubble_artefact.iterator1--;
        bubble_artefact.iterator2--;
      }
        compare(bubble_artefact.iterator1, bubble_artefact.iterator2);
      }
    }
  }
};

function submit(){
  bubble_artefact.copy_array.sort(function(a, b) { return a - b; });
  var flag=0;
  
  for(var i = 0; i < bubble_artefact.numOfCards; i++)
    if(bubble_artefact.num[i] != bubble_artefact.copy_array[i])
      flag=1;

  // The array must be sorted and every step must follow Bubble Sort.
  var wrong = -1;
  for(var k = 0; k < bubble_artefact.undo_index; k++)
    if(!bubble_artefact.step_ok[k]) { wrong = k; break; }

  if(flag == 0 && wrong == -1){
      document.getElementById("ins").innerHTML = "CORRECT ANSWER. Every step followed Bubble Sort and the array is sorted.";
      document.getElementById("next").disabled = true;
      document.getElementById("start").disabled = true;
      document.getElementById("swap").disabled = true;
      document.getElementById("undo").disabled = true;
      document.getElementById("next").style.backgroundColor = "grey";
      document.getElementById("start").style.backgroundColor = "grey";
      document.getElementById("swap").style.backgroundColor = "grey";
      document.getElementById("undo").style.backgroundColor = "grey";
  }
  else{
      if(wrong != -1)
        document.getElementById("ins").innerHTML = "INCORRECT ANSWER. Step " + (wrong + 1) + " was wrong: " + bubble_artefact.step_text[wrong] + ".";
      else
        document.getElementById("ins").innerHTML = "INCORRECT ANSWER. The array is not sorted yet.";
      document.getElementById("next").disabled = true;
      document.getElementById("start").disabled = true;
      document.getElementById("swap").disabled = true;
      document.getElementById("undo").disabled = true;
      document.getElementById("next").style.backgroundColor = "grey";
      document.getElementById("start").style.backgroundColor = "grey";
      document.getElementById("swap").style.backgroundColor = "grey";
      document.getElementById("undo").style.backgroundColor = "grey";
  }
};


function start_sort()
{
  document.getElementById("comment-box-smaller").style.visibility = "visible";
  bubble_artefact.card = document.querySelectorAll('.card');
  bubble_artefact.action = 1;
  bubble_artefact.finished = true;
  bubble_artefact.comparisons = 0;
  bubble_artefact.swaps = 0;
  bubble_artefact.fn_name = "bubble";
  
  bubble_artefact.iterator1 = 0;
  bubble_artefact.iterator2 = 1;
  bubble_artefact.operation = "Swap";
  compare(bubble_artefact.iterator1, bubble_artefact.iterator2);

  document.getElementById("start").value = "Submit";
  document.getElementById("start").onclick = function() {submit()};
  document.getElementById("swap").style.visibility = "visible";
  document.getElementById("next").style.visibility = "visible";

  document.getElementById("swap").onclick = function() { check_swap(); };
  document.getElementById("next").onclick = function() { check_next(); };

  document.getElementById("next").disabled = false;
  setEnabled(["next", "swap", "undo"], true);
};
function reload(){
  location.reload(true);
};
