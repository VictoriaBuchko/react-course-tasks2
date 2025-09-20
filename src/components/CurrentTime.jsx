
function TimeInfo(props) {
  return (
    <div>
      <h3>{props.time}</h3>
      <p>{props.date}</p>
    </div>
  );
}


export default function CurrentTime() {

  function updateTime() {
    const now = new Date();//получаем текущую дуту и время 
    const time = now.toLocaleTimeString();
    const date = now.toLocaleDateString();

    const timeContainer = document.getElementById('time-container');//тут мы работам с дом и обновляем время в елементе 
    if (timeContainer) {
      timeContainer.innerHTML = `
        <h3>${time}</h3>
        <p>${date}</p>
      `;
    }
    setTimeout(updateTime, 1000);//одновляем каждую секунду 
  }
  
  setTimeout(updateTime, 100);// через 10мс запускаем updateTime
  
  const now = new Date();//первоночальное значение времени и даты 
  const currentTime = now.toLocaleTimeString();
  const currentDate = now.toLocaleDateString();
  
  return (//показываем первоначальное значение 
    <div>
      <div id="time-container">
        <TimeInfo time={currentTime} date={currentDate} />
      </div>
    </div>
  );
}