const App = () => {   
    const [linksArray, setLinksArray] = React.useState([]);
    const inputRef = React.useRef();

    const fetchLinks = () => {
        fetch('/api/links').then(r => r.json()).then(setLinksArray)
    }

    const handelAdd = () => {
        const link = inputRef.current.value;
        fetch('/api/addLink', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ link })
        }).then(fetchLinks)

        inputRef.current.value = ''
    }


    React.useEffect(() => {
        fetchLinks();
    }, []);


    return (
        <div>
            <input ref={inputRef} placeholder="link" />
            <button onClick={handelAdd}>сохранить</button>
            {linksArray.map(l => (
                <div key={l.key}>
                    <a target="_blank" href={`/api/get/${l.key}`}>clck/{l.key}</a>:{l.value} ({l.count})
                </div>
            ))}
        </div>
    );
};


const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<App />);