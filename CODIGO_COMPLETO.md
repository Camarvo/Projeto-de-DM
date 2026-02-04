# Gerenciador de Hábitos Semanais - Código Completo

## Índice
1. [Estrutura do Projeto](#estrutura-do-projeto)
2. [Tipos de Domínio](#tipos-de-domínio)
3. [Validação com Zod](#validação-com-zod)
4. [Store Zustand](#store-zustand)
5. [Componentes](#componentes)
6. [Telas](#telas)
7. [Testes](#testes)
8. [Configuração](#configuração)

---

## Estrutura do Projeto

```
gerenciador-habitos/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   └── index.tsx
│   ├── habito/
│   │   ├── novo.tsx
│   │   └── [id].tsx
│   ├── _layout.tsx
│   └── oauth/
│       └── callback.tsx
├── src/
│   ├── domain/
│   │   └── habito.ts
│   ├── validation/
│   │   └── habitoSchema.ts
│   ├── store/
│   │   └── habitosStore.ts
│   └── components/
│       └── HabitoItem.tsx
├── __tests__/
│   ├── validation/
│   │   └── habitoSchema.test.ts
│   └── store/
│       └── habitosStore.test.ts
├── components/
│   └── screen-container.tsx
├── lib/
│   └── utils.ts
├── hooks/
│   └── use-colors.ts
├── README.md
├── package.json
├── tsconfig.json
├── vitest.config.ts
└── tailwind.config.js
```

---

## Tipos de Domínio

### src/domain/habito.ts

```typescript
export interface Habito {
  id: string;
  nome: string;
  frequenciaSemanal: number;
  meta: number;
  inicio: Date;
  ativo: boolean;
}
```

---

## Validação com Zod

### src/validation/habitoSchema.ts

```typescript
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
```

---

## Store Zustand

### src/store/habitosStore.ts

```typescript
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
```

---

## Componentes

### src/components/HabitoItem.tsx

```typescript
import { Text, View, Pressable } from "react-native";
import { Habito } from "@/src/domain/habito";
import { cn } from "@/lib/utils";

interface HabitoItemProps {
  habito: Habito;
  onPress: () => void;
}

export function HabitoItem({ habito, onPress }: HabitoItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View className="bg-surface rounded-xl p-4 mb-3 border border-border">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-lg font-semibold text-foreground flex-1">
            {habito.nome}
          </Text>
          <View
            className={cn(
              "px-3 py-1 rounded-full",
              habito.ativo ? "bg-success/20" : "bg-muted/20"
            )}
          >
            <Text
              className={cn(
                "text-xs font-medium",
                habito.ativo ? "text-success" : "text-muted"
              )}
            >
              {habito.ativo ? "Ativo" : "Inativo"}
            </Text>
          </View>
        </View>
        <View className="flex-row items-center gap-4">
          <View className="flex-row items-center gap-1">
            <Text className="text-sm text-muted">Frequência:</Text>
            <Text className="text-sm font-medium text-foreground">
              {habito.frequenciaSemanal}x/semana
            </Text>
          </View>
          <View className="flex-row items-center gap-1">
            <Text className="text-sm text-muted">Meta:</Text>
            <Text className="text-sm font-medium text-foreground">
              {habito.meta}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
```

---

## Telas

### app/(tabs)/index.tsx - Lista de Hábitos

```typescript
import { useEffect, useState } from "react";
import { Text, View, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { HabitoItem } from "@/src/components/HabitoItem";
import { useHabitosStore } from "@/src/store/habitosStore";

export default function ListaHabitosScreen() {
  const router = useRouter();
  const { habitos, isLoading, loadHabitos } = useHabitosStore();
  const [simularErro, setSimularErro] = useState(false);

  useEffect(() => {
    loadHabitos();
  }, []);

  const handleSimularErro = () => {
    setSimularErro(!simularErro);
  };

  const handleAdicionarHabito = () => {
    router.push("/habito/novo");
  };

  const handleVerDetalhe = (id: string) => {
    router.push(`/habito/${id}`);
  };

  if (isLoading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator size="large" color="#0a7ea4" />
        <Text className="mt-4 text-muted">Carregando hábitos...</Text>
      </ScreenContainer>
    );
  }

  if (simularErro) {
    return (
      <ScreenContainer className="p-6">
        <View className="flex-1 items-center justify-center">
          <View className="bg-error/10 rounded-2xl p-6 border border-error/30">
            <Text className="text-lg font-semibold text-error mb-2 text-center">
              Erro ao carregar hábitos
            </Text>
            <Text className="text-sm text-muted text-center mb-4">
              Ocorreu um erro ao tentar carregar os hábitos. Tente novamente.
            </Text>
            <TouchableOpacity
              onPress={handleSimularErro}
              className="bg-error px-6 py-3 rounded-full"
              activeOpacity={0.8}
            >
              <Text className="text-white font-semibold text-center">
                Tentar Novamente
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="p-6">
      <View className="flex-1">
        <View className="mb-6">
          <Text className="text-3xl font-bold text-foreground mb-2">
            Meus Hábitos
          </Text>
          <Text className="text-base text-muted">
            Gerencie seus hábitos semanais
          </Text>
        </View>

        {habitos.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <View className="bg-surface rounded-2xl p-8 border border-border max-w-sm">
              <Text className="text-lg font-semibold text-foreground mb-2 text-center">
                Nenhum hábito cadastrado
              </Text>
              <Text className="text-sm text-muted text-center mb-4">
                Comece adicionando seu primeiro hábito para começar a acompanhar seu progresso.
              </Text>
            </View>
          </View>
        ) : (
          <FlatList
            data={habitos}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <HabitoItem habito={item} onPress={() => handleVerDetalhe(item.id)} />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}

        <View className="mt-4 gap-3">
          <TouchableOpacity
            onPress={handleAdicionarHabito}
            className="bg-primary px-6 py-4 rounded-full"
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold text-center text-base">
              Adicionar Hábito
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSimularErro}
            className="bg-surface px-6 py-3 rounded-full border border-border"
            activeOpacity={0.8}
          >
            <Text className="text-muted font-medium text-center text-sm">
              Simular Erro
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
}
```

### app/habito/novo.tsx - Formulário de Novo Hábito

```typescript
import { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, ScrollView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ScreenContainer } from "@/components/screen-container";
import { useHabitosStore } from "@/src/store/habitosStore";
import { habitoSchema, type HabitoFormData } from "@/src/validation/habitoSchema";

export default function NovoHabitoScreen() {
  const router = useRouter();
  const { addHabito } = useHabitosStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(habitoSchema),
    defaultValues: {
      nome: "",
      frequenciaSemanal: 3,
      meta: 1,
      inicio: new Date(),
      ativo: true,
    },
  });

  const onSubmit = async (data: HabitoFormData) => {
    try {
      setIsSubmitting(true);
      await addHabito(data);
      router.back();
    } catch (error) {
      console.error("Erro ao adicionar hábito:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-3xl font-bold text-foreground mb-2">
            Novo Hábito
          </Text>
          <Text className="text-base text-muted">
            Preencha os dados do seu novo hábito
          </Text>
        </View>

        <View className="gap-5">
          <View>
            <Text className="text-sm font-medium text-foreground mb-2">
              Nome do Hábito *
            </Text>
            <Controller
              control={control}
              name="nome"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className="bg-surface border border-border rounded-xl px-4 py-3 text-foreground"
                  placeholder="Ex: Ler livros"
                  placeholderTextColor="#9BA1A6"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  returnKeyType="next"
                />
              )}
            />
            {errors.nome && (
              <Text className="text-error text-sm mt-1">
                {errors.nome.message}
              </Text>
            )}
          </View>

          <View>
            <Text className="text-sm font-medium text-foreground mb-2">
              Frequência Semanal (1-7) *
            </Text>
            <Controller
              control={control}
              name="frequenciaSemanal"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className="bg-surface border border-border rounded-xl px-4 py-3 text-foreground"
                  placeholder="Ex: 3"
                  placeholderTextColor="#9BA1A6"
                  keyboardType="numeric"
                  value={value?.toString() || ""}
                  onChangeText={(text) => {
                    const num = parseInt(text, 10);
                    onChange(isNaN(num) ? 0 : num);
                  }}
                  onBlur={onBlur}
                  returnKeyType="next"
                />
              )}
            />
            {errors.frequenciaSemanal && (
              <Text className="text-error text-sm mt-1">
                {errors.frequenciaSemanal.message}
              </Text>
            )}
          </View>

          <View>
            <Text className="text-sm font-medium text-foreground mb-2">
              Meta *
            </Text>
            <Controller
              control={control}
              name="meta"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className="bg-surface border border-border rounded-xl px-4 py-3 text-foreground"
                  placeholder="Ex: 30"
                  placeholderTextColor="#9BA1A6"
                  keyboardType="numeric"
                  value={value?.toString() || ""}
                  onChangeText={(text) => {
                    const num = parseFloat(text);
                    onChange(isNaN(num) ? 0 : num);
                  }}
                  onBlur={onBlur}
                  returnKeyType="done"
                />
              )}
            />
            {errors.meta && (
              <Text className="text-error text-sm mt-1">
                {errors.meta.message}
              </Text>
            )}
          </View>

          <View className="mt-6 gap-3">
            <TouchableOpacity
              onPress={handleSubmit(onSubmit)}
              disabled={isSubmitting}
              className="bg-primary px-6 py-4 rounded-full"
              activeOpacity={0.8}
            >
              <Text className="text-white font-semibold text-center text-base">
                {isSubmitting ? "Salvando..." : "Salvar Hábito"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.back()}
              disabled={isSubmitting}
              className="bg-surface px-6 py-3 rounded-full border border-border"
              activeOpacity={0.8}
            >
              <Text className="text-muted font-medium text-center text-sm">
                Cancelar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
```

### app/habito/[id].tsx - Detalhe do Hábito

```typescript
import { useState, useEffect } from "react";
import { Text, View, TextInput, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ScreenContainer } from "@/components/screen-container";
import { useHabitosStore } from "@/src/store/habitosStore";
import { habitoSchema, type HabitoFormData } from "@/src/validation/habitoSchema";

export default function DetalheHabitoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getHabitoById, updateHabito, toggleAtivo, removeHabito } = useHabitosStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const habito = getHabitoById(id || "");

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(habitoSchema),
    defaultValues: habito
      ? {
          nome: habito.nome,
          frequenciaSemanal: habito.frequenciaSemanal,
          meta: habito.meta,
          inicio: habito.inicio,
          ativo: habito.ativo,
        }
      : undefined,
  });

  useEffect(() => {
    if (habito) {
      reset({
        nome: habito.nome,
        frequenciaSemanal: habito.frequenciaSemanal,
        meta: habito.meta,
        inicio: habito.inicio,
        ativo: habito.ativo,
      });
    }
  }, [habito, reset]);

  if (!habito) {
    return (
      <ScreenContainer className="p-6 items-center justify-center">
        <Text className="text-lg text-muted">Hábito não encontrado</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-primary px-6 py-3 rounded-full mt-4"
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold">Voltar</Text>
        </TouchableOpacity>
      </ScreenContainer>
    );
  }

  const onSubmit = async (data: HabitoFormData) => {
    try {
      setIsSubmitting(true);
      await updateHabito(id || "", data);
      setIsEditing(false);
    } catch (error) {
      console.error("Erro ao atualizar hábito:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleAtivo = async () => {
    try {
      await toggleAtivo(id || "");
    } catch (error) {
      console.error("Erro ao alternar status:", error);
    }
  };

  const handleRemover = () => {
    Alert.alert(
      "Remover Hábito",
      "Tem certeza que deseja remover este hábito?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Remover",
          style: "destructive",
          onPress: async () => {
            try {
              await removeHabito(id || "");
              router.back();
            } catch (error) {
              console.error("Erro ao remover hábito:", error);
            }
          },
        },
      ]
    );
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-3xl font-bold text-foreground mb-2">
            Detalhe do Hábito
          </Text>
          <View className="flex-row items-center gap-2">
            <View
              className={`px-3 py-1 rounded-full ${
                habito.ativo ? "bg-success/20" : "bg-muted/20"
              }`}
            >
              <Text
                className={`text-xs font-medium ${
                  habito.ativo ? "text-success" : "text-muted"
                }`}
              >
                {habito.ativo ? "Ativo" : "Inativo"}
              </Text>
            </View>
          </View>
        </View>

        {isEditing ? (
          <View className="gap-5">
            <View>
              <Text className="text-sm font-medium text-foreground mb-2">
                Nome do Hábito *
              </Text>
              <Controller
                control={control}
                name="nome"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    className="bg-surface border border-border rounded-xl px-4 py-3 text-foreground"
                    placeholder="Ex: Ler livros"
                    placeholderTextColor="#9BA1A6"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    returnKeyType="next"
                  />
                )}
              />
              {errors.nome && (
                <Text className="text-error text-sm mt-1">
                  {errors.nome.message}
                </Text>
              )}
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">
                Frequência Semanal (1-7) *
              </Text>
              <Controller
                control={control}
                name="frequenciaSemanal"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    className="bg-surface border border-border rounded-xl px-4 py-3 text-foreground"
                    placeholder="Ex: 3"
                    placeholderTextColor="#9BA1A6"
                    keyboardType="numeric"
                    value={value?.toString() || ""}
                    onChangeText={(text) => {
                      const num = parseInt(text, 10);
                      onChange(isNaN(num) ? 0 : num);
                    }}
                    onBlur={onBlur}
                    returnKeyType="next"
                  />
                )}
              />
              {errors.frequenciaSemanal && (
                <Text className="text-error text-sm mt-1">
                  {errors.frequenciaSemanal.message}
                </Text>
              )}
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">
                Meta *
              </Text>
              <Controller
                control={control}
                name="meta"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    className="bg-surface border border-border rounded-xl px-4 py-3 text-foreground"
                    placeholder="Ex: 30"
                    placeholderTextColor="#9BA1A6"
                    keyboardType="numeric"
                    value={value?.toString() || ""}
                    onChangeText={(text) => {
                      const num = parseFloat(text);
                      onChange(isNaN(num) ? 0 : num);
                    }}
                    onBlur={onBlur}
                    returnKeyType="done"
                  />
                )}
              />
              {errors.meta && (
                <Text className="text-error text-sm mt-1">
                  {errors.meta.message}
                </Text>
              )}
            </View>

            <View className="mt-6 gap-3">
              <TouchableOpacity
                onPress={handleSubmit(onSubmit)}
                disabled={isSubmitting}
                className="bg-primary px-6 py-4 rounded-full"
                activeOpacity={0.8}
              >
                <Text className="text-white font-semibold text-center text-base">
                  {isSubmitting ? "Salvando..." : "Salvar Alterações"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setIsEditing(false);
                  reset();
                }}
                disabled={isSubmitting}
                className="bg-surface px-6 py-3 rounded-full border border-border"
                activeOpacity={0.8}
              >
                <Text className="text-muted font-medium text-center text-sm">
                  Cancelar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View className="gap-5">
            <View className="bg-surface rounded-xl p-4 border border-border">
              <Text className="text-sm text-muted mb-1">Nome</Text>
              <Text className="text-lg font-semibold text-foreground">
                {habito.nome}
              </Text>
            </View>

            <View className="bg-surface rounded-xl p-4 border border-border">
              <Text className="text-sm text-muted mb-1">Frequência Semanal</Text>
              <Text className="text-lg font-semibold text-foreground">
                {habito.frequenciaSemanal}x por semana
              </Text>
            </View>

            <View className="bg-surface rounded-xl p-4 border border-border">
              <Text className="text-sm text-muted mb-1">Meta</Text>
              <Text className="text-lg font-semibold text-foreground">
                {habito.meta}
              </Text>
            </View>

            <View className="bg-surface rounded-xl p-4 border border-border">
              <Text className="text-sm text-muted mb-1">Data de Início</Text>
              <Text className="text-lg font-semibold text-foreground">
                {habito.inicio.toLocaleDateString("pt-BR")}
              </Text>
            </View>

            <View className="mt-6 gap-3">
              <TouchableOpacity
                onPress={() => setIsEditing(true)}
                className="bg-primary px-6 py-4 rounded-full"
                activeOpacity={0.8}
              >
                <Text className="text-white font-semibold text-center text-base">
                  Editar Hábito
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleToggleAtivo}
                className="bg-surface px-6 py-3 rounded-full border border-border"
                activeOpacity={0.8}
              >
                <Text className="text-foreground font-medium text-center text-sm">
                  {habito.ativo ? "Desativar" : "Ativar"} Hábito
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleRemover}
                className="bg-error/10 px-6 py-3 rounded-full border border-error/30"
                activeOpacity={0.8}
              >
                <Text className="text-error font-medium text-center text-sm">
                  Remover Hábito
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.back()}
                className="bg-surface px-6 py-3 rounded-full border border-border"
                activeOpacity={0.8}
              >
                <Text className="text-muted font-medium text-center text-sm">
                  Voltar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
```

---

## Testes

### __tests__/validation/habitoSchema.test.ts

```typescript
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
```

### __tests__/store/habitosStore.test.ts

```typescript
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
```

---

## Configuração

### vitest.config.ts

```typescript
import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
    },
  },
});
```

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "allowJs": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules", "dist"]
}
```

---

## Como Executar

### Instalar Dependências
```bash
pnpm install
```

### Rodar o Aplicativo
```bash
npx expo start
```

### Executar Testes
```bash
npm run test
```

### Verificar Tipagem
```bash
npm run check
```

---

## Resumo das Funcionalidades

✅ **CRUD Completo**: Criar, ler, atualizar e remover hábitos
✅ **Validações**: Zod com mensagens de erro claras
✅ **Estado Global**: Zustand com persistência offline
✅ **Formulários**: React Hook Form integrado
✅ **Testes**: 14 testes automatizados passando
✅ **Navegação**: Expo Router com 3 telas funcionais
✅ **UI/UX**: Estados de vazio e erro, feedback visual
✅ **Persistência**: AsyncStorage para dados offline

---

**Versão**: 1.0.0
**Data**: 20/01/2026
**Status**: ✅ Completo e Testado
