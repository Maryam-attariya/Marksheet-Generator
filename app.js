function generate() {
    let sub1 = Number(document.getElementById("sub1").value);
    let sub2 = Number(document.getElementById("sub2").value);
    let sub3 = Number(document.getElementById("sub3").value);
    let result = document.getElementById("result");
    let studentName = document.getElementById("name").value;

    let totalMark = 300;
    let obtainedMark = sub1 + sub2 + sub3;
    let percentage = (obtainedMark / totalMark) * 100;

    let grade;
    if (percentage >= 80) grade = "A+ 🎉";
    else if (percentage >= 70) grade = "A 😊";
    else if (percentage >= 60) grade = "B 🙂";
    else if (percentage >= 50) grade = "C ❌";
    else grade = "Fail";
    result.style.display = "block";

    result.innerHTML = `
        Name: ${studentName}<br>
        Total: ${obtainedMark} / ${totalMark} <br>
        Percentage: ${percentage.toFixed(2)}% <br>
        Grade: ${grade}
    `;

}