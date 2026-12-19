// Clothes on the paper doll. A word you can wear says which pieces of the wardrobe (wardrobe.js) it puts on,
// and $ is the colour of the thing itself, so a blue shirt makes a blue top. What it replaces is hidden while it is worn:
//   top sleeve legs shoes hands skirt: new colours for the body      wear: pieces on the body, or behind it (backs)
//   hat: a piece on the head (hides the cap)      face: pieces on the face      hair: [style, colour]
//   bare: no trousers, the legs show       hide: cap ears phones scarf pack glasses skirt       covers: hides a person's own clothes
// A word that is not here is worn as its own picture, as before (a star, an umbrella on the head).
const skirtOff=['skirt'],hatOn=['cap','ears']
const dressing={
 shirt:{top:'$',wear:[['collar']]},'t-shirt':{top:'$',wear:[['round']]},'hawaiian shirt':{top:'$',wear:[['collar'],['flower',cream]]},'tank top':{wear:[['singlet','$']],sleeve:'skin'},
 sweater:{top:'$',wear:[['round']],hide:['scarf']},sweatshirt:{top:'$',wear:[['hood','$']],hide:['scarf']},uniform:{top:'$',legs:'$',wear:[['collar'],['buttoned']],hide:skirtOff,covers:true},
 coat:{wear:[['coat','$','#8fc4e8']],sleeve:'$',hide:['scarf']},jacket:{wear:[['jacket','$']],sleeve:'$'},'lab coat':{wear:[['coat',cream]],sleeve:cream},raincoat:{wear:[['coat','$']],sleeve:'$',hat:['sun','$'],hide:[...hatOn,'scarf']},
 vest:{wear:[['vest','$']]},'safety vest':{wear:[['hivis','$']]},'life jacket':{wear:[['vest','$'],['band',cream,-74],['band',cream,-56]],hide:['scarf']},apron:{wear:[['apron','$']]},
 suit:{top:'$',sleeve:'$',legs:'$',wear:[['jacket','$'],['tie',red]],hide:[...skirtOff,'scarf'],covers:true},pajamas:{top:'$',sleeve:'$',legs:'$',wear:[['buttoned',cream],['stripes',cream,4]],hide:[...skirtOff,'scarf'],covers:true},
 overalls:{legs:'$',wear:[['overalls','$']],hide:skirtOff},dress:{top:'$',sleeve:'$',skirt:'$',bare:true},'wedding dress':{top:'$',sleeve:'$',skirt:'$',bare:true,hat:['veil'],hide:hatOn},
 kimono:{top:'$',sleeve:'$',wear:[['robe','$'],['kimono','$']],hide:[...skirtOff,'scarf'],covers:true},robe:{wear:[['robe','$']],sleeve:'$',hide:[...skirtOff,'scarf'],covers:true},toga:{wear:[['drape','$']],hide:['scarf']},
 armor:{top:'$',sleeve:'$',wear:[['armour','$']],hide:['scarf'],covers:true},spacesuit:{top:'$',sleeve:'$',legs:'$',shoes:'$',hands:'$',wear:[['spacesuit','$'],['airpack']],hat:['helmet','$'],hide:[...skirtOff,...hatOn,'scarf','pack','phones'],covers:true},
 'diving suit':{top:'$',sleeve:'$',legs:'$',hands:'$',wear:[['tanks']],face:[['scuba']],hide:[...skirtOff,'scarf','pack'],covers:true},
 pants:{legs:'$',hide:skirtOff},jeans:{legs:'$',hide:skirtOff},shorts:{wear:[['shorts','$']],bare:true,hide:skirtOff},'swim trunks':{wear:[['shorts','$']],bare:true,hide:skirtOff},
 swimsuit:{top:'$',sleeve:'skin',wear:[['singlet','$']],bare:true,hide:[...skirtOff,'scarf'],covers:true},skirt:{skirt:'$',bare:true},kilt:{skirt:'$',bare:true},tutu:{wear:[['tutu','$']],bare:true,hide:skirtOff},'hula skirt':{wear:[['grass']],bare:true,hide:skirtOff},
 diaper:{wear:[['shorts',cream]],bare:true,hide:skirtOff},
 shoes:{shoes:'$'},boots:{shoes:'$'},sandals:{shoes:'$'},slippers:{shoes:'$'},'high heels':{shoes:'$'},'ballet shoes':{shoes:'$'},'soccer shoes':{shoes:'$'},'cowboy boots':{shoes:'$'},clogs:{shoes:'$'},
 'glass slipper':{shoes:'$'},'rocket boots':{shoes:'$'},'ice skates':{shoes:'$'},'roller skates':{shoes:'$'},flippers:{shoes:'$'},socks:{shoes:'$'},'leg warmers':{legs:'$',hide:skirtOff},
 gloves:{hands:'$'},'boxing gloves':{hands:'$'},
 hat:{hat:['sun','$'],hide:hatOn},cap:{hat:['cap','$'],hide:hatOn},'top hat':{hat:['topHat','$'],hide:hatOn},'cowboy hat':{hat:['cowboy','$'],hide:hatOn},'straw hat':{hat:['straw','$'],hide:hatOn},
 'party hat':{hat:['wizard','$'],hide:hatOn},beret:{hat:['beret','$'],hide:hatOn},fedora:{hat:['bowler','$'],hide:hatOn},'witch hat':{hat:['witch','$'],hide:hatOn},'wizard hat':{hat:['wizard','$'],hide:hatOn},
 'pirate hat':{hat:['pirate','$'],hide:hatOn},'chef hat':{hat:['chef','$'],hide:hatOn},'santa hat':{hat:['santa','$'],hide:hatOn},sombrero:{hat:['sombrero','$'],hide:hatOn},fez:{hat:['pillbox','$'],hide:hatOn},
 turban:{hat:['turban','$'],hide:hatOn},'shower cap':{hat:['swimcap','$'],hide:hatOn},'knight helmet':{hat:['knight','$'],hide:[...hatOn,'phones']},helmet:{hat:['bikeHelmet','$'],hide:hatOn},
 crown:{hat:['crown','$'],hide:hatOn},halo:{hat:['halo','$']},headband:{hat:['headband','$'],hide:hatOn},ribbon:{hat:['ribbon','$']},hairpin:{hat:['clip','$']},veil:{hat:['veil'],hide:hatOn},
 headphones:{hat:['headphones','$'],hide:['phones']},goggles:{hat:['goggles']},flower:{hat:['flower','$']},rose:{hat:['flower','$']},tulip:{hat:['flower','$']},
 glasses:{face:[['glasses']],hide:['glasses']},sunglasses:{face:[['shades','$']],hide:['glasses']},'eye patch':{face:[['eyepatch']]},monocle:{face:[['monocle']],hide:['glasses']},snorkel:{face:[['scuba']],hide:['glasses']},
 mask:{hat:['mask','$']},beard:{face:[['beard','$']]},mustache:{face:[['moustache','$']]},wig:{hair:['curly','$']},
 scarf:{wear:[['scarf','$']],hide:['scarf']},'feather boa':{wear:[['scarf','$']],hide:['scarf']},collar:{wear:[['collar','$']]},tie:{wear:[['tie','$']]},'bow tie':{wear:[['bow','$']]},
 belt:{wear:[['belt','$']]},'fanny pack':{wear:[['belt','$']]},suspenders:{wear:[['pack','$']]},medal:{wear:[['medal','$']]},brooch:{wear:[['badge','$']]},lei:{wear:[['lei']]},heart:{wear:[['heart','$']]},
 cape:{wear:[['cape','$']],hide:['pack']},wings:{wear:[['whiteWings','$']],hide:['pack']},jetpack:{wear:[['thrusters','$']],hide:['pack']},bag:{wear:[['strap','$']]}
}
// The colour a worn thing gives: its colour word if it has one, or its own colour.
function hueOf(o){const word=o.mods?.find(m=>colors[m]&&m!=='colorful');return word?colors[word]:catalog[o.name].color||cream}
const dressCache=new Map()
function dressOf(o){
 const plan=dressing[o.name];if(!plan)return null
 const hue=hueOf(o),key=o.name+hue
 if(!dressCache.has(key)){const put=v=>v==='$'?hue:Array.isArray(v)?v.map(put):v;dressCache.set(key,Object.fromEntries(Object.entries(plan).map(([k,v])=>[k,put(v)])))}
 return dressCache.get(key)
}
