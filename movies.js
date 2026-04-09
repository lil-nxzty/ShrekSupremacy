// Define the Movie class
class Movie {
  constructor(title, cast, description, rating) {
    this.Title = String(title);
    let castor = cast.split(/[,;]\s*/);
    this.Cast = "";
    for (let i = 0; i < castor.length; i++) {
      let nc = `${castor[i]}, `;
      this.Cast += nc;
    }
    this.Description = String(description);
    this.Rating = Number(rating);
  }
  updateRating(newRating) {
    this.Rating = newRating;
  }
  displayInfo() {
    let divy = document.getElementById("movie-info");
    divy.innerHTML += `<strong>Title:</strong> ${this.Title} <br> <strong> Cast:</strong>  ${this.Cast} <br> <strong> Description:</strong>  ${this.Description} <br> <strong> Rating:</strong>  ${this.Rating}/10 <br><br>`;
  }
}

class NOURCALLEDMEARAT extends Movie {
  constructor(Movie, nuevoraiting) {
    super(Movie.Title, Movie.Cast, Movie.Description, Movie.Rating);
    this.new = nuevoraiting;
  }
}
const faveMovie = new Movie(
  "Shrek",
  "Mike Myers, Eddie Murphy, Cameron Diaz, John Lithgow",
  "A seemingly hurtless act of kindness leaves a talking donkey free and the benefactor ogre with a multitude of fairytale squatters, following the orders of a machiavellian king. Suddenly the majestic ogre finds himself with his new friend in a chavalier adventure exploring contrasting themes of desire and destiny.",
  "10",
);
faveMovie.updateRating("11");
faveMovie.displayInfo();
// title, cast, description, rating

// Method to update the rating of the movie

// Method to display the movie's information

// Test your implementation

// Display the initial information of the movie

// Update the rating of the movie

// Display the updated information of the movie
const movies = [
  faveMovie,
  new Movie(
    "Aladdin",
  "Scott Weinger, Robin Williams, Linda Larkin, Gilbert Gottfried",
  "A level 1 crook gets in trouble with a boss level 100 and uses a magical lamp to save the princesses's family and tiger from the power hungry vizier",
  "8",
  ),
  new Movie(
    "The Emperor's New Groove",
  "David Spade, John Goodman, Eartha Kitt, Patrick Warburton",
  "A peruvian emperor finally comes out of the closet as a llama and fights a decrepit bald lady",
  "6",
  ),
new Movie(
    "Puss in Boots: The last wish",
  "Antonio Banderas, Salma Hayek, Harvey Guillén, Florence Pugh",
  "After dying 8 times thus defying reality, a cat gets in a seemingly endless fight with an angry albino wolf",
  "7",
  ),
]

movies[1].displayInfo();
movies[2].displayInfo();
movies[3].displayInfo();
let update = new NOURCALLEDMEARAT(movies[1], 5);
console.log(update);