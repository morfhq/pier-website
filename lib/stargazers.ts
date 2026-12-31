/**
 * Quem deu estrela no Pier, para as fotos da seção de download (o id monta o endereço da foto). A
 * lista é mantida à mão porque a API do GitHub só a entrega com login, e para ninguém aparecer no
 * site sem a gente ter visto a foto. Ficam de fora a equipe e quem não tem foto. Para atualizar:
 * gh api repos/morfhq/pier-dock/stargazers --paginate --jq '.[] | [.login, .id]'
 */
export const stargazers: readonly { login: string; id: number }[] = [
  { login: "LuanMarinoDev", id: 133615509 },
  { login: "gxbrielaoliveir4", id: 113140018 },
  { login: "SoringDev", id: 94203090 },
  { login: "darkmuck", id: 77098 },
  { login: "brodyos-dev", id: 289682388 },
  { login: "solosvip", id: 95674147 },
  { login: "garifulin", id: 14082339 },
  { login: "hxlhxl", id: 5368975 },
  { login: "Redpaojiao", id: 58215038 },
  { login: "mvoong", id: 571634 },
  { login: "vmetal123", id: 7598805 },
  { login: "shammlo", id: 69773397 },
  { login: "axciccu", id: 50362530 },
  { login: "kaptanoguz", id: 82735531 },
  { login: "swvdewynn", id: 7588339 },
  { login: "merlin0wtf", id: 93797418 },
  { login: "HirayamaAiiko", id: 255744956 },
  { login: "PNGus2450", id: 181626618 },
  { login: "shijl0925", id: 3942793 },
  { login: "Franki08", id: 152089039 },
];
