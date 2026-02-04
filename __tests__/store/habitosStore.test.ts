import { describe, it, expect, beforeEach, vi } from "vitest";
import { useHabitosStore } from "@/src/store/habitosStore";
import AsyncStorage from "@react-native-async-storage/async-storage";

vi.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: vi.fn(() => Promise.resolve(null)),
    setItem: vi.fn(() => Promise.resolve()),
    removeItem: vi.fn(() => Promise.resolve()),
    clear: vi.fn(() => Promise.resolve()),
  },
}));

describe("habitosStore", () => {
  beforeEach(async () => {
    const store = useHabitosStore.getState();
    store.habitos = [];
    vi.clearAllMocks();
  });

  it("deve adicionar um novo hábito", async () => {
    const store = useHabitosStore.getState();

    const novoHabito = {
      nome: "Ler livros",
      frequenciaSemanal: 3,
      meta: 30,
      inicio: new Date(),
      ativo: true,
    };

    await store.addHabito(novoHabito);

    const habitos = useHabitosStore.getState().habitos;
    expect(habitos).toHaveLength(1);
    expect(habitos[0].nome).toBe("Ler livros");
    expect(habitos[0].frequenciaSemanal).toBe(3);
    expect(habitos[0].meta).toBe(30);
    expect(habitos[0].ativo).toBe(true);
    expect(habitos[0].id).toBeDefined();
  });

  it("deve atualizar um hábito existente", async () => {
    const store = useHabitosStore.getState();

    const novoHabito = {
      nome: "Ler livros",
      frequenciaSemanal: 3,
      meta: 30,
      inicio: new Date(),
      ativo: true,
    };

    await store.addHabito(novoHabito);
    const habitoId = useHabitosStore.getState().habitos[0].id;

    await store.updateHabito(habitoId, {
      nome: "Ler livros técnicos",
      frequenciaSemanal: 5,
      meta: 50,
    });

    const habitoAtualizado = useHabitosStore.getState().habitos[0];
    expect(habitoAtualizado.nome).toBe("Ler livros técnicos");
    expect(habitoAtualizado.frequenciaSemanal).toBe(5);
    expect(habitoAtualizado.meta).toBe(50);
  });

  it("deve alternar o status ativo de um hábito", async () => {
    const store = useHabitosStore.getState();

    const novoHabito = {
      nome: "Ler livros",
      frequenciaSemanal: 3,
      meta: 30,
      inicio: new Date(),
      ativo: true,
    };

    await store.addHabito(novoHabito);
    const habitoId = useHabitosStore.getState().habitos[0].id;

    expect(useHabitosStore.getState().habitos[0].ativo).toBe(true);

    await store.toggleAtivo(habitoId);
    expect(useHabitosStore.getState().habitos[0].ativo).toBe(false);

    await store.toggleAtivo(habitoId);
    expect(useHabitosStore.getState().habitos[0].ativo).toBe(true);
  });

  it("deve remover um hábito", async () => {
    const store = useHabitosStore.getState();

    const novoHabito = {
      nome: "Ler livros",
      frequenciaSemanal: 3,
      meta: 30,
      inicio: new Date(),
      ativo: true,
    };

    await store.addHabito(novoHabito);
    expect(useHabitosStore.getState().habitos).toHaveLength(1);

    const habitoId = useHabitosStore.getState().habitos[0].id;
    await store.removeHabito(habitoId);

    expect(useHabitosStore.getState().habitos).toHaveLength(0);
  });

  it("deve buscar um hábito por ID", async () => {
    const store = useHabitosStore.getState();

    const novoHabito = {
      nome: "Ler livros",
      frequenciaSemanal: 3,
      meta: 30,
      inicio: new Date(),
      ativo: true,
    };

    await store.addHabito(novoHabito);
    const habitoId = useHabitosStore.getState().habitos[0].id;

    const habitoEncontrado = store.getHabitoById(habitoId);
    expect(habitoEncontrado).toBeDefined();
    expect(habitoEncontrado?.nome).toBe("Ler livros");

    const habitoNaoEncontrado = store.getHabitoById("id-inexistente");
    expect(habitoNaoEncontrado).toBeUndefined();
  });

  it("deve executar fluxo completo: criar, editar, ativar/desativar e remover", async () => {
    const store = useHabitosStore.getState();

    const novoHabito = {
      nome: "Exercícios",
      frequenciaSemanal: 5,
      meta: 60,
      inicio: new Date(),
      ativo: true,
    };

    await store.addHabito(novoHabito);
    expect(useHabitosStore.getState().habitos).toHaveLength(1);
    const habitoId = useHabitosStore.getState().habitos[0].id;

    await store.updateHabito(habitoId, {
      nome: "Exercícios aeróbicos",
      meta: 90,
    });
    expect(useHabitosStore.getState().habitos[0].nome).toBe("Exercícios aeróbicos");
    expect(useHabitosStore.getState().habitos[0].meta).toBe(90);

    await store.toggleAtivo(habitoId);
    expect(useHabitosStore.getState().habitos[0].ativo).toBe(false);

    await store.toggleAtivo(habitoId);
    expect(useHabitosStore.getState().habitos[0].ativo).toBe(true);

    await store.removeHabito(habitoId);
    expect(useHabitosStore.getState().habitos).toHaveLength(0);
  });
});
