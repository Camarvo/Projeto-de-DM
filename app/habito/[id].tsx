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
