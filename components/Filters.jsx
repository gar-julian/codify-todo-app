const FILTERS = ['all', 'active', 'done'] 

export default function Filters({ current, onChange }) { 
    return (
        <div className="filters" role="group" aria-label="Filter tasks"> 
            {FILTERS.map((name) => (
                <button
                    key={name} 
                    onClick={() => onChange(name)} 
                    aria-pressed={current === name} 
                >
                    {name}
                </button>
            ))}
        </div>
    )
}