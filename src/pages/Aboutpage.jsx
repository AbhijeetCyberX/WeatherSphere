export default function Aboutpage() {
  return (
    <section className="page-section surface-card">
      <h1>About WeatherSphere</h1>
      <p className="page-lead">
        WeatherSphere is a responsive client-side single-page application built with React.
      </p>

      <h2>Application Build Stack</h2>
      <ul className="stack-list">
        <li>
          <strong>UI Library:</strong> React with functional components and hooks (<code>useState</code>, <code>useEffect</code>)
        </li>
        <li>
          <strong>Build Tool:</strong> Vite development server and production bundler
        </li>
        <li>
          <strong>Client-Side Routing:</strong> React Router DOM (<code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, <code>NavLink</code>)
        </li>
        <li>
          <strong>REST API:</strong> Open-Meteo Forecast API for live weather telemetry
        </li>
        <li>
          <strong>Persistence:</strong> Browser <code>localStorage</code> via a custom <code>useLocalStorage</code> hook
        </li>
      </ul>
    </section>
  );
}