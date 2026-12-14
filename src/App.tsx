import Modal from './components/Modal';
import { mistyMountainBg } from './Images';

export function App() {
  return (
    <div>
      <main
        style={{ backgroundImage: `url("${mistyMountainBg}")` }}
        className="flex min-h-screen items-center justify-center place-items-center  bg-cover bg-center	"
      >
        <Modal />
      </main>
    </div>
  );
}
