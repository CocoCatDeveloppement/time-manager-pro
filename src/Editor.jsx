import { useState } from 'react'
import Render from './Render'

export default function Editor() {
    const [activite, setActivite] = useState("")
    const [heure, setHeure] = useState("")

    return (
        <div className='Editor'>
            
            <input 
                type='text' 
                placeholder="Entrez l'activité" 
                value={activite}
                onChange={(e) => setActivite(e.target.value)}
            />
            
            <input 
                type='text' 
                placeholder="Entrez l'heure" 
                value={heure}
                onChange={(e) => setHeure(e.target.value)}
            />

        
            

        
            <Render contentWritten={activite} heure={heure} />
        </div>
    )
}