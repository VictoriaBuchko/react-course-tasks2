const skillsArray = [
  {
    name: "C#",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg"
  },
  {
    name: "HTML",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
  },
  {
    name: "CSS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
  },
  {
    name: "JavaScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
  },
  {
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
  }
];

function PersonalDetails(props) {
  return (
    <div>
      <h3>{props.name}</h3>
      <p>Телефон: {props.phone}</p>
      <p>Email: {props.email}</p>
      <p>Місто: {props.city}</p>
      
      <h4>Досвід роботи:</h4>
      <p>{props.work}</p>
      
      <h4>Навички:</h4>
      <div>
        {props.skills.map((skill) => (
          <div key={skill.name}>
            <img src={skill.logo}
                alt={skill.name}
                width="50" />
            <p>{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PersonalPage() {
  return (
    <div>
      <PersonalDetails 
        name="Бучко Вікторія"
        phone="+380971890916"
        email="buckovika0.com"
        city="Одеса"
        work="без досвіду, студентка"
        skills={skillsArray}
      />
    </div>
  );
}


// function PersonalDetails(props) {
//   return (
//     <div>  
//       <h3>{props.name}</h3>
//       <p>Телефон: {props.phone}</p>
//       <p>Email: {props.email}</p>
//       <p>Місто: {props.city}</p>
      
//       <h4>Досвід роботи:</h4>
//       <p>{props.work}</p>
      
//       <h4>Навички:</h4>
//       <p>{props.skills}</p>
//     </div>
//   );
// }

// export default function PersonalPage() {
//   return (
//     <div>
//       <PersonalDetails 
//         name="Бучко Вікторія"
//         phone="+380971890916"
//         email="buckovika0.com"
//         city="Одеса"
//         work="без досвіду, студентка"
//         skills="C#, HTML, CSS, JavaScript, React"
//       />
//     </div>
//   );
// }