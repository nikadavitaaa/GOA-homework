const words = ["apple", "banana", "apple", "orange", "banana", "apple"];

const counts = {};

words.forEach(word => {
    counts[word] = (counts[word] || 0) + 1;
});

console.log(counts);
