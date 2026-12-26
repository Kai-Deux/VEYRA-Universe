function SyncSymbol() {
    return (
        <div className="sync-symbol">
            <svg viewBox="0 0 160 160" aria-hidden="true">
                <circle cx={80} cy={80} r={72} />
                <circle cx={80} cy={80} r={60} />
                <path d="M80 18 L134 111 L26 111 Z" />
                <path d="M80 142 L26 49 L134 49 Z" />
            </svg>
        </div> 
    );
}


export default SyncSymbol;