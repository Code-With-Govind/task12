function calculateCI() {
  let P = parseFloat(document.getElementById("principal").value);
  let r = parseFloat(document.getElementById("rate").value) / 100;
  let n = parseFloat(document.getElementById("times").value);
  let t = parseFloat(document.getElementById("time").value);

  let A = P * Math.pow(1 + r / n, n * t);
  let CI = A - P;

  document.getElementById("result").innerHTML =
    "Final Amount: ₹" +
    A.toFixed(2) +
    "<br>" +
    "Compound Interest: ₹" +
    CI.toFixed(2);
}

function clearFields() {
  document.getElementById("principal").value = "";
  document.getElementById("rate").value = "";
  document.getElementById("times").value = "";
  document.getElementById("time").value = "";
  document.getElementById("result").innerHTML = "";
}
