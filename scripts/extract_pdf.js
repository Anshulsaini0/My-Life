const fs = require('fs');
const pdf = require('pdf-parse');
const filePath = 'C:/Users/ASUS/Downloads/Anshul.pdf';

let dataBuffer = fs.readFileSync(filePath);

pdf(dataBuffer).then(function(data) {
  // write full text to output file
  fs.writeFileSync('extracted_Anshul.txt', data.text, 'utf8');
  console.log('EXTRACTION_DONE');
}).catch(err => {
  console.error('EXTRACTION_ERROR', err);
  process.exit(1);
});
