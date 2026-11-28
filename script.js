"use strict";

const flag = document.querySelector(".germanFlag");
if (flag)
  flag.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    {
      duration: 4000,
      iterations: Infinity,
    },
  );

const period = document.querySelector(".germanPeriod");

if (period)
  period.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    {
      duration: 4000,
      iterations: Infinity,
    },
  );


const icons = document.querySelectorAll(".fbIcon, .ytIcon, .insIcon");

icons.forEach((icons) => {
  icons.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    { duration: 4000, iterations: Infinity },
  );
});