import { useState } from 'react'
import './Editor.css'

export default function Editor() {

    // Tableau d'état qui stocke la liste des activités (id, nom, heure)
    const [activite, setActivite] = useState([
        { id: 1, nom: "Remplir mon planning", heure: "?" } 
    ])

    // États (chaînes de caractères) qui stockent temporairement les saisies de l'utilisateur
    const [newNom, setNewNom] = useState("")
    const [newHour, setNewHour] = useState("")

    // Fonction qui filtre le tableau d'état pour supprimer une activité
    const deleteActivite = (id) => { // Elle prend en paramètre l'id de l'élément cliqué
        const cpyTab = [...activite] // Copie du tableau activite

        // Filtrage pour ne garder que les activités dont l'id est différent de celui sélectionné
        const activiteUpdated = cpyTab.filter((item) => item.id !== id) 

        setActivite(activiteUpdated) // Le setter met à jour le tableau d'état
    }

    // Fonction pour soumettre le nouvel élément et l'ajouter à la liste
    const handleSubmit = (event) => { 
        event.preventDefault() // Évite le rechargement de la page de base du navigateur
        
        if (!newNom || !newHour) return

        // Objet de la nouvelle activité avec un id unique (timestamp), le nom et l'heure
        const newActivity = {
            id: new Date().getTime(), 
            nom: newNom,
            heure: newHour // Correction : tu avais écrit newHeure au lieu de newHour
        }

        // On insère newActivity en l'ajoutant à la suite du tableau actuel
        setActivite([...activite, newActivity])
        
        // On vide les champs de saisie (inputs)
        setNewNom("")
        setNewHour("")
    }

    /* ---------- AFFICHAGE (JSX) -------------- */
    return (
        <div className='Editor'>
            <h2>Liste des activités</h2>
            
            {/* Parcours de la liste avec un rendu direct (via parenthèses) */}
            {activite.map((ac) => (
                <ul key={ac.id} style={{ marginBottom: '10px' }}>
                    <li><strong>Activité :</strong> {ac.nom}</li> 
                    <li><strong>Heure :</strong> {ac.heure}</li>
                    {/* On utilise une fonction fléchée pour passer l'id uniquement au clic */}
                    <button onClick={() => deleteActivite(ac.id)}>Supprimer l'activité</button>
                </ul>
            ))}

            <hr />

            {/* Formulaire d'ajout correctement branché */}
            <form onSubmit={handleSubmit}>
                <h3>Ajouter une activité</h3>
                <input 
                    type='text' 
                    value={newNom} 
                    onChange={(e) => setNewNom(e.target.value)} 
                    placeholder="Le nom de l'activité"
                />
                <input 
                    type="text" 
                    value={newHour} // Correction : l'état s'appelle bien newHour
                    onChange={(e) => setNewHour(e.target.value)} 
                    placeholder="L'heure prévue (ex: 14:00)"
                />
                <button type="submit">Ajouter</button>
            </form>
        </div>
    )
}