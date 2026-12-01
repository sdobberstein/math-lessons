/*
 * The list of lessons. The home page draws its map from this file.
 *
 *   id      folder name under lessons/
 *   needs   ids of the lessons that come before this one
 *   ready   true once lessons/<id>/index.html exists
 */
window.LESSONS = [
  { id: "counting-groups", title: "Adding & taking away", blurb: "Putting groups together and pulling them apart.", needs: [], ready: true },
  { id: "place-value", title: "Tens & ones", blurb: "What each digit is worth.", needs: ["counting-groups"], ready: true },
  { id: "multiplication", title: "Multiplication as rectangles", blurb: "See why 3 × 4 and 4 × 3 match.", needs: ["counting-groups"], ready: true },
  { id: "negatives", title: "Below zero", blurb: "The number line keeps going.", needs: ["counting-groups"], ready: true },
  { id: "division", title: "Division as sharing", blurb: "Run a rectangle backwards.", needs: ["multiplication"], ready: true },
  { id: "factoring", title: "Factors & primes", blurb: "Which numbers make more than one rectangle?", needs: ["multiplication"], ready: true },
  { id: "area-perimeter", title: "Area & perimeter", blurb: "Tiles inside, fence around.", needs: ["multiplication"], ready: true },
  { id: "patterns", title: "Growing patterns", blurb: "Find the rule, predict any step.", needs: ["multiplication"], ready: true },
  { id: "fractions", title: "Fractions", blurb: "Equal pieces of one whole.", needs: ["division"], ready: true },
  { id: "balance", title: "Mystery numbers", blurb: "Keep the scale level to find what's hidden.", needs: ["division", "patterns"], ready: true },
  { id: "decimals", title: "Decimals", blurb: "Tenths and hundredths.", needs: ["place-value", "fractions"], ready: true },
  { id: "adding-fractions", title: "Adding fractions", blurb: "Make the pieces match.", needs: ["fractions", "factoring"], ready: true },
  { id: "fraction-multiply", title: "Fractions of fractions", blurb: "Cut one way, then the other.", needs: ["fractions", "area-perimeter"], ready: true },
  { id: "expanding", title: "Rectangles with a mystery side", blurb: "Multiply when a side is unknown.", needs: ["balance", "area-perimeter"], ready: true },
  { id: "big-multiplication", title: "Big multiplication", blurb: "Split big rectangles by place value.", needs: ["place-value", "area-perimeter"], ready: true },
  { id: "graphing", title: "Rules on a graph", blurb: "Two numbers find any spot.", needs: ["patterns", "negatives"], ready: true },
  { id: "percent", title: "Percent", blurb: "Everything out of 100.", needs: ["decimals"], ready: true },
  { id: "chance", title: "What are the chances?", blurb: "Spinners, dice and fair games.", needs: ["fractions", "decimals"], ready: true },
  { id: "fraction-divide", title: "Dividing fractions", blurb: "How many scoops fit?", needs: ["fraction-multiply", "division"], ready: true },
  { id: "powers", title: "Squares & powers", blurb: "Doubling, squaring and tiny raised numbers.", needs: ["expanding", "big-multiplication"], ready: true },
  { id: "ratio", title: "Ratios", blurb: "Mix paint, scale recipes.", needs: ["percent"], ready: true },
  { id: "average", title: "Averages", blurb: "Share fairly, find the middle.", needs: ["chance", "division"], ready: true },
  { id: "circles", title: "Circles", blurb: "Roll a wheel to find π.", needs: ["ratio", "area-perimeter"], ready: true }
];
