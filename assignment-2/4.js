function sumOfProducts(n1, n2) {
    const s1 = n1.toString().split('').reverse();
    const s2 = n2.toString().split('').reverse();

    let sum = 0;
    const maxLength = Math.max(s1.length, s2.length);

    for (let i = 0; i < maxLength; i++) {
        const d1 = Number(s1[i] || 0);
        const d2 = Number(s2[i] || 0);
        sum += d1 * d2;
    }

    return sum;
}

let output = sumOfProducts(635, 23);
console.log(output);