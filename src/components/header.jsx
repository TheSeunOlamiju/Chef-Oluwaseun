
import chefIcon from "../assets/chef-claude-icon.png";

export default function Header() {
  return (
    <header className="flex min-h-16 items-center justify-center gap-2 bg-white px-4 font-[Inter,sans-serif] shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_0_rgba(0,0,0,0.06)] sm:min-h-20 sm:gap-[11px]">
      <img
        src={chefIcon}
        alt="Chef Claude logo"
        className="w-9 shrink-0 sm:w-[50px]"
      />

      <h1 className="my-0 text-lg leading-tight font-normal sm:text-[2em] sm:leading-[normal]">
        Chef Oluwaseun
      </h1>
    </header>
  );
}
