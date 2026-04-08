/*console.log('Hello world!');
var myName="Nanjuda K M";

console.log(myName);
var yourName=prompt('What is your name :');
*/

//Finding the area of rectangle 

let $result=document.getElementById("result");

let result;
function area(length, breadth)
{
    return length*breadth;
}
result=area(5,6);

$result.innerHTML="Area is :" +result;

