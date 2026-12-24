const format = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

/** Sem centavos: 8487.62 vira "R$ 8.488". */
export const formatMoney = (value: number) => format.format(value);
