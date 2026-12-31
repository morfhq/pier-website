import type { Legal } from "./legal";

export const legalPtBR: Legal = {
  updated: "Atualizada em {date}",
  "code-signing-policy": {
    meta: {
      title: "Pier Dock: política de assinatura de código",
      description:
        "Como as versões do Pier para Windows são compiladas, aprovadas e assinadas, e quem responde por cada etapa.",
    },
    title: "Política de assinatura de código",
    intro: "Como as versões do Pier para Windows são compiladas, aprovadas e assinadas.",
    sections: [
      {
        title: "Situação",
        paragraphs: [
          "O instalador do Pier para Windows ainda não é assinado. Esta política vale a partir da primeira versão assinada.",
          "As versões assinadas vão trazer este aviso: Free code signing provided by [SignPath.io](signpathIo), certificate by [SignPath Foundation](signpathFoundation).",
          "Nelas, o Windows vai mostrar a SignPath Foundation como editora.",
        ],
      },
      {
        title: "O que é assinado",
        paragraphs: [
          "Só o instalador para Windows e o programa do Pier dentro dele, compilados pelo GitHub Actions a partir do [código-fonte](repo) público. Os downloads para macOS e Linux ficam de fora.",
          "O Pier é um projeto da [Morf](morf), publicado sob a [GNU GPL v3.0 ou posterior](license). A Morf também tem projetos privados. Nenhum código deles faz parte do Pier, e nenhum deles é assinado sob esta política.",
        ],
      },
      {
        title: "Papéis da equipe",
        facts: [
          {
            term: "Autores",
            detail:
              "Nathan Ferreira, Matheus Basilio e os demais mantenedores com acesso de escrita ao repositório.",
          },
          {
            term: "Revisores",
            detail:
              "Nathan Ferreira e Matheus Basilio. Revisam toda mudança de quem não tem acesso de escrita antes do merge.",
          },
          { term: "Aprovadores", detail: "Nathan Ferreira. Aprova a assinatura de cada versão." },
        ],
        paragraphs: [
          "Todas as pessoas nos papéis abaixo precisam usar autenticação multifator no GitHub e na SignPath.",
        ],
      },
      {
        title: "Como uma versão é assinada",
        paragraphs: [
          "Uma tag de versão inicia a compilação no GitHub Actions. Ela só continua se os testes passaram naquele mesmo commit.",
          "Depois, um aprovador confere a versão e o commit e aprova o pedido de assinatura manualmente. Nenhuma versão é assinada de forma automática.",
        ],
      },
      {
        title: "Mudanças no seu sistema",
        paragraphs: [
          "Na primeira abertura, o Pier pergunta antes de substituir a barra de tarefas, e a devolve ao fechar. Para remover o Pier, use Aplicativos instalados nas Configurações do Windows.",
        ],
      },
      {
        title: "Privacidade",
        paragraphs: [
          "O Pier não tem telemetria. A [política de privacidade](privacy) lista todos os serviços a que ele se conecta e como desligar cada um.",
        ],
      },
      {
        title: "Relatar um problema",
        paragraphs: [
          "Se um arquivo assinado parecer errado ou não corresponder a uma versão publicada, [abra uma issue](issues).",
        ],
      },
    ],
  },
  privacy: {
    meta: {
      title: "Pier Dock: política de privacidade",
      description:
        "O Pier não tem telemetria nem conta. Veja a quais serviços o app se conecta, o que ele envia e como desligar.",
    },
    title: "Política de privacidade",
    intro:
      "O Pier não tem telemetria, anúncios nem conta própria. O app só se conecta a outros serviços para os recursos abaixo.",
    sections: [
      {
        title: "O que fica no seu computador",
        paragraphs: [
          "Suas configurações, apps fixados, perfis, lembretes, janelas abertas e notificações. Os widgets de uso de IA e de agentes de IA leem arquivos que essas ferramentas já guardam no seu disco e não enviam nada.",
          "O token do GitHub, a chave da brapi e o endereço do calendário ficam no cofre de senhas do sistema. Cada um é enviado só ao serviço a que pertence.",
        ],
      },
      {
        title: "A que o Pier se conecta",
        paragraphs: [
          "Como qualquer site que você visita, estes serviços veem o seu endereço IP. Cada um tem a própria política de privacidade.",
        ],
        facts: [
          {
            term: "Atualizações",
            detail:
              "O Pier consulta a versão mais recente no GitHub ao abrir e a cada 12 horas. Ligado por padrão. Desligue em Configurações > Geral.",
          },
          {
            term: "Widgets do GitHub",
            detail:
              "Buscam seus pull requests, revisões, commits e contribuições no GitHub, com o token que você salvou ou com o do GitHub CLI, se você estiver conectado nele. Ligados por padrão. Para parar, desligue os widgets do GitHub em todos os perfis.",
          },
          {
            term: "Pipeline",
            detail:
              "Busca as execuções do GitHub Actions dos repositórios que você adicionar. Desligado por padrão.",
          },
          {
            term: "Clima",
            detail:
              "Envia a cidade que você busca, e depois as coordenadas dela, para a [Open-Meteo](openMeteo). O Pier não detecta a sua localização. Desligado por padrão.",
          },
          {
            term: "Mercado",
            detail:
              "Envia os códigos que você acompanha para a brapi (ações) e a CoinGecko (criptomoedas), e carrega os logos. Desligado por padrão.",
          },
          {
            term: "Calendário",
            detail: "Baixa o calendário do endereço que você informar. Desligado por padrão.",
          },
          {
            term: "Player de mídia",
            detail:
              "No macOS e no Linux, baixa a capa do álbum do endereço que o player informa, como o do Spotify. Ligado por padrão. Desligue em Configurações > Widgets.",
          },
          {
            term: "Pokémon",
            detail: "Baixa a lista e as imagens da PokéAPI e do GitHub. Desligado por padrão.",
          },
        ],
      },
      {
        title: "Relatos que você envia",
        paragraphs: [
          "Quando você relata um problema ou sugere um recurso, o texto vira uma issue pública no GitHub. Relatos de problema incluem a versão do Pier, o sistema e o tipo de processador, além do ambiente gráfico no Linux. Os logs recentes só vão junto se você anexar. Eles podem conter caminhos de arquivos e títulos de janelas, então revise antes.",
          "Se o Pier estiver conectado ao GitHub, a issue é criada com a sua conta. Se não, ela passa por um pequeno servidor nosso na Cloudflare, que usa o seu endereço IP para limitar relatos repetidos e não o inclui na issue.",
        ],
      },
      {
        title: "Windows",
        paragraphs: [
          "O Pier desenha a interface com o Microsoft Edge WebView2, um componente do Windows que pode enviar dados de diagnóstico à Microsoft. A Microsoft explica isso em [Dados e privacidade no WebView2](webview).",
        ],
      },
      {
        title: "Este site",
        paragraphs: [
          "O pierdock.dev conta visitas com o [Vercel Web Analytics](vercel), que não usa cookies. Os downloads vêm do GitHub, sob a [declaração de privacidade do GitHub](github).",
        ],
      },
      {
        title: "Dúvidas e mudanças",
        paragraphs: [
          "O Pier é um projeto da [Morf](morf). Se tiver dúvidas, [abra uma issue](issues); elas são públicas, então não inclua dados pessoais. Quando esta política mudar, a data no topo também muda.",
        ],
      },
    ],
  },
};
