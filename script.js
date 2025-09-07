function startQuiz() {
  const guess = prompt('What does this ✅ stands for?');
  if (guess.toLocaleLowerCase() === 'tick') {
    alert('You guessed correctly');
  } else {
    alert('Sorry, the correct answer was Tick');
  }

  const guess2 = prompt('What does this 😭 stands for?');
  if (guess2.toLocaleLowerCase() === 'crying') {
    alert('You guessed correctly');
  } else {
    alert('Sorry, the correct answer was Crying');
  }

  const guess3 = prompt('What does this 🍉 stands for?');
  if (guess3.toLocaleLowerCase() === 'watermelon') {
    alert('You guessed correctly');
  } else {
    alert('Sorry, the correct answer was Watermelon');
  }

  const guess4 = prompt('What does this 🍔 stands for?');
  if (guess4.toLocaleLowerCase() === 'burger') {
    alert('You guessed correctly');
  } else {
    alert('Sorry, the correct answer was Burger');
  }

  const guess5 = prompt('What does this ❤️ stands for?');
  if (guess5.toLocaleLowerCase() === 'heart') {
    alert('You guessed correctly');
  } else {
    alert('Sorry, the correct answer was Heart');
  }
}
