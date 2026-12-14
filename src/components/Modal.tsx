import Header from './Header';
export default function Modal() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5 rounded-2xl bg-slate-900/85 backdrop-blur-xl p-6">
      <Header />
    </div>
  );
}
