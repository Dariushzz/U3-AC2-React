renderApp();

function renderApp() {
    const app = document.getElementById('app');

    // Componente HomePage
    // Modificar sortida JSX segons convingui per provar els diversos components
    function HomePage() {
        return (
            <div>
                <Profile />
                <Gallery />
            </div>
        );
    }

    function Profile() {
        return (
          <img
            src="https://i.imgur.com/QIrZWGIs.jpg"
            alt="Alan L. Hart"
          />
        );
      }

    function Gallery() {
        return (
            <section>
                <h1>Amazing scientists</h1>
                <Profile />
                <Profile />
                <Profile />
            </section>
        );
    }

    const root = ReactDOM.createRoot(app);
    root.render(<HomePage />);
}
