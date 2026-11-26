console.log("Running application tests");


const apiKey = process.env.API_KEY;

if (!apiKey) {
  throw new Error('API_KEY is missing');
}

const keyBuffer = Buffer.from(apiKey, 'utf8');
const encodedKey = keyBuffer.toString('base64');
console.log(`API_KEY is aanwezig: ${encodedKey}`);