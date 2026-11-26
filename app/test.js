console.log("Running application tests");


const apiKey = process.env.API_KEY;

if (!apiKey) {
  throw new Error('API_KEY is missing');
}

const encodedKey = Buffer.from(apiKey, 'utf8').toString('base64');


console.log(`API_KEY is aanwezig: ${apiKey}`);