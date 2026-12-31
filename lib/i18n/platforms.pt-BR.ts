import type { Platforms } from "./platforms";

export const platformsPtBR: Platforms = {
  win: {
    meta: {
      title: "Pier Dock para Windows 11 e 10: troque a barra de tarefas",
      description:
        "Troque a barra de tarefas do Windows por uma dock gratuita e de código aberto, com widgets, bandeja e atalhos Ctrl+Alt+1 a 9. Windows 10 e 11.",
      ogAlt: "Pier para Windows: uma dock no lugar da barra de tarefas.",
    },
    title: "Uma dock para Windows, no lugar da barra de tarefas.",
    subtitle:
      "Pier Dock é uma dock gratuita e de código aberto para Windows 10 e 11. Ela assume o lugar da barra de tarefas, com widgets, perfis e um atalho para cada app.",
    nativeBar: "Barra de tarefas",
    stageCaption:
      "O Pier esconde a barra de tarefas enquanto está aberto e a devolve quando você sai. Você escolhe na primeira abertura.",
    changesTitle: { lead: "Feito para o Windows.", rest: "O que a dock faz aqui." },
    changes: [
      {
        lead: "A barra de tarefas dá licença.",
        rest: "Ela volta quando o Pier fecha. Se ele for encerrado pelo Gerenciador de Tarefas, um processo auxiliar a restaura.",
      },
      {
        lead: "Seus ícones da bandeja ficam.",
        rest: "O widget de bandeja abre os ícones ocultos. Não incomodar e layout do teclado também têm widget, só no Windows.",
      },
      {
        lead: "Ctrl+Alt+1 a 9.",
        rest: "Abre ou foca o app fixado naquela posição. Se ele já está na frente, minimiza.",
      },
      {
        lead: "Sem pedir administrador.",
        rest: "O Pier se instala na sua pasta de usuário e se atualiza pelas Configurações.",
      },
      {
        lead: "Qualquer borda, qualquer monitor.",
        rest: "Coloque a dock em qualquer lado da tela, ou em todos os monitores com um perfil em cada um.",
      },
    ],
    installTitle: { lead: "Instale.", rest: "Depois escolha o que a dock substitui." },
    steps: [
      {
        title: "Rode o instalador",
        body: "Baixe o .exe e abra. O Pier vai para %LOCALAPPDATA%\\Pier, sem pedir administrador.",
      },
      {
        title: "Passe pelo SmartScreen",
        body: "O instalador ainda não tem assinatura de código, então o Windows avisa na primeira vez. Clique em Mais informações e em Executar assim mesmo.",
      },
      {
        title: "Decida sobre a barra de tarefas",
        body: "Na primeira abertura, as Configurações perguntam se o Pier deve substituí-la. Ela continua visível até você escolher.",
      },
    ],
    factsTitle: { lead: "Antes de instalar.", rest: "Requisitos e limites." },
    facts: [
      { term: "Sistema", detail: "Windows 10 ou Windows 11, x64" },
      {
        term: "Assinatura",
        detail:
          "Ainda não tem, então o SmartScreen mostra um aviso na primeira abertura. Estamos pedindo a assinatura gratuita da [SignPath.io](signpathIo), com certificado da [SignPath Foundation](signpathFoundation). Veja a [política de assinatura de código](signing).",
      },
      {
        term: "Atualizações",
        detail:
          "Procuradas a cada 12 horas e instaladas pelas Configurações. O Pier nunca reinicia sozinho.",
      },
      { term: "Configurações", detail: "%APPDATA%\\pier\\config.json" },
      { term: "Licença", detail: "GPL-3.0 ou posterior. Gratuito, com o código no GitHub." },
    ],
    faq: [
      {
        q: "Dá para ter uma dock estilo Mac no Windows?",
        a: "Sim. O Pier coloca uma dock em qualquer borda da tela no Windows 10 e 11, com seus apps, janelas abertas e widgets. Ela pode substituir a barra de tarefas ou ficar junto com ela.",
      },
      {
        q: "O Pier funciona no Windows 11?",
        a: "Sim. O Pier funciona no Windows 11 e no Windows 10, em computadores x64.",
      },
      {
        q: "O Pier substitui a barra de tarefas do Windows?",
        a: "Sim. Ele pode esconder a barra de tarefas e ficar no lugar dela, e a devolve ao fechar. Também dá para manter as duas.",
      },
      {
        q: "A barra de tarefas não voltou. O que eu faço?",
        a: "Rode %LOCALAPPDATA%\\Pier\\pier.exe --restore-taskbar no Prompt de Comando. Isso restaura a barra sem abrir o Pier.",
      },
      {
        q: "Por que o Windows avisa sobre o instalador?",
        a: "Porque o instalador ainda não tem assinatura de código. Clique em Mais informações e em Executar assim mesmo. O código-fonte é público no GitHub.",
      },
    ],
  },
  mac: {
    meta: {
      title: "Pier Dock para Mac: alternativa gratuita ao Dock do macOS",
      description:
        "Uma alternativa gratuita e de código aberto ao Dock do macOS, com widgets, perfis e atalhos ⌃ ⌥ 1 a 9. Apple Silicon e Intel.",
      ogAlt: "Pier para macOS: o Dock, com espaço para mais.",
    },
    title: "Uma dock para Mac, com espaço para mais.",
    subtitle:
      "Pier Dock é uma alternativa gratuita e de código aberto ao Dock do macOS. Seus apps ficam onde você espera, agora com widgets, perfis e atalhos.",
    nativeBar: "Dock",
    stageCaption:
      "O macOS não deixa remover o Dock. O Pier o mantém escondido enquanto está aberto e devolve suas preferências quando você sai.",
    changesTitle: { lead: "Feito para o Mac.", rest: "O que a dock faz aqui." },
    changes: [
      {
        lead: "O Dock sai do caminho.",
        rest: "O Pier o deixa oculto, com uma demora bem longa para aparecer, e devolve suas preferências originais ao fechar.",
      },
      {
        lead: "Música sem trocar de app.",
        rest: "O widget de mídia controla o Spotify e o Música.",
      },
      {
        lead: "⌃ ⌥ 1 a 9.",
        rest: "Abre ou foca o app fixado naquela posição. Se ele já está na frente, minimiza.",
      },
      {
        lead: "Volume por app.",
        rest: "Abaixe um app e deixe os outros como estão, no macOS 14.2 ou mais recente.",
      },
      {
        lead: "Nativo nos dois chips.",
        rest: "Um app universal para Macs com Apple Silicon e Intel.",
      },
    ],
    installTitle: { lead: "Instale.", rest: "O macOS faz algumas perguntas antes." },
    steps: [
      {
        title: "Arraste o Pier para Aplicativos",
        body: "Baixe o .dmg, abra e arraste o Pier para a pasta Aplicativos.",
      },
      {
        title: "Libere a primeira abertura",
        body: "O app ainda não é assinado com um Apple Developer ID. Vá em Ajustes do Sistema > Privacidade e Segurança e clique em Abrir Mesmo Assim, ou rode no Terminal:",
        code: "xattr -dr com.apple.quarantine /Applications/Pier.app",
      },
      {
        title: "Permita a Acessibilidade",
        body: "O Pier precisa dela para listar, focar, minimizar e fechar janelas. Sem ela, ainda dá para abrir, focar, ocultar e encerrar apps.",
      },
    ],
    factsTitle: { lead: "Antes de instalar.", rest: "Requisitos e limites." },
    facts: [
      { term: "Sistema", detail: "macOS 12 ou mais recente, em Apple Silicon ou Intel" },
      {
        term: "Janelas maximizadas",
        detail:
          "Passam por baixo da dock, porque o macOS não deixa apps reservarem espaço na tela. Para evitar, ligue Ocultar automaticamente.",
      },
      {
        term: "Permissões",
        detail:
          "Enquanto o app não é assinado, o macOS pede de novo a Acessibilidade e as permissões de gravação a cada atualização.",
      },
      { term: "Widget de mídia", detail: "Só Spotify e Música" },
      { term: "Licença", detail: "GPL-3.0 ou posterior. Gratuito, com o código no GitHub." },
    ],
    faq: [
      {
        q: "O Pier substitui o Dock do macOS?",
        a: "Na prática, sim. O macOS não permite remover o Dock, então o Pier o mantém escondido enquanto está aberto e devolve suas preferências ao fechar.",
      },
      {
        q: "O Pier roda em Apple Silicon?",
        a: "Sim. O Pier é um app universal, nativo em Macs com Apple Silicon e Intel, no macOS 12 ou mais recente.",
      },
      {
        q: "Por que o macOS diz que não pôde verificar o Pier?",
        a: "Porque o Pier ainda não é assinado com um Apple Developer ID. Libere em Ajustes do Sistema > Privacidade e Segurança, com Abrir Mesmo Assim.",
      },
      {
        q: "De quais permissões o Pier precisa?",
        a: "A principal é a Acessibilidade, para controlar janelas. Outras, como Automação e Gravação de Tela, só são pedidas quando você usa o recurso que depende delas.",
      },
    ],
  },
  linux: {
    meta: {
      title: "Pier Dock para Linux: dock gratuita para GNOME e KDE",
      description:
        "Dock gratuita e de código aberto para Linux, com widgets e atalhos para cada app. Funciona no GNOME 45 a 51 e no KDE Plasma 6, em Wayland e X11.",
      ogAlt: "Pier para Linux: uma dock para GNOME e Plasma.",
    },
    title: "Uma dock para Linux, no GNOME e no Plasma.",
    subtitle:
      "Pier Dock é uma dock gratuita e de código aberto para Linux. Roda no GNOME 45 a 51 e no KDE Plasma 6, em Wayland e X11, e se instala com um comando.",
    nativeBar: "Dash",
    stageCaption:
      "No GNOME, a extensão do Pier esconde o Dash e desenha o vidro atrás da dock. O Dash volta quando você sai.",
    changesTitle: { lead: "Feito para o seu desktop.", rest: "O que a dock faz aqui." },
    changes: [
      {
        lead: "GNOME, com uma extensão.",
        rest: "Ela permite ao Pier ver e focar janelas, reservar espaço na tela, desfocar o fundo e registrar os atalhos.",
      },
      {
        lead: "Plasma 6, sem nada a mais.",
        rest: "No Wayland, o Pier roda como uma superfície nativa e, pelo KWin, lista e controla as janelas e reserva o espaço da dock.",
      },
      {
        lead: "Sway e Hyprland também.",
        rest: "Em compositores wlroots, o Pier lista e controla janelas e reserva espaço na tela.",
      },
      {
        lead: "Ctrl+Alt+1 a 9.",
        rest: "No GNOME e no Plasma, abre ou foca o app fixado naquela posição.",
      },
      {
        lead: "Sem sudo, sem FUSE.",
        rest: "O instalador confere o SHA-256 do download e guarda tudo na sua pasta pessoal.",
      },
    ],
    installTitle: { lead: "Um comando.", rest: "Ou um .deb, ou o AppImage." },
    steps: [
      {
        title: "Rode o instalador com seu usuário normal",
        body: "Ele baixa o AppImage mais recente, confere o arquivo e põe o Pier no menu de aplicativos.",
        code: "curl -fsSL https://github.com/morfhq/pier-dock/releases/latest/download/install.sh | sh",
      },
      {
        title: "No GNOME, instale a extensão",
        body: "Abra as configurações do Pier, clique em Instalar extensão, encerre a sessão e entre de novo. No KDE Plasma, pule este passo.",
      },
      {
        title: "Decida sobre o Dash",
        body: "Na primeira abertura, as Configurações perguntam se o Pier deve substituí-lo. Ele continua visível até você escolher.",
      },
    ],
    factsTitle: { lead: "Antes de instalar.", rest: "Requisitos e limites." },
    facts: [
      {
        term: "Desktop",
        detail: "GNOME 45 a 51 ou KDE Plasma 6. Sway e Hyprland com menos integrações.",
      },
      { term: "Arquitetura", detail: "Só x86_64. Ainda não há versão para ARM." },
      {
        term: "Bibliotecas",
        detail: "glibc 2.35 ou mais recente. Alpine e NixOS padrão não são compatíveis.",
      },
      {
        term: "Atualizações",
        detail:
          "Pelo próprio app no AppImage e no instalador. O .deb é atualizado à mão, pela página de versões.",
      },
      { term: "Licença", detail: "GPL-3.0 ou posterior. Gratuito, com o código no GitHub." },
    ],
    faq: [
      {
        q: "O Pier funciona no Wayland?",
        a: "Sim. O Pier funciona no Wayland e no X11. No GNOME ele usa uma extensão própria, e no KDE Plasma 6 roda como uma superfície nativa.",
      },
      {
        q: "O Pier funciona no KDE Plasma?",
        a: "Sim, no KDE Plasma 6, sem instalar nenhuma extensão.",
      },
      {
        q: "Em quais distribuições Linux o Pier roda?",
        a: "Em qualquer distribuição x86_64 com glibc 2.35 ou mais recente e um desktop compatível. As builds são feitas no Ubuntu 22.04. Alpine e NixOS padrão não são compatíveis.",
      },
      {
        q: "Como desinstalo o Pier no Linux?",
        a: "Se você usou o install.sh, feche o Pier e rode sh install.sh --uninstall. Suas configurações são mantidas.",
      },
    ],
  },
};
