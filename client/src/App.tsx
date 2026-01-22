import { FeedbackForm } from './components/FeedbackForm';
import { FeedbackStream } from './components/FeedbackStream';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Event Feedback Hub</h1>
        <p>Share and view real-time feedback for events</p>
      </header>

      <main className="app-main">
        <div className="app-content">
          <aside className="form-section">
            <FeedbackForm />
          </aside>

          <section className="stream-section">
            <FeedbackStream />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
