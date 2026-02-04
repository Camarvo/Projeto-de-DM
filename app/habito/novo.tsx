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
