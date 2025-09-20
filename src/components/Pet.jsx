function PetInfo(props) {
  return (
    <div>
      <h3>{props.name}</h3>
      <p><strong>Тип:</strong> {props.type}</p>
      <p><strong>Порода:</strong> {props.breed}</p>
      <p><strong>Вік:</strong> {props.age}</p>
      <p><strong>Колір:</strong> {props.color}</p>
      <p><strong>Характер:</strong> {props.personality}</p>
    </div>
  );
}

export default function Pet() {
  return (
    <div>
      <PetInfo 
        name="Мурзик"
        type="Кіт"
        breed="Вуличний кіт"
        age="3 роки"
        color="Сірий"
        personality="Ласкавий"
      />
    </div>
  );
}