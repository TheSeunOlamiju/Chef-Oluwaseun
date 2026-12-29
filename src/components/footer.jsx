export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-[#e2e8e2] bg-[#f7faf7]">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-2 px-4 py-5 text-center sm:px-6 sm:py-6 md:flex-row md:justify-around md:text-left">
         <p className="m-0 text-xs text-[#667085]">
          © {new Date().getFullYear()}
        </p>
        <p className="m-0 text-sm text-[#475467]">
          Made by{" "}
          <a
            href="https://github.com/TheSeunOlamiju"
            target="_blank"
            className="font-semibold text-[#008c1a] decoration-[#008c1a] underline-offset-4 transition-colors hover:text-[#006b14] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a71f]"
          >
            Oluwaseun Olamiju
          </a>
        </p>
    
      </div>
    </footer>
  );
}
