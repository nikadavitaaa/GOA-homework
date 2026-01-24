function transpose(matrix) {
    const result = [];

    for (let col = 0; col < matrix[0].length; col++) {
        const newRow = [];
        for (let row = 0; row < matrix.length; row++) {
            newRow.push(matrix[row][col]);
        }
        result.push(newRow);
    }

    return result;
}