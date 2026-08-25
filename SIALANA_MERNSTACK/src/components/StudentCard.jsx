function StudentCard({name, age, studnum, gender, course, section}) {
    return (
        <div>
            <h2 className="text-xl">Name: {name}</h2>
            <p className="text-xl">Student Number: {studnum}</p>
            <p className="text-xl">Course: {course}</p>
            <p className="text-xl">Section: {section}</p>
            <p className="text-xl">Age: {age}</p>
            <p className="text-xl">Gender: {gender}</p>
        </div>
    )
}

export default StudentCard