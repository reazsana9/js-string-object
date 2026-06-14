const school = 'RAJ UK Uttara Model School';

console.log(school);
console.log(school.toLowerCase());
console.log(school.toUpperCase());


// uppercase: ABCD EFG
// lowercase: abcd efg

const subject = 'Chemistry';
const book = 'chemIsTry';

if(subject.toLowerCase() === book.toLowerCase()) {
    console.log('i am reading book aibar porikkhai fatai felmu');
    
}
else{
    console.log('hudai hudai pristha ultai ar bvt khawar jonno');
    
}

const drink = ' water';
const liquid = 'water ';

if(drink.trim() === liquid.trim()) {
    console.log('pani er opor nam life');
    
}
else {
    console.log('somudra pani asa khaita pari na');
    
}