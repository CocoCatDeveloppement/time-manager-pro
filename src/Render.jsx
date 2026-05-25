import { useState } from "react"

export default function Render({ contentWritten, heure }) {
    const [nouvelleNote, setNouvelleNote] = useState([])
    const [nouvelleHeure, setNouvelleHeure] = useState([])

    const newNote = () => {
        if (contentWritten.trim() === "") return
        setNouvelleNote([...nouvelleNote, contentWritten])
    }

    const newHour = () => {
        if (heure.trim() === "") return 
        setNouvelleHeure([...nouvelleHeure, heure])
    }

    // Ta fonction delete basée sur l'index
    const deleteActivity = (indexASupprimer) => {
        setNouvelleNote(nouvelleNote.filter((_, index) => index !== indexASupprimer))
        setNouvelleHeure(nouvelleHeure.filter((_, index) => index !== indexASupprimer))
    }

    return (
        <div className="Render">
            <button onClick={newNote}>Valider l'activité !</button>
            <button onClick={newHour}>Valider l'heure</button>

            <table border="1" style={{ marginTop: "15px", textAlign: "left", width: "100%" }}>
                <thead>
                    <tr>
                        <th>Activité</th>
                        <th>Heure</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    
                    {nouvelleNote.map((note, index) => (
                        <tr key={index}>
                            {/* 1. On affiche la note */}
                            <td>{note}</td>
                            
                            
                            <td>{nouvelleHeure[index] || "Non renseignée"}</td>
                            
                        
                            <td>
                                <button onClick={() => deleteActivity(index)} style={{ color: "red" }}>
                                    Supprimer
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}