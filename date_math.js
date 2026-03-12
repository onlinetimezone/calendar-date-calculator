// Date Addition and Subtraction Logic
function calculateShiftedDate(baseDateStr, years, months, days, operation = 'add') {
    let d = new Date(baseDateStr);
    let mult = operation === 'add' ? 1 : -1;

    d.setFullYear(d.getFullYear() + (years * mult));
    d.setMonth(d.getMonth() + (months * mult));
    d.setDate(d.getDate() + (days * mult));

    return d.toISOString().split('T')[0];
}

console.log("Future Date:", calculateShiftedDate('2026-03-12', 1, 2, 10, 'add'));