// Every word a student has made, kept in the save file.
const discovered=new Set()
function recordWords(parsed){
 for(const word of [parsed.name,...parsed.mods])discovered.add(word)
}
