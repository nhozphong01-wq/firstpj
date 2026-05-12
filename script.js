const button = document.getElementById('clickButton');
const message = document.getElementById('message');

button.addEventListener('click', () => {
  const now = new Date();
  message.textContent = `Bạn đã nhấn vào nút lúc ${now.toLocaleTimeString()}. Học thêm HTML/CSS/JS là tuyệt vời!`;
});
