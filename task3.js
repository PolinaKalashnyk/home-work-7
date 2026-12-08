var salaries = {
    John: 100,
    Bill: 300,
    Mike: 250,
};

var salaries = {
    Cris: 150,
    Brain: 600,
    John: 300,
    Steve: 400,
    Bill: 50,
};

function getMaxSalary(salaries) {
    var max = 0;

    for (var key in salaries) {
        if (salaries[key] > max) {
            max = salaries[key];
        }
    }

    return max;
}

console.log(getMaxSalary(salaries));
