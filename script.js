const deadline = document.querySelector(".deadline");
const numbers = document.querySelectorAll(".deadline__format h4");

const today = new Date();

const futureDate = new Date("2026-01-01");

const futureTime = futureDate.getTime();

const differentDay = () => {
  const todayTime = today.getTime();
  const diff = futureTime - todayTime;

  const oneDay = 1000 * 60 * 60 * 24;
  const oneHour = 1000 * 60 * 60;
  const oneMinute = 1000 * 60;

  let days = Math.floor(diff / oneDay);
  let hours = Math.floor((diff % oneDay) / oneHour);
  let minutes = Math.floor((diff % oneHour) / oneMinute);
  let seconds = Math.floor((diff % oneMinute) / 1000);

  const values = [days, hours, minutes, seconds];

  format = (number) => {
    if (number < 10) {
      return (number = `0${number}`);
    }

    return number;
  };

  numbers.forEach(
    (number, index) => (number.innerHTML = format(values[index]))
  );

  if (diff < 0) {
    clearInterval(countdown);
    deadline.innerHTML = `<h4 class="end">HAPPY NEW YEAR</h4>`;
  }
};

let countdown = setInterval(differentDay, 1000);
differentDay();
