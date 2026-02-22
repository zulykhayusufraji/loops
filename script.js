// for(startingValue; condition; steps) {
//     code
// }
// for(let i=1; i<=5; i++) {
//     console.log(i);
// }
// for(let i=6; i<=10; i++) {
//     console.log(i);
// }
// for(let i=11; i<=50; i++) {
//     console.log(i);
// }
// for(let i=51; i<=10000; i++) {
//     console.log(i);
// }
// for(let i=100; i>=1; i--) {
//     console.log(i);
// }

for(let i=1; i<=100; i++) {
    if(i%2==0) {
        show.innerHTML += `<p style="color: blue;">${i} is an even number</p>`;
    } else {
        show.innerHTML += `<p style="color: red;">${i} is an odd number</p>`;
    }
}

