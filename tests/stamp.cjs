// Gives every file index.html loads a version tag made from its contents: game/view.js?v=1a2b3c4d.
// A changed file gets a new address, so phones and Chromebooks fetch it fresh instead of using an old cached copy.
// Run after changing any game file:  node tests/stamp.cjs     (node tests/run.cjs checks the tags are up to date)
const fs=require('node:fs'),crypto=require('node:crypto')
const tag=file=>crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex').slice(0,8)
const pattern=/(<script src="|<link rel="stylesheet" href=")([^"?]+)(\?v=[0-9a-f]*)?"/g
function stamped(html){return html.replace(pattern,(all,start,file)=>start+file+'?v='+tag(file)+'"')}
if(require.main===module){
 const html=fs.readFileSync('index.html','utf8'),next=stamped(html)
 if(next!==html)fs.writeFileSync('index.html',next)
 console.log(next===html?'Version tags already up to date':'Version tags updated in index.html')
}
module.exports={stamped}
