const deadline = document.querySelector(".deadline");
const numbers = document.querySelectorAll(".deadline__format h4");

const today = new Date();

const futureDate = new Date("December 31, 2025 12:00:00 AM");
const futureTime = futureDate.getTime();

const differentDay = () => {
  const todayTime = new Date().getTime();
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

  numbers.forEach((item, index) => (item.innerHTML = format(values[index])));

  if (diff < 0) {
    clearInterval(countdown);
    deadline.innerHTML = `
      <div class="deadline__header">
        <h1>HAPPY NEW YEAR</h1>
        <h1>2026</h1>
      </div>`;
  }
};

let countdown = setInterval(differentDay, 1000);
differentDay();
