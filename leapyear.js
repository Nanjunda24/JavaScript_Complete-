let year;
year=prompt("Enter a year : ");
if((year%4==0 && year%100!=0)||(year%400==0))
    {
    console.log(`${year} is leap a year`);
}
else{
    console.log(`${year}  is not leap a year `);
}

