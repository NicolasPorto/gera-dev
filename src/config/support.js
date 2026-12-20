// "Pague um café": dados do PIX usados no modal de apoio.
// O app do banco de quem paga mostra o nome real do titular da chave; `name`
// e `city` são só os campos obrigatórios do BR Code.
export const SUPPORT_PIX = {
  key: "a3ea98eb-216e-41e1-840f-e7ee5036de60",
  name: "GeraDev",
  city: "BRASIL",
  description: "Cafe pro GeraDev",
};

/** Valores sugeridos em reais; `null` = a pessoa digita o valor no app. */
export const SUPPORT_AMOUNTS = [5, 10, 20, null];
