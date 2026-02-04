import { z } from "zod";

export const habitoSchema = z.object({
  nome: z
    .string({ message: "Nome é obrigatório" })
    .min(3, { message: "Nome deve ter no mínimo 3 caracteres" }),
  frequenciaSemanal: z
    .number({ message: "Frequência semanal deve ser um número" })
    .int({ message: "Frequência semanal deve ser um número inteiro" })
    .min(1, { message: "Frequência semanal deve ser no mínimo 1" })
    .max(7, { message: "Frequência semanal deve ser no máximo 7" }),
  meta: z
    .number({ message: "Meta deve ser um número" })
    .positive({ message: "Meta deve ser maior que 0" }),
  inicio: z.date({ message: "Data de início deve ser uma data válida" }),
  ativo: z.boolean().default(true),
});

export type HabitoFormData = z.infer<typeof habitoSchema>;
