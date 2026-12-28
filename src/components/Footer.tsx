import { TIMELINE } from '../data/circles.ts';

/** `root` é o caminho até o início do site: "./" na página inicial, "../" ou "../../" nas demais. */
export function Footer({ root }: { root: './' | '../' | '../../' }) {
  return (
    <footer className="bg-marinho px-5 py-16 text-white sm:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="font-display text-3xl font-bold">STEMatch</p>
        <nav aria-label="Rodapé" className="mt-3 flex flex-wrap gap-x-7">
          <a className="link" href={root}>Início</a>
          <a className="link" href={`${root}carreiras/`}>12 carreiras</a>
          <a className="link" href={`${root}mapa/`}>Mapa de grupos e eventos</a>
          <a className="link" href={`${root}dicionario/`}>Dicionário</a>
          <a className="link" href={`${root}mulheres/`}>200 mulheres</a>
          <a className="link" href={`${root}pitch/`}>Pitch do projeto</a>
          <a className="link" href={`${root}privacidade/`}>Privacidade</a>
          <a className="link" href="https://github.com/helenavalanera/stematch">Código no GitHub</a>
        </nav>
        <h2 className="mt-10 text-xl">Imagens e fontes das histórias</h2>
        <ul className="mt-3 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((circle) => (
            <li key={circle.id}>
              <p className="font-semibold">{circle.name}</p>
              <p className="text-base">{circle.photoCredit}</p>
              {circle.sources.map((source) => (
                <a key={source.url} href={source.url} className="link flex text-base font-normal">{source.label}</a>
              ))}
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[44rem] text-base">As imagens foram recortadas e receberam tons de rosa e azul-marinho.</p>
      </div>
    </footer>
  );
}
