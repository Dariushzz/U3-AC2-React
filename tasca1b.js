renderApp();

function renderApp() {
    const app = document.getElementById('app');

    // Componente HomePage
    // Modificar sortida JSX segons convingui per provar els diversos components
    function HomePage() {
        return (
            <div>
                <Bio />
            </div>
        );
    }


    function Bio() {
        return (
          <div className="intro">
            <h1>Welcome to my website!</h1>
            <p className="summary">
              You can find my thoughts here.
              <br></br>
              <b>And pictures</b><i> of scientists!</i>
            </p>
          </div > 
          );
      }

    const root = ReactDOM.createRoot(app);
    root.render(<HomePage />);
}
