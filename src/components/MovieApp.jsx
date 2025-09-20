
function MovieDetails(props) {
  return (
    <div>
      <h1>{props.title}</h1>
      <h2>({props.year})</h2>
      
      <img 
        src={props.poster} 
        alt="Афіша фільму" 
        width="250" 
      />
      
      <p>Режисер: {props.director}</p>
      <p>Кіностудія: {props.studio}</p>
      <p>Жанр: {props.genre}</p>
      <p>Тривалість: {props.duration}</p>
      
      <h3>Опис:</h3>
      <p>{props.description}</p>
    </div>
  );
}


export default function FavoriteMovieApp() {
  return (
    <div>
      <MovieDetails 
        title="Аватар"
        year="2009"
        poster="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4HvloBhZVvCau4er4R7GJV3y0k-01b4sLiQ&s"
        director="Джеймс Камерон"
        studio="20th Century Fox"
        genre="Фантастика, пригоди"
        duration="162 хвилини"
        description="Колишній морський піхотинець відправляється на віддалену планету Пандора, де стикається з вибором між виконанням місії та захистом світу, який він полюбив."
      />
    </div>
  );
}
