
  
let myArray =[];
let htmlFullData = '';
function inputFunction(){
  let nameElement = document.querySelector(".js-name").value;
  let locationElement = document.querySelector(".js-location").value;
  myArray.push({name:nameElement, location:locationElement});
  console.log(myArray);
  const html = `<p>${nameElement} - ${locationElement}</p>`;
  htmlFullData+=html;
  document.querySelector('.js-data-input').innerHTML = htmlFullData;
}

let count = 0;
function countPeople(){
  let searchLocation = prompt("Enter location to count: ")
  
  for (let i =0; i<=myArray.length -1; i++){
    if (myArray[i].location === searchLocation){
      count+=1;
    }
  }
    document.querySelector('.js-result-count').innerHTML = `The count of people from ${searchLocation} is ${count}`;


  }




