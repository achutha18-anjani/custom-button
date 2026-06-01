let bgc = document.getElementById("bg");
let fc = document.getElementById("fc");
let fs = document.getElementById("fs");
let fw = document.getElementById("fw");
let pa = document.getElementById("pa");
let br = document.getElementById("br");
let apply = document.getElementById("apply");
let customb = document.getElementById("customb");
apply.onclick = function () {
  customb.style.color = fc.value;
  customb.style.backgroundColor = bgc.value;
  customb.style.fontSize = fs.value;
  customb.style.fontWeight = fw.value;
  customb.style.padding = pa.value;
  customb.style.borderRadius = br.value;
};
