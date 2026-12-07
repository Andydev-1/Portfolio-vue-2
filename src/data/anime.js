const confirmedTitles = [
  ['One Piece', ['Action', 'Adventure'], 1999],
  ['Naruto', ['Action', 'Adventure'], 2002],
  ['Attack on Titan', ['Action', 'Drama'], 2013],
  ['Demon Slayer', ['Action', 'Fantasy'], 2019],
  ['My Hero Academia', ['Action', 'Fantasy'], 2016],
  ['Tokyo Ghoul', ['Action', 'Horror'], 2014],
  ['Tokyo Revengers', ['Action', 'Drama'], 2021],
  ['Black Clover', ['Action', 'Fantasy'], 2017],
  ['Tougen Anki', ['Action', 'Fantasy'], 2025],
]

const suggestedTitles = [
  ['Death Note', ['Mystery', 'Thriller'], 2006],
  ['Jujutsu Kaisen', ['Action', 'Fantasy'], 2020],
  ['Hunter x Hunter', ['Action', 'Adventure'], 2011],
  ['Bleach', ['Action', 'Adventure'], 2004],
  ['Fullmetal Alchemist: Brotherhood', ['Action', 'Fantasy'], 2009],
  ['One-Punch Man', ['Action', 'Comedy'], 2015],
  ['Chainsaw Man', ['Action', 'Horror'], 2022],
  ['Solo Leveling', ['Action', 'Fantasy'], 2024],
  ['Vinland Saga', ['Action', 'Drama'], 2019],
  ["Frieren: Beyond Journey's End", ['Adventure', 'Fantasy'], 2023],
  ['Code Geass', ['Drama', 'Sci-Fi'], 2006],
  ['Steins;Gate', ['Drama', 'Sci-Fi'], 2011],
  ['Mob Psycho 100', ['Action', 'Comedy'], 2016],
  ['Haikyu!!', ['Sports', 'Comedy'], 2014],
  ['Spy x Family', ['Comedy', 'Spy'], 2022],
  ['Blue Lock', ['Sports', 'Drama'], 2022],
]

const makeEntry = ([title, genres, year], index, suggested = false) => ({
  id: `${suggested ? 'suggested' : 'collection'}-${index + 1}`,
  title,
  genres,
  year,
  status: 'Not set',
  rating: '',
  favourite: false,
  notes: '',
  image: '',
  suggested,
})

export const animeEntries = [
  ...confirmedTitles.map((entry, index) => makeEntry(entry, index)),
  ...suggestedTitles.map((entry, index) => makeEntry(entry, index, true)),
]

export const animeStatuses = ['Not set', 'Watched', 'Currently watching', 'Plan to watch']
