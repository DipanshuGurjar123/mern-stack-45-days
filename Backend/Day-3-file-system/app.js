const fs = require('fs');

// fs.writeFile('notes.txt', 'This is my first note', ((err) => {
//     if(err){
//         console.log(err,'Unable to write to file');
//     }else{
//         console.log('File is written successfully');
//     }
// }))

// fs.readFile('notes.txt', 'utf8', (err, data) => {
//     if(err){
//         console.log(err,'Unable to read file');
//     }else{
//         console.log(data);
//     }
// })

// fs.appendFile('notes.txt', '\nThis is my second note', ((err) => {
//     if(err){
//         console.log(err,'Unable to append to file');
//     }else{
//         console.log('File is appended successfully');
//     }
// }))

fs.readFile('notes.txt', 'utf8', (err, data) => {
    if(err){
        console.log(err,'Unable to read file');
    }else{
        const notes = data.split('\n');

        console.log(notes);
    }
})