// Stable ordering for saved puzzles and shared daily codes.
const themes={
  'In the garden':[
    'The sun warms the garden.',
    'A tiny bee visits the roses.',
    'Fresh mint scents the air.',
    'We grow peas along the fence.',
    'A robin sings above the shed.',
    'The tulips lean into the light.',
    'A trail of ants winds past the thyme.',
    'The old apple tree still has a swing.',
    'Raindrops shine on the leaves of the fern.',
    'Every spring the roses climb a little higher.'
  ],
  'At home':[
    'The kettle sings.',
    'Our cat is in the laundry.',
    'The kitchen smells of warm bread.',
    'Two mugs are waiting by the fire.',
    'A reading lamp keeps the window warm.',
    'A lost button rests in the sewing box.',
    'Someone left a note under the sugar bowl.',
    'The sound of the piano fills the whole house.',
    'My favorite chair has room for a book and a cat.',
    'We pass the little jar of jam around the table.'
  ],
  'Among the trees':[
    'A fox slips away.',
    'Soft moss covers a stone.',
    'The wind stirs the birch trees.',
    'A squirrel hides a stolen plum.',
    'Tiny mushrooms follow a fallen log.',
    'A line of trees marks the edge of the hill.',
    'Two deer leave tracks in the fresh snow.',
    'Our footsteps fade into the quiet of the woods.',
    'Each time the wind blows, the pines begin to sing.',
    'The morning mist has wrapped the forest in a scarf.'
  ],
  'By the water':[
    'The tide is low.',
    'A white sail crosses the bay.',
    'We look for shells at dawn.',
    'A little boat drifts under the bridge.',
    'The moon lights a path across the lake.',
    'A bright blue crab vanishes into the sand.',
    'The old wooden pier creaks with every wave.',
    'Smooth stones make the best ripples in the pond.',
    'From the cliff we can see a storm moving out to sea.',
    'The last light of day paints the river a shade of gold.'
  ],
  'An evening walk':[
    'The moon is up.',
    'A bicycle bell rings twice.',
    'The lamps come on one by one.',
    'An owl watches from the roof.',
    'The city turns blue at sunset.',
    'A bakery is closing for the night.',
    'A long shadow follows us down the lane.',
    'There is a new painting on the old brick wall.',
    'The last bus leaves a cloud of leaves in its wake.',
    'We take the long way home to see the stars come out.'
  ],
  'Small joys':[
    'The first cherry is ripe.',
    'We hum the same tune.',
    'A letter arrives from home.',
    'Two friends share a bench.',
    'A warm scarf makes winter welcome.',
    'A dog greets the train at the station.',
    'Our picnic ended with a dance in the rain.',
    'A hand in mine makes the road a little shorter.',
    'We listen to the rain and let the coffee grow cold.',
    'An old photograph brings back the sound of laughter.'
  ]
}
const riddles=[
  ['I have keys but open no doors. What am I?', 'A piano.'],
  ['I speak only when you speak first. What am I?', 'An echo.'],
  ['I have a face and hands but never clap. What am I?', 'A clock.'],
  ['I grow shorter as I make a room brighter. What am I?', 'A candle.'],
  ['I am full of holes but can hold water. What am I?', 'A sponge.'],
  ['I show roads and rivers but my feet stay dry. What am I?', 'A map.'],
  ['I travel the world on the corner of an envelope. What am I?', 'A stamp.'],
  ['I wear a crown and have scales, yet I am a fruit. What am I?', 'A pineapple.'],
  ['I have a spine and many leaves. You may find me on a shelf. What am I?', 'A book.'],
  ['I fall from the sky in winter and disappear in your hand. What am I?', 'A snowflake.'],
  ['I can fill a room without taking up space. A switch can set me free. What am I?', 'Light.'],
  ['I follow your feet in the sunshine and leave you in the dark. What am I?', 'Your shadow.']
]
export const english=Array.from({length:10},(_,i)=>Object.entries(themes).map(([name,lines])=>[name,lines[i]])).flat().concat(
  riddles.map(([text,detail])=>['Riddles',text,{kind:'devinette',credit:'Clairbois',detail}])
)
export const banks={
  mammiferes:{title:'Mammals',words:'DONKEY CAT DOG LION RAT REINDEER OTTER MOLE BEAR WOLF TIGER ZEBRA HORSE COW PIG RABBIT MONKEY DOLPHIN WHALE GIRAFFE'.split(' ')},
  oiseaux:{title:'Birds',words:'EAGLE DUCK SWAN BLACKBIRD CHICKADEE SPARROW PIGEON HEN CROW OWL ROBIN OSTRICH PENGUIN PARROT TOUCAN FALCON SWALLOW GOOSE'.split(' ')},
  fruits:{title:'Fruit',words:'APPLE PEAR BANANA KIWI ORANGE LEMON STRAWBERRY RASPBERRY CHERRY PEACH APRICOT PLUM GRAPE MELON WATERMELON PINEAPPLE MANGO FIG DATE BLUEBERRY'.split(' ')}
}
export function englishMatch(theme,input) {
  const plurals={GOOSE:'GEESE',WOLF:'WOLVES',REINDEER:'REINDEER',MANGO:'MANGOES',OSTRICH:'OSTRICHES',PEACH:'PEACHES'}
  return banks[theme]?.words.find(w=>w===input || plurals[w]===input ||
    (/[^AEIOU]Y$/.test(w)?w.slice(0,-1)+'IES':w+'S')===input) || null
}
