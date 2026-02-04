import { create } from "zustand";
import { Habito } from "@/src/domain/habito";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface HabitosState {
  habitos: Habito[];
  isLoading: boolean;
  error: string | null;
  loadHabitos: () => Promise<void>;
  addHabito: (habito: Omit<Habito, "id">) => Promise<void>;
  updateHabito: (id: string, habito: Partial<Omit<Habito, "id">>) => Promise<void>;
  toggleAtivo: (id: string) => Promise<void>;
  removeHabito: (id: string) => Promise<void>;
  getHabitoById: (id: string) => Habito | undefined;
}

const STORAGE_KEY = "@gerenciador-habitos:habitos";

const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

const saveToStorage = async (habitos: Habito[]): Promise<void> => {
  try {
    const habitosSerializados = habitos.map((h) => ({
      ...h,
      inicio: h.inicio.toISOString(),
    }));
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(habitosSerializados));
  } catch (error) {
    console.error("Erro ao salvar hábitos:", error);
    throw new Error("Não foi possível salvar os hábitos");
  }
};

const loadFromStorage = async (): Promise<Habito[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const habitosSerializados = JSON.parse(data);
    return habitosSerializados.map((h: any) => ({
      ...h,
      inicio: new Date(h.inicio),
    }));
  } catch (error) {
    console.error("Erro ao carregar hábitos:", error);
    return [];
  }
};

export const useHabitosStore = create<HabitosState>((set, get) => ({
  habitos: [],
  isLoading: false,
  error: null,

  loadHabitos: async () => {
    set({ isLoading: true, error: null });
    try {
      const habitos = await loadFromStorage();
      set({ habitos, isLoading: false });
    } catch (error) {
      set({ error: "Erro ao carregar hábitos", isLoading: false });
    }
  },

  addHabito: async (habito) => {
    const novoHabito: Habito = {
      ...habito,
      id: generateId(),
    };
    const novosHabitos = [...get().habitos, novoHabito];
    await saveToStorage(novosHabitos);
    set({ habitos: novosHabitos });
  },

  updateHabito: async (id, habitoAtualizado) => {
    const novosHabitos = get().habitos.map((h) =>
      h.id === id ? { ...h, ...habitoAtualizado } : h
    );
    await saveToStorage(novosHabitos);
    set({ habitos: novosHabitos });
  },

  toggleAtivo: async (id) => {
    const novosHabitos = get().habitos.map((h) =>
      h.id === id ? { ...h, ativo: !h.ativo } : h
    );
    await saveToStorage(novosHabitos);
    set({ habitos: novosHabitos });
  },

  removeHabito: async (id) => {
    const novosHabitos = get().habitos.filter((h) => h.id !== id);
    await saveToStorage(novosHabitos);
    set({ habitos: novosHabitos });
  },

  getHabitoById: (id) => {
    return get().habitos.find((h) => h.id === id);
  },
}));
