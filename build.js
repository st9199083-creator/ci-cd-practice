const fs = require('fs');

if (!fs.existsSync('dist')) {
    fs.mkdirSync('dist');
}

fs.writeFileSync('dist/build.txt', 'Build completed successfully!');
console.log('Build created in dist/');
