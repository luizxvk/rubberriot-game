// Versao do jogo (13/11, pedido dele): a mesma do package.json (o check confere). O servidor da Rovex le daqui a campanha
// do presente de atualizacao: so maior.menor conta. 0.18 -> 0.19 = novidades + 500 Zions Points; hotfix (0.19.0 -> 0.19.1)
// fica na mesma campanha: nem o popup reabre nem o presente paga de novo.
export const GAME_VERSION = '0.22.1';
export const UPDATE_ZP = 5000; // 27/11 (pedido dele): presente da 0.22 = 5.000 Zions Points (o servidor le daqui: copiar este arquivo no lancamento)
export const updateCampaign = (v = GAME_VERSION) => 'v' + String(v).split('.').slice(0, 2).join('.');
// App de PC mais novo publicado (16/11, pedido dele): app instalado mais velho que isto mostra o banner "Atualizar o app".
// Publicar o app (rubberriot-desktop: npm run dist + npm run publicar) ANTES de subir o jogo com o numero novo.
export const DESKTOP_APP = '1.0.7';
