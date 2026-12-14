import Input from './Input';
import SearchBtn from './SearchBtn';
import ToggleSwitch from './ToggleSwitch';
export default function Header() {
  return (
    <div className="flex  gap-6 items-center">
      <Input />
      <ToggleSwitch />
      <SearchBtn />
    </div>
  );
}
