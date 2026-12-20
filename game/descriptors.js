// Each row is a dictionary entry: English, kana, a profile, then accepted spellings.
// The heading gives the page and conflict axis. + means independent powers.
const descriptions=Object.create(null),extraNames=Object.create(null)
const descriptorPages=[
 ['Shades','More colours','もっと いろ','balloon'],['Design','Patterns','もよう','elephant'],
 ['Dimensions','Proportions','かたち','dog'],['Measures','More sizes','おおきさ','cat'],
 ['Tempo','Speed','はやさ','horse'],['Density','Density','おもさ','ball'],
 ['Matter','Materials','ざいりょう','chair'],['Clarity','Transparency','すけかた','car'],
 ['Mood','Emotions','きもち','girl'],['Habits','Behaviour','せいかく','dog'],
 ['Motion','Movement','うごき','rabbit'],['Climate','Temperature','おんど','cup'],
 ['Weathering','Weather effects','てんき','tree'],['Flavour','Flavours','あじ','cake'],
 ['Abilities','Things you can do','できること','chair'],['Serving','Food and drink','たべもの・のみもの','chair'],
 ['Surfaces','Special properties','とくちょう','box'],['Fables','Transformations','へんしん','cat'],
 ['Wonders','Special powers','ふしぎなちから','dog']
]
function registerDescriptors(){
 const conflict={
  'rainbow-colored':'Colours',flammable:'fireproof',fragile:'unbreakable',sharp:'blunt',spiky:'blunt',
  dangerous:'harmless',shrinking:'expanding',wingless:'flying',empty:'container',crowded:'container',roomy:'container',
  poor:'wealth',wealthy:'wealth',precious:'Price'
 }
 let page,axis
 for(const row of descriptorRows.split('\n')){
  const [word,jp,value,...names]=row.split(' ')
  if(word.startsWith('@')){
   page=word.slice(1);axis=jp;lexicon[page]={};continue
  }
  const [a,b,d]=value.split(',')
  if(descriptions[word])throw Error('Duplicate adjective '+word)
  descriptions[word]={page,axis:conflict[word]|| (axis==='+'?word:axis),a,b,d}
  lexicon[page][word]=jp
  if(page==='Shades')colors[word]='#'+a
  if(page==='Dimensions')shapes[word]=[+a,+b]
  if(page==='Measures')scales[word]=+a
  for(const name of names){
   if(extraNames[name])throw Error('Duplicate adjective alias '+name)
   extraNames[name]=word
  }
 }
}
const descriptorRows=`@Shades Colours
pinkish ピンクっぽい ffadcb pinky
pearly しんじゅいろ fceadf pearl-white
lemon-yellow レモンいろ fff834 lemon-colored
crimson こいあか dc1749 carmine vermilion
scarlet あざやかなあか ff3318 flame-red
burgundy ワインいろ 81233a wine-red maroon
rosy バラいろ f65e89 rose rose-pink
coral-colored サンゴいろ ff8065 coral-pink coral
peachy ももいろ ffb799 peach peach-colored
salmon-pink サーモンいろ fa927f salmon
magenta あかむらさき dc1b9a fuchsia
mauve うすいあかむらさき b67ba7 mauvish
lavender うすむらさき c6a7ff lilac
violet-colored すみれいろ 8349ee violet
indigo あいいろ 453798 blue-violet
navy こんいろ 263c78 navy-blue darkblue
azure あおぞらいろ 299bff azure-blue
cyan あおみどり 16e4ef aqua
turquoise トルコいしのいろ 19d5ba turquoise-blue
teal こいあおみどり 13818c blue-green
minty ミントいろ 8ff2bd mint-green
emerald-green こいみどり 0cb970 emerald
lime-green ライムいろ b6eb24 lime
olive-green オリーブいろ 8b982b olive
khaki カーキいろ b9ac70 sand-colored
beige ベージュ e5d3ad tan
ivory ぞうげいろ fff6ce off-white
amber-colored あめいろ ffad12 orangey amber
bronze どういろ ba763a bronzy
coppery あかがねいろ d27450 copper-colored
charcoal-gray すみいろ 42414b charcoal
silvery うすいぎんいろ e7edf9 silver-gray
reddish あかっぽい e3776d red-ish
bluish あおっぽい 829cce blueish
greenish みどりっぽい 91bd86 green-ish
yellowish きいろっぽい e0d261 yellow-ish
brownish ちゃいろっぽい 92745e brown-ish
purplish むらさきっぽい 976fae purple-ish
@Dimensions Shape
shallow あさい 1.14,.48 low-sided
deep ふかい 1.11,1.55 deep-sided
boxy しかくっぽい 1.26,1.25 square-shaped square
thick あつい・ふとい 1.35,1.13 chunky stout
slim ほっそりした .74,1.12 slender lean
broad はばひろい 1.8,1.05 broad-shouldered
squat ずんぐりした 1.25,.65 stubby
plump まるまるした 1.38,.94 chubby tubby
oval たまごがた .89,1.29 oblong egg-shaped
squashed おしつぶされた 1.52,.26 flattened crushed
elongated ひきのばされた 1.94,.9 lengthened stretched
towering そびえる .93,1.92 lofty extra-tall
lanky ひょろながい .64,1.57 gangly
condensed こぢんまりした .78,.74 compact
bulky かさばる 1.65,1.34 burly
puffed ふっくらした 1.27,1.22 swollen puffy
superthin ぺらぺらの .3,1.01 paper-thin wafer-thin
@Measures Size
teensy ごくちいさい .26 itsy-bitsy
petite こがらな .71 pint-sized
medium ちゅうくらい 1 medium-sized midsize normal-sized
oversized おおきめの 1.32 outsized plus-size
immense どっしりおおきい 2.06
gargantuan けたはずれにおおきい 2.8 mammoth
titanic やまのようにおおきい 3.15 mountainous jumbo-sized
@Tempo Speed
still じっとした 0 motionless stationary
slow-moving のろのろした .34 sluggishly
leisurely のんびりした .69 unhurried relaxed
steady いっていのはやさの .91 even-paced
brisk きびきびした 1.25 briskly
swift すばやい 1.83 fleet swift-footed
high-speed とてもはやい 2.1
superfast ちょうはやい 2.55 lightning-fast super-fast
supersonic おとよりはやい 3.1 ultrasonic
@Density Weight
hollow なかがからっぽの .23 hollowed hollowed-out
solid なかがつまった 1.75 solidly-built
dense みっしりした 3.5 high-density
airy くうきのようにかるい .012 airy-light
air-filled ふくらませられる .04 blow-up inflatable
ballasted おもりつきの 12 weighted
ultraheavy とてつもなくおもい 55 extra-heavy superheavy
@Matter Material
glassy ガラスの glass,95def5,1.4 glass glass-like
rubbery ゴムの rubber,f48663,.8 rubber elastic
papery かみの paper,fff5ce,.07 paper paperlike
plasticized プラスチックの plastic,5adbc6,.37 plastic
stony いしの stone,9c9a93,3.6 stone rocky
steel-plated きんぞくの metal,bac0cb,2.6 metal-plated
iron-plated てつの metal,818da4,4.1 ironclad iron
copper どうの metal,d4814f,3.4 copper-plated
brass しんちゅうの metal,e5b748,2.7 brassy
aluminum アルミの metal,d3e4ef,.52 aluminium
crystalline すいしょうの glass,bb9bff,1.6 crystal crystal-clear
diamond-like ダイヤの stone,c1faff,2.1 diamond
sandy すなの soil,eec777,1.5 sand
mud-covered どろの soil,955934,1.27 mud
earthen ねんどの soil,c16844,1.52 clay
ceramic やきものの glass,fce1cb,1.35 porcelain
corrugated だんボールの paper,d7964c,.19 cardboard-like cardboard
woolen けいとの fabric,ffe9cf,.29 wool wooly woolly
cottony わたの fabric,fffaff,.1 cotton
silky きぬの fabric,f6b6d2,.16 silk satin
leathery かわの fabric,9b5431,1.1 leather
leafy はっぱの leaf,8ad239,.12 leaf-covered
mossy こけの leaf,7b9d37,.64 moss-covered
chocolaty チョコの cream,89402a,1.06 chocolate chocolatey
sugary さとうの cream,ffbad3,.83 sugar-coated candied
cheesy チーズの cream,ffbf33,1.14 cheese
buttery バターの cream,ffe37a,.84 butter
ice-coated こおりの ice,80dbfc,.91 ice ice-covered
foamy あわの cloud,f6fcff,.028 frothy bubbly
cloudlike くものような cloud,f9f8ff,.003 cloud-like
@Design Pattern
rough ざらざらした speck,543923 coarse gritty
triangular さんかくもよう triangle,e24b23 triangle-patterned
curly くるくるした curl,563452 curled curly-haired
checkered いちまつもよう check,463875 chequered checkerboard
plaid こうしもよう grid,bd2039 tartan
crisscrossed ばってんもよう cross,563fa4 crosshatched
polka-dotted みずたまもよう dot,fff3a1 polkadot polka-dot
speckled こまかいぶち speck,482a17 flecked
freckled そばかすのある speck,ba541a
starry ほしもよう star,ffdd33 star-covered
flowery はなもよう flower,ff6495 floral flowered
heart-shaped ハートもよう heart,f22959 heart-covered
zigzag ギザギザもよう zig,fff1b8 zigzagged
wavy なみもよう wave,1367bb rippled
scaly うろこもよう scale,247751 scaled
tiger-striped とらもよう stripe,3c1a13 tigerlike
zebra-striped しまうまもよう stripe,191d37 zebra-like
camouflaged めいさいもよう blot,34451a camo
patchy まだらもよう blot,fff8d4 mottled
paint-covered ペンキをぬった blot,ec306c painted
stained しみのある blot,6a2c0f stained-up
rusty さびた speck,9f2e0e rusted
dusty ほこりまみれ speck,c8ac83 dust-covered
snow-covered ゆきまみれ dot,ffffff snowcapped snowy-white
sparkly キラキラした star,ffffff glittering glittery
luminous ひかりをはなつ wave,ffff70 radiant luminescent
@Clarity Clarity
transparent すきとおった .3 see-through clear
translucent はんとうめいの .58 semi-transparent
faint うっすらした .16 faded dim
opaque すけない 1 nontransparent
@Mood Feelings
proud ほこらしい happy,1.13,ffcf57 self-confident triumphant
embarrassed はずかしい shy,.78,ff8599 bashful blushing
confused こんらんした confused,.66,ceb4ff puzzled bewildered
jealous うらやましい angry,1.17,9edd46 envious resentful
lonely さびしい sad,.77,6ba3ff lonesome alone
calm おちついた calm,.9,84daca serene
delighted おおよろこびの happy,1.4,ffd55e thrilled pleased
miserable とてもかなしい sad,.55,5575af gloomy
furious かんかんにおこった angry,1.5,e94427 enraged
terrified おびえた scared,1.6,afa5da horrified panicked
amazed びっくりした surprised,1.18,ffc653 astonished stunned
disappointed がっかりした sad,.81,b9a2bc discouraged
annoyed イライラした angry,1.08,ff9250 irritated cranky
grateful かんしゃしている happy,1.05,fabb74 thankful appreciative
gleeful たのしい happy,1.26,f97768 jolly merry
content まんぞくした happy,.8,ffe884 satisfied contented
anxious しんぱいな nervous,1.14,adbef7 uneasy stressed
timid おくびょうな scared,.86,bfafef meek fearful
drowsy うとうとした sleepy,.42,9287da droopy
dizzy めがまわる confused,.6,cc89ee dazed lightheaded
upbeat まえむきな happy,1.3,fdd745 optimistic
heartbroken こころがいたむ sad,.48,ad79a3 sorrowful
impatient せっかちな angry,1.62,f69148 restless
relieved ほっとした happy,.84,b6eddb reassured
amused おもしろがる happy,1.07,f9947b entertained
startled おどろきすぎた surprised,.3,ffe9ab
suspicious うたがっている confused,.74,9988bb doubtful
grouchy ふきげんな angry,.72,cb795e
@Habits Habits
busy いそがしい inspect,1.42 hard-working hardworking
careful ちゅういぶかい inspect,.71 cautious
tame ひとになれた friendly,1 domesticated good
talented さいのうがある music,1.19 gifted
boring たいくつさせる rest,.56 uninteresting
curious しりたがりの inspect,1.1 inquisitive nosy
loyal ちゅうじつな follow,1.23 faithful devoted
clingy くっつきたがる follow,1.46 needy
obedient いうことをきく follow,.96 well-behaved
protective まもってくれる follow,1.35 watchful
independent じぶんでうごく away,1.05 self-reliant
unsociable ひとをさける away,1.4 antisocial reclusive
cowardly こわがりの away,1.65 fainthearted chickenhearted
sociable なかまがすきな company,1.08 outgoing social
talkative おしゃべりな company,1.24 chatty talky
caring せわずきな helper,1.14 compassionate
heroic ゆうかんな hero,1.33 courageous fearless
evil わるものの villain,1.15 wicked villainous
aggressive こうげきてきな predator,1.45 hostile ferocious
peaceful おだやかな friendly,.86 nonviolent
lazy なまけものの rest,.3 idle
frisky あそびずきな toy,1.34
greedy よくばりな food,1.12
studious べんきょうずきの readable,1.04 bookish scholarly
artistic えをかくのがすきな paints,1.09 creative arty
sporty スポーツずきな sport,1.47 athletic
tuneful おんがくずきな music,1.17 music-loving
adventurous ぼうけんずきの inspect,1.52 daring bold
sneaky こっそりうごく away,.7 stealthy sly
romantic ロマンチックな flower,.95 affectionate
@Motion Motion
rotating くるくるまわる spin,3.1 twirling spinning
rolling ころがる spin,1.45 rollable
whirling ぐるぐるまわる spin,-5.2 swirling
flipping くうちゅうでまわる flip,3.4 somersaulting
shaking ふるえる shake,22 trembling quivering
vibrating こきざみにゆれる shake,41 buzzing
wobbling ぐらぐらする sway,7 wobbly shaky
swinging ゆらゆらする sway,2.9 swaying rocking
tilted かたむいた tilt,.31 slanted leaning
crooked まがった tilt,-.21 lopsided wonky
upside-down さかさまの tilt,3.14159 inverted upsidedown
stretchy のびちぢみする stretch,3.6 flexible
squishy ぷにぷにの stretch,6.7 squishable squashy
pulsing ドキドキする pulse,4.2 throbbing pulsating
breathing いきをする pulse,1.8 inhaling
crawling はってすすむ crawl,4 creeping
freestyle およぐ swim,4.1 swimming paddling
bobbing ぷかぷかうかぶ bob,2.7 buoyant
hovering ちゅうにうかぶ bob,1.5 levitating
flashing ぴかぴかする blink,3.8 blinking flickering
vanishing きえたりあらわれたりする blink,1.8 fading disappearing
dripping しずくがおちる drip,2.2 leaky leaking
smoking けむりがでる smoke,1.5 smoky steaming
shivering さむくてふるえる shake,15 shuddering
gliding すべるようにとぶ swim,1.9 soaring
prancing はねてすすむ hop,6 skipping
limping あしをひきずる hop,3.5 hobbling
tiptoeing つまさきであるく hop,2.8 tip-toeing
@Climate Temperature
scorching やけるほどあつい 90 searing roasting
piping-hot にえたつほどあつい 80
toasty ぽかぽかした 28 snug
lukewarm なまぬるい 8 tepid
nippy ひんやりした -22
frosty しもがおりた -31 frosted wintry
frigid こごえる -55 ice-cold
arctic きょくちのようにつめたい -75 polar
summery なんごくのようにあつい 16 tropical
cooling ひやす -14 refrigerated chilled
@Weathering Weather
stormy あらしの rain,wind,shock tempestuous
drizzly こさめの rain,wet drizzling misty
pouring どしゃぶりの rain,water rainy-day
thundering かみなりの shock,loud,glow thunderous-sounding
breezy そよかぜの wind,airy windswept
gusty つよいかぜの wind,speedy blustery
foggy きりの shade,wet hazy
shady ひかげの shade,cooling shaded
sunlit ひがあたる sunlight,glow sun-kissed sunshiny
blazing ほのおのような flame,glow,hot flaming
snowing ゆきがふる cooling,wet,cold sleeting
humid むしあつい rain,warm dampish
@Flavour Taste
fresh しんせんな healthy,fruit freshly-picked
tender やわらかい happy,meat tenderized
crunchy かりかりした happy,snack crisp crispy
juicy みずみずしい happy,fruit succulent
tangy あまずっぱい surprised,fruit zesty tart
sourish すこしすっぱい surprised,snack acidic
peppery こしょうのきいた hot,snack hot-tasting
creamy なめらかな happy,dairy milky
nutty ナッツあじの happy,snack nut-flavored
refreshing さっぱりした happy,drink thirst-quenching
fizzy しゅわしゅわした surprised,drink sparkling-water carbonated
stale ふるくなった sad,snack dry-tasting
rotten くさった sick,fruit spoiled mouldy moldy
smelly くさい sad,meat stinky foul-smelling
savory うまみのある happy,meat savoury
filling おなかいっぱいになる full,snack hearty
energizing げんきがでる excited,wakes energising invigorating
sleep-inducing ねむくなる sleepy,drink sleep-making
fruity くだものあじの happy,fruit fruit-flavored
mint-flavored ミントあじの cold,snack mint-flavoured
burnt こげた sad,snack burned charred
spicy-hot からくてあつい hot,meat extra-spicy
@Abilities +
roomy たくさんはいる roomy,box spacious large-capacity
empty からっぽの empty,box emptied
crowded ぎゅうぎゅうの crowded,box packed cramped
wealthy おかねもちの fancy,crown rich well-off
poor おかねがすくない poor,rock penniless
precious たいせつな fancy,star valuable priceless
rideable のれる rideable,horse ridable mountable
wearable みにつけられる wearable,hat dressable
climbable のぼれる climbable,ladder scalable
readable よめる readable,book legible
seatable すわれる sits,chair sittable
stackable つみかさねられる surface,box platform-like
repairing なおしてくれる repair,wrench mending fixing
healing いやしてくれる heal,medicine curative medicinal
watering みずをやる irrigate,water water-giving
fertile よくそだてる cultivate,seed plant-growing
drying かわかす drying,towel absorbent
soothing ほっとする restful,pillow relaxing comforting
soundproof おとをさえぎる muffle,headphones noise-proof muffling
warming あたためる cozy,scarf cozy cosy
rescuing たすけてくれる helper,dog lifesaving
decorative かざりの fancy,flower ornamental
festive おいわいの party,balloon celebratory
melodic メロディーをかなでる music,flute melodious
rhythmic リズムのある rhythm,drum rhythmic-sounding
ringing ベルがなる rings,bell chiming
electrifying でんきをながす shock,battery shocking charged
charging じゅうでんする charges,battery power-giving
magical まほうの magic,star magic
@Serving Serving
edible たべられる edible,apple eatable
drinkable のめる drink,water potable
inedible たべられない inedible,rock uneatable
@Surfaces +
fragile こわれやすい brittle,glass breakable delicate
unbreakable こわれない unbreakable,shield shatterproof durable
flammable もえやすい burns,fire combustible burnable
fireproof もえない fireproof,shield flameproof heatproof
sharp するどい pokes,needle pointed pointy
spiky とげとげした pokes,cactus thorny prickly
blunt とがっていない blunt,spoon dull rounded
adhesive はりつけられる bonds,glue gluey gummy
cutting きれる cuts,scissors slicing
digging ほれる digs,shovel burrowing
smashing くだく smashes,hammer crushing
woodcutting きりたおす chops,axe chopping
cleaning そうじする cleans,soap cleansing
sweeping はく sweeps,broom dusting
tickling くすぐる tickles,feather
unlocking かぎをあける unlocks,key lock-opening
catching つかまえる catches,net trapping
paint-spraying いろをぬる paints,paint colouring painting coloring
photographic しゃしんをとる photographs,camera photographing
defensive まもる guards,shield armored armoured
dangerous あぶない hazard,fire unsafe risky
harmless あんぜんな safe,shield safe
@Fables Fables
robotic ロボットのような metal,guards,899baa mechanical cybernetic
ghostly おばけのような airborne,scary,c7eaff spectral haunted
monstrous かいじゅうのような fierce,strong,86ae46 beastly
prehistoric おおむかしの predator,heavy,b68c54 ancient primeval
angelic てんしのような wings,helper,fff0ab heavenly angel-like
dragonlike りゅうのような wings,flame,db482c draconic dragon-like
fairylike ようせいのような wings,magic,f99ada fairy-like
vampiric きゅうけつきのような scary,villain,99305b vampire-like
zombified ゾンビのような alive,scary,91b174 undead zombie-like
regal おうさまのような royal,fancy,993fce kingly royal
piratical かいぞくのような villain,fights,813e32 pirate-like
superpowered ちょうじんのような strong,hero,397ff5 superhuman super-powered
extraterrestrial うちゅうじんのような space,airborne,8be44c otherworldly alien
celestial てんたいの space,glow,9887ec cosmic
bewitched まほうにかかった magic,alive,bb5afc spellbound
mythical でんせつの magic,brave,efb032 legendary mythic
prehensile つかめる catches,sticky,4fcf83 grasping
aquatic みずのなかの water,fishing,31b8f1 underwater
fiery ひのような hot,flame,fc602e firelike
frost-covered しもにおおわれた cold,cooling,afe5ff
thunderous かみなりのような shock,glow,ffe23e electric-powered
windblown かぜをうけた wind,airy,a5ebfc wind-powered
nocturnal よるにうごく glow,scary,594d94 night-loving
sun-powered たいようの sunlight,cozy,ffc431 solar-powered solar
lunar つきの glow,space,adbaf2 moonlit
@Wonders +
invincible むてきの invincible,shield unbeatable indestructible
teleporting しゅんかんいどうする teleporting,star warping teleportable
explosive ばくはつする explosive,balloon exploding
regenerating じぶんでなおる regenerating,heart regenerative self-healing
shrinking ちいさくなる shrinking,ant dwindling
expanding おおきくなる expanding,elephant enlarging
rainbow-colored にじいろにかわる prismatic,star rainbow-coloured iridescent
mirrored はんしゃする reflective,mirror mirror-like reflective
fluffy ふわふわした fluffy,sheep fuzzy furry
hairy けぶかい hairy,dog shaggy
horned つののある horned,cow horn-bearing
crowned かんむりをかぶった crowned,crown crown-wearing
haloed わのある haloed,star halo-bearing
wingless つばさのない wingless,rock flightless
wired でんきでうごく charges,robot powered
enchanted ふしぎなちからの magic,star mystical
fortunate うんのいい lucky,star lucky
loving あいじょうぶかい friendly,heart
laughing わらっている laughing,balloon giggling chuckling
sobbing ないている weeping,water tearful weeping
sneezing くしゃみをする sneezing,wind
snoring いびきをかいている snoring,pillow sleepy-sounding
whistling くちぶえをふく music,flute
humming はなうたをうたう rhythm,bee
sparkling きらめく glow,star twinkling`
