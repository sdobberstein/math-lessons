/*
 * The list of lessons. The home page draws its map from this file.
 *
 *   id      folder name under lessons/
 *   needs   ids of the lessons that come before this one
 *   ready   true once lessons/<id>/index.html exists
 */
window.LESSONS = [
  { id: "counting-groups", title: "Adding & taking away", blurb: "Putting groups together and pulling them apart.", needs: [], ready: false },
  { id: "multiplication", title: "Multiplication as rectangles", blurb: "See why 3 × 4 and 4 × 3 match.", needs: ["counting-groups"], ready: true },
  { id: "division", title: "Division as sharing", blurb: "Run a rectangle backwards.", needs: ["multiplication"], ready: false },
  { id: "factoring", title: "Factors & primes", blurb: "Which numbers make more than one rectangle?", needs: ["multiplication"], ready: false },
  { id: "fractions", title: "Fractions", blurb: "Equal pieces of one whole.", needs: ["division"], ready: false }
];
