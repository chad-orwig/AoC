import input from "./input";
import { Coordinates } from 'lib';

const tree = '#';
const ground = '.';
const max = 140;


const coords = Coordinates.fromInputMap(input);
let count = 0;

coords.forEach((v, c) => {
  if(v === tree){
    const maxSquareLength = Math.min(max - c[0], max - c[1]);
    for(let i = 1; i <= maxSquareLength; i++) {
      if(coords.get([c[0] + i, c[1]]) === tree)
        if(coords.get([c[0], c[1] + i]) === tree)
          if(coords.get([c[0] + i, c[1] + i]) === tree)
              count++;
    }
  }

});

console.log(count);

count = 0;

coords.forEach((v, c) => {
  const maxSquareLength = Math.min(max - c[0], max - c[1]);
  for(let i = 1; i <= maxSquareLength; i++) {
    for(let j = 0; j < i; j++) {
      if(coords.get([c[0] + j, c[1]]) === tree)
        if(coords.get([c[0] + i, c[1] + j]) === tree)
          if(coords.get([c[0] + i - j, c[1] + i]) === tree)
            if(coords.get([c[0], c[1] + i - j]) === tree)
              count++;
    }
  }
  
});

console.log(count);