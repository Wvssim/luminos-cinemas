import { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import FilmDetail from './components/FilmDetail';
import SeatPicker from './components/SeatPicker';
import Snacks from './components/Snacks';
import Pay from './components/Pay';
import Ticket from './components/Ticket';
import { EMPTY_BOOKING, generateReference, type BookingState, type View } from './booking';

function App() {
  const [view, setView] = useState<View>('home');
  const [booking, setBooking] = useState<BookingState>(EMPTY_BOOKING);
  const [reference, setReference] = useState<string>('');

  function goHome() {
    setBooking(EMPTY_BOOKING);
    setView('home');
  }

  return (
    <>
      <Header view={view} onHome={goHome} />
      <main>
        {view === 'home' && (
          <Home
            onSelectFilm={(filmId) => {
              setBooking((b) => ({ ...EMPTY_BOOKING, fullName: b.fullName, email: b.email, filmId }));
              setView('film');
            }}
          />
        )}

        {view === 'film' && booking.filmId && (
          <FilmDetail
            filmId={booking.filmId}
            onBack={goHome}
            onSelectScreening={(screeningId) => {
              setBooking((b) => ({ ...b, screeningId, seats: [] }));
              setView('seats');
            }}
          />
        )}

        {view === 'seats' && booking.screeningId && (
          <SeatPicker
            screeningId={booking.screeningId}
            initialSeats={booking.seats}
            onBack={() => setView('film')}
            onConfirm={(seats) => {
              setBooking((b) => ({ ...b, seats }));
              setView('snacks');
            }}
          />
        )}

        {view === 'snacks' && (
          <Snacks
            initialCart={booking.snacks}
            onBack={() => setView('seats')}
            onConfirm={(snacks) => {
              setBooking((b) => ({ ...b, snacks }));
              setView('pay');
            }}
          />
        )}

        {view === 'pay' && (
          <Pay
            booking={booking}
            onBack={() => setView('snacks')}
            onPay={(fullName, email) => {
              setBooking((b) => ({ ...b, fullName, email }));
              setReference(generateReference());
              setView('success');
            }}
          />
        )}

        {view === 'success' && (
          <Ticket booking={booking} reference={reference} onRestart={goHome} />
        )}
      </main>

      <footer className="footNote">
        Projet de démonstration non officiel, recréant l'interface de Lumière Cinémas avec des données fictives.
        Code source complet de l'application réelle :{' '}
        <a href="https://github.com/Wvssim/luminos-cinemas" target="_blank" rel="noreferrer">
          github.com/Wvssim/luminos-cinemas
        </a>
      </footer>
    </>
  );
}

export default App;
