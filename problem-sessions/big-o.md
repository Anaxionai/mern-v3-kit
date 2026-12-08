# Big-O: how the work grows

Your mentor teaches this page in the first problem session, in week 5. Read it again before each session until it feels familiar.

## The question Big-O answers

A program that is fast on 10 items can be slow on 10 million. Big-O (say "big oh") describes how the number of steps grows when the input grows. It does not measure seconds. It ignores small details and keeps only the shape of the growth.

We write the size of the input as `n`. For an array, `n` is its length.

## The five shapes you will meet

| Name | Written | What it means | 1,000 items | 1,000,000 items |
|---|---|---|---|---|
| Constant | O(1) | The same few steps, whatever the size | 1 step | 1 step |
| Logarithmic | O(log n) | Each step halves what is left | about 10 steps | about 20 steps |
| Linear | O(n) | One pass over the input | 1,000 steps | 1,000,000 steps |
| Linearithmic | O(n log n) | A good sort | about 10,000 steps | about 20,000,000 steps |
| Quadratic | O(n²) | A loop inside a loop over the same input | 1,000,000 steps | 1,000,000,000,000 steps |

A laptop runs roughly 100 million simple JavaScript steps in a second. So O(n²) on 1 million items takes about 3 hours, and O(n log n) takes a fraction of a second.

## The same shapes in JavaScript you already know

```ts
const names = ["asha", "ravi", "meera", "john"];                  // an array
const seats = new Map([["asha", "S4-23"], ["ravi", "S4-24"]]);   // a Map
const booked = new Set(["S4-23", "S4-24"]);                       // a Set

names[2];                       // O(1): go straight to position 2
seats.get("asha");              // O(1): a Map finds a key without looking at the others
booked.has("S4-23");            // O(1): the same is true of a Set
names.includes("meera");        // O(n): an array must check the items one by one
names.indexOf("meera");         // O(n): the same hidden loop
names.toSorted();               // O(n log n)
names.push("zoya");             // O(1): add at the end
names.pop();                    // O(1): remove from the end
names.unshift("zoya");          // O(n): every item moves one place
names.shift();                  // O(n): every item moves one place
```

This is why you used a `Map` for spending by merchant in PaisaLens. With an array of merchants, finding a merchant is O(n) every time. With a `Map`, it is O(1).

## How to read Big-O from code

1. **One loop over the input is O(n).**
2. **A loop inside a loop over the same input is O(n²).**
3. **Halving the range on every step is O(log n).** Binary search works this way.
4. **Steps one after another add up, and the bigger one wins.** A sort, then one pass, is O(n log n) + O(n), which is O(n log n).
5. **Watch for hidden loops.** `includes`, `indexOf`, `find`, `filter`, `map`, `reduce`, `slice`, `splice`, `shift`, `Math.max(...items)` and the spread `[...items]` each make one pass. Inside a loop, each of them turns O(n) into O(n²).

```ts
function hasRepeatSlow(pnrs: string[]): boolean {
  for (let i = 0; i < pnrs.length; i++) {        // n times
    for (let j = i + 1; j < pnrs.length; j++) {  // up to n times each
      if (pnrs[i] === pnrs[j]) {
        return true;
      }
    }
  }
  return false;                                  // O(n²)
}

function hasRepeat(pnrs: string[]): boolean {
  const seen = new Set<string>();
  for (const pnr of pnrs) {                      // n times
    if (seen.has(pnr)) {                         // O(1) in a Set
      return true;
    }
    seen.add(pnr);
  }
  return false;                                  // O(n), and O(n) extra memory
}
```

## Time and space

Big-O also describes memory. `hasRepeat` is faster because it keeps a `Set` of up to `n` items, so its extra space is O(n). `hasRepeatSlow` keeps nothing extra, so its extra space is O(1). A faster solution often pays with memory. Say both when you describe a solution.

## What to say in a session and in an interview

Use these three sentences, in this order, before you write code:

1. "The slow way is ... and it is O(...), because ..."
2. "I can do better with ..., because ..."
3. "That makes it O(...) time and O(...) extra space."

An interviewer wants to hear this reasoning. A correct answer with no reasoning scores lower than a clear plan with one small bug.

## Check yourself

Answer these without running code. Your mentor has the answers.

1. A function sorts an array of 500,000 click counts and returns the first 10. What is its Big-O?
2. Inside a `for` loop over `bookings`, you write `if (cancelledPnrs.includes(booking.pnr))`. What is the Big-O of the loop, and how does a `Set` with `has` change it?
3. A sorted array has 1,000,000 station codes. About how many comparisons does a binary search need?
4. Your function makes one pass to find the largest spend, then a second pass to find the smallest. Is it O(n) or O(n²)? Why?
