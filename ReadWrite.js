const fs = require('fs');
fs.writeFile('Welcome.txt', 'Hello Node ', (err) => {
    err? console.log(err): console.log('File created successfully');
});

fs.readFile('./Welcome.txt' , 'utf-8', (err, data) => { 
    err? console.log(err) : console.log(data);
})