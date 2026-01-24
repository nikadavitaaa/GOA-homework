

let wasPickedForDemonstrationToday = true

function App() {
    return (
        <>
            <footer />
            {wasPickedForDemonstrationToday ? (
                <p>Yes he was</p>
            ) : (
                <p>Sadly he wasn`t</p>
            )}
        
        {wasPickedForDemonstrationToday && <p>He was</p>}
        </>
        
    )
}