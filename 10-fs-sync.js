const first = readFileSync('./content/first.txt', 'utf8')
const second = readFileSync('./content/second.txt','utf8')

console.log(first, second)

writeFileSync('./content/result-sync.txt', 'clara ist wunschlos glücklich')

writeFileSync('./content/lucas-nachricht.txt', 'lucas liebt john pork', {flag : 'a'} )