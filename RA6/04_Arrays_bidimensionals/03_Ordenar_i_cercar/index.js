/**
 * Comprova si un array bidimensional té una diagonal mègica.
 * Una diagonal mègica vol dir que tots els elements de la diagonal principal (i, i) són iguals.
 * 
 * @param {number[][]} matrix - Array bidimensional
 * @returns {boolean} - true si la diagonal és mègica, false en cas contrari
 */
function hasMagicDiagonal(matrix) {
    // Comprova si el matric és un array bidimensional
    if (!matrix || matrix.length === 0) {
        return false;
    }

    const n = matrix.length;
    // Si no és un quadrat (n x n), no pot tenir una diagonal mègica
    for (let i = 0; i < n; i++) {
        if (matrix[i].length !== n) {
            return false;
        }
    }

    // Obtenim el valor de la primera posició de la diagonal principal
    const diagonalValue = matrix[0][0];

    // Comprovem que tots els elements de la diagonal principal siguin iguals
    for (let i = 0; i < n; i++) {
        if (matrix[i][i] !== diagonalValue) {
            return false;
        }
    }

    return true;
}