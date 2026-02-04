import { describe, it, expect } from "vitest";
import { habitoSchema } from "@/src/validation/habitoSchema";

describe("habitoSchema", () => {
  it("deve validar um hábito válido", () => {
    const habitoValido = {
      nome: "Ler livros",
      frequenciaSemanal: 3,
      meta: 30,
      inicio: new Date(),
      ativo: true,
    };

    const resultado = habitoSchema.safeParse(habitoValido);
    expect(resultado.success).toBe(true);
  });

  it("deve rejeitar nome vazio", () => {
    const habitoInvalido = {
      nome: "",
      frequenciaSemanal: 3,
      meta: 30,
      inicio: new Date(),
      ativo: true,
    };

    const resultado = habitoSchema.safeParse(habitoInvalido);
    expect(resultado.success).toBe(false);
    if (!resultado.success) {
      expect(resultado.error.issues[0].message).toContain("Nome");
    }
  });

  it("deve rejeitar nome com menos de 3 caracteres", () => {
    const habitoInvalido = {
      nome: "Ab",
      frequenciaSemanal: 3,
      meta: 30,
      inicio: new Date(),
      ativo: true,
    };

    const resultado = habitoSchema.safeParse(habitoInvalido);
    expect(resultado.success).toBe(false);
    if (!resultado.success) {
      expect(resultado.error.issues[0].message).toContain("mínimo 3 caracteres");
    }
  });

  it("deve rejeitar frequenciaSemanal menor que 1", () => {
    const habitoInvalido = {
      nome: "Ler livros",
      frequenciaSemanal: 0,
      meta: 30,
      inicio: new Date(),
      ativo: true,
    };

    const resultado = habitoSchema.safeParse(habitoInvalido);
    expect(resultado.success).toBe(false);
    if (!resultado.success) {
      expect(resultado.error.issues[0].message).toContain("mínimo 1");
    }
  });

  it("deve rejeitar frequenciaSemanal maior que 7", () => {
    const habitoInvalido = {
      nome: "Ler livros",
      frequenciaSemanal: 8,
      meta: 30,
      inicio: new Date(),
      ativo: true,
    };

    const resultado = habitoSchema.safeParse(habitoInvalido);
    expect(resultado.success).toBe(false);
    if (!resultado.success) {
      expect(resultado.error.issues[0].message).toContain("máximo 7");
    }
  });

  it("deve rejeitar meta menor ou igual a zero", () => {
    const habitoInvalido = {
      nome: "Ler livros",
      frequenciaSemanal: 3,
      meta: 0,
      inicio: new Date(),
      ativo: true,
    };

    const resultado = habitoSchema.safeParse(habitoInvalido);
    expect(resultado.success).toBe(false);
    if (!resultado.success) {
      expect(resultado.error.issues[0].message).toContain("maior que 0");
    }
  });

  it("deve rejeitar meta negativa", () => {
    const habitoInvalido = {
      nome: "Ler livros",
      frequenciaSemanal: 3,
      meta: -5,
      inicio: new Date(),
      ativo: true,
    };

    const resultado = habitoSchema.safeParse(habitoInvalido);
    expect(resultado.success).toBe(false);
    if (!resultado.success) {
      expect(resultado.error.issues[0].message).toContain("maior que 0");
    }
  });

  it("deve aceitar ativo como padrão true", () => {
    const habitoSemAtivo = {
      nome: "Ler livros",
      frequenciaSemanal: 3,
      meta: 30,
      inicio: new Date(),
    };

    const resultado = habitoSchema.safeParse(habitoSemAtivo);
    expect(resultado.success).toBe(true);
    if (resultado.success) {
      expect(resultado.data.ativo).toBe(true);
    }
  });
});
