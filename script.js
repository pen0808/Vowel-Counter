let sentence = prompt("Make a sentence");
let count = 0;

for(let i = 0; i<sentence.length; i++){
  let letter = sentence[i];

  if(letter === "a"){
    count++;
  }else if(letter === "e"){
    count++;
  }else if(letter === "i"){
    count++;
  }else if(letter === "o"){
    count++;
  }else if(letter === "u"){
    count++;
  }
}

alert("Total vowels: " + count);